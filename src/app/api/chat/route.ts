import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { PORTFOLIO_CONTEXT } from '../../../utils/portfolio-context';
import { isLocale } from '../../../lib/i18n/config';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== 'object' || !('message' in body) || !('locale' in body)) {
      return NextResponse.json({ error: 'Invalid chat request' }, { status: 400 });
    }

    const { message, locale } = body as { message: unknown; locale: unknown };
    if (typeof message !== 'string' || !message.trim() || typeof locale !== 'string' || !isLocale(locale)) {
      return NextResponse.json({ error: 'Invalid chat request' }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const responseLanguage = locale === 'id' ? 'Bahasa Indonesia' : 'English';
    const prompt = `
      ${PORTFOLIO_CONTEXT}

      LANGUAGE RULE:
      Answer in ${responseLanguage}. Keep technical terms in English when they are commonly used in the industry. Preserve all privacy and topic guardrails above.

      Pertanyaan pengunjung: "${message}"
      Jawaban asisten:
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    return NextResponse.json({ reply: responseText });
  } catch {
    return NextResponse.json({ error: "Gagal merespon permintaan AI" }, { status: 500 });
  }
}
