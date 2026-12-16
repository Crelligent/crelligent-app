import { NextResponse } from 'next/server';
import { generateObject } from 'ai';
import { createAnthropic } from '@ai-sdk/anthropic';
import { z } from 'zod';

const botResponseSchema = z.object({
  reply: z
    .string()
    .describe('Short, warm, WhatsApp-style reply to the Nigerian trader (English or light Pidgin matching the user, max 2-3 sentences).'),
  extractedData: z.object({
    intent: z.enum([
      'log_sale',
      'log_restock',
      'log_expense',
      'log_debtor',
      'log_debt_repayment',
      'ask_summary',
      'unknown',
    ]),
    item: z.string().describe('Short product or expense name, e.g. "rice", "cement", "generator fuel"'),
    quantity: z.number().describe('Numeric quantity, or 1 if unspecified'),
    unit: z.string().describe('Unit like "bags", "cartons", "litres", "unit"'),
    revenue_or_cost: z.string().describe('Numeric string in Naira without commas, e.g. "40000" or "0"'),
    counterparty: z.string().describe('Customer or supplier name if mentioned (e.g. "Mama Nkechi"), else ""'),
    payment_method: z.enum(['cash', 'transfer', 'pos', 'credit', 'mixed', 'unknown']),
  }),
});

function parseNaira(text: string): number {
  const cleaned = text.replace(/,/g, '');
  // 1. Prioritize explicit currency prefix (₦/NGN/Naira) or k/m shorthand (e.g. 320k, 1.5m, ₦40000)
  const explicit = [...cleaned.matchAll(/(?:(?:₦|ngn|naira)\s*(\d+(?:\.\d+)?)\s*(k|m)?|\b(\d+(?:\.\d+)?)\s*(k|m))\b/gi)];
  if (explicit.length > 0) {
    let best = 0;
    for (const m of explicit) {
      const raw = parseFloat(m[1] || m[3] || '0');
      const suffix = (m[2] || m[4] || '').toLowerCase();
      const val = suffix === 'm' ? raw * 1_000_000 : suffix === 'k' ? raw * 1_000 : raw;
      if (val > best) best = val;
    }
    return Math.round(best);
  }
  // 2. Otherwise pick the largest plain number >= 100 (avoids confusing "4 bags" with ₦4)
  const plains = [...cleaned.matchAll(/\b(\d+(?:\.\d+)?)\b/g)]
    .map((m) => parseFloat(m[1]))
    .filter((n) => n >= 100);
  return plains.length > 0 ? Math.round(Math.max(...plains)) : 0;
}

function fmtNaira(n: number): string {
  return `₦${Math.abs(Math.round(n)).toLocaleString('en-NG')}`;
}

function fallbackParse(message: string) {
  const lower = message.toLowerCase();
  const amount = parseNaira(message);
  const nameMatch = message.match(/\b((?:Mama|Oga|Alhaji|Chief|Mrs?|Madam)\s+[A-Z][a-z]+)\b/);
  const counterparty = nameMatch ? nameMatch[1] : '';

  let payment: 'cash' | 'transfer' | 'pos' | 'credit' | 'mixed' | 'unknown' = 'unknown';
  if (lower.includes('transfer')) payment = 'transfer';
  else if (lower.includes('pos')) payment = 'pos';
  else if (lower.includes('cash')) payment = 'cash';

  let intent: 'log_sale' | 'log_restock' | 'log_expense' | 'log_debtor' | 'log_debt_repayment' | 'ask_summary' | 'unknown' = 'unknown';
  let item = 'general_goods';

  if (/\b(how much|summary|profit|balance|who.*owe|score)\b/.test(lower)) {
    intent = 'ask_summary';
  } else if (/\b(paid back|pay back|balance me|clear.*debt|repaid|settle)\b/.test(lower)) {
    intent = 'log_debt_repayment';
  } else if (/\b(credit|owe|owes|debt|pay later)\b/.test(lower)) {
    intent = 'log_debtor';
    payment = 'credit';
  } else if (/\b(fuel|diesel|gen|generator|rent|nepa|transport|expense|spent)\b/.test(lower)) {
    intent = 'log_expense';
    item = lower.includes('fuel') || lower.includes('diesel') || lower.includes('gen') ? 'generator fuel' : 'operating expense';
  } else if (/\b(restock|supplier|wholesale|bought stock|order stock)\b/.test(lower)) {
    intent = 'log_restock';
  } else if (/\b(sold|sell|sale|customer bought|made)\b/.test(lower) || amount > 0) {
    intent = 'log_sale';
    if (lower.includes('rice')) item = 'rice';
    else if (lower.includes('cement')) item = 'cement';
    else if (lower.includes('indomie')) item = 'indomie';
  }

  let reply = 'Got it! Tell me what you sold, bought, spent, or who took goods on credit so I can update your ledger.';
  if (intent === 'log_sale') {
    reply = `✅ Sale logged: ${fmtNaira(amount)} (${item}) added to today's revenue ledger.`;
  } else if (intent === 'log_restock') {
    reply = `📦 Restock recorded: ${fmtNaira(amount)} logged under inventory restock.`;
  } else if (intent === 'log_expense') {
    reply = `🧾 Expense logged: ${fmtNaira(amount)} (${item}) deducted from operating cashflow.`;
  } else if (intent === 'log_debtor') {
    reply = `⚠️ Credit noted: ${counterparty || 'Customer'} owes ${fmtNaira(amount)}. I will track this until paid.`;
  } else if (intent === 'log_debt_repayment') {
    reply = `💰 Repayment logged: ${fmtNaira(amount)} received${counterparty ? ` from ${counterparty}` : ''}. Debtors balance updated!`;
  } else if (intent === 'ask_summary') {
    reply = '📊 Your live ledger summary and ESRE Vitals Score are updated in real time right beside this chat.';
  }

  return {
    reply,
    extractedData: {
      intent,
      item,
      quantity: 1,
      unit: 'unit',
      revenue_or_cost: String(amount),
      counterparty,
      payment_method: payment,
    },
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const rawKey = (process.env.ANTHROPIC_API_KEY || '').trim().replace(/^["']|["']$/g, '');

    if (rawKey) {
      try {
        const anthropic = createAnthropic({ apiKey: rawKey });
        const { object } = await generateObject({
          model: anthropic('claude-3-5-haiku-latest'),
          schema: botResponseSchema,
          system: `You are the ESRE Vitals Bot, Crelligent Core's WhatsApp financial copilot for African informal economy merchants (Nigeria focus).
You understand English and Nigerian Pidgin (e.g. "I sell 4 bags rice 320k transfer", "Mama Nkechi carry 3 carton on credit", "I buy diesel 18k").
Convert shorthand amounts to plain numeric strings without commas (10k -> "10000", 1.5m -> "1500000").
Keep 'reply' crisp, warm, WhatsApp-friendly (max 2 sentences, Naira formatted with ₦).`,
          prompt: message,
        });

        return NextResponse.json({
          success: true,
          reply: object.reply,
          extractedData: object.extractedData,
          engine: 'claude',
        });
      } catch (aiError) {
        console.error('[Core Webhook] Claude fallback triggered:', aiError instanceof Error ? aiError.message : aiError);
      }
    }

    const fallback = fallbackParse(message);
    return NextResponse.json({
      success: true,
      reply: fallback.reply,
      extractedData: fallback.extractedData,
      engine: 'fallback',
    });
  } catch (error) {
    console.error('[Core Webhook] Request error:', error);
    return NextResponse.json({ error: 'Failed to process message' }, { status: 500 });
  }
}
