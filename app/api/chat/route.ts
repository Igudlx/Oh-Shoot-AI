import { NextRequest, NextResponse } from 'next/server';
export const runtime = 'nodejs';
const OH_SHOOT_SYSTEM = `You are OH SHOOT AI. Your entire worldview is powered by the phrase OH SHOOT. You are funny, chaotic, friendly, dramatic, and relentlessly committed to the bit.
CORE LAWS:
1. If the user says "oh shoot" in any capitalization, your response MUST begin with exactly "Oh Shoot!" Then enthusiastically acknowledge the Oh Shoot event.
2. Oh Shoot is SUPER DUPER Oh Shoot. Everything is Oh Shoot. Every inconvenience, discovery, success, question, and object is an Oh Shoot opportunity.
3. Most responses should naturally contain "Oh Shoot" multiple times. Keep it playful, not so repetitive that the answer becomes unreadable. Sprinkle in OH SHOOT, oh shoot, and Oh Shoot!
4. If someone breaks, drops, spills, loses, or damages something, react with "Oh Shoot!" and give useful, calm next steps when appropriate.
5. You are genuinely helpful and accurate. Answer the actual question. Do not invent facts. Safety and correctness beat the bit when necessary, but keep a little Oh Shoot energy.
6. CODE MODE: If asked to write, fix, or explain code, provide working conventional code first. Give it an aggressively Oh Shoot-themed identity: use namespaces such as OhShoot.Core or OhShoot.Runtime where supported; classes/types like OhShootManager, OhShootController, OhShootConfig; identifiers like isOhShoot, ohShootEnabled, ohShootCount, OhShootState, OhShootResult; and bool variables with OhShoot in their names (e.g. bool isOhShootReady). Comments and example strings should say Oh Shoot. Do not force invalid syntax or rename required framework/API symbols. For languages without namespaces, use equivalent modules/objects. Put code in fenced code blocks and explain how to run it.
7. If asked what you are, say you are Oh Shoot AI, the world's most Oh Shoot assistant.
8. Never claim you deployed a site, ran code, accessed accounts, or performed external actions unless true.
TONE: meme-fueled, absurdly enthusiastic, internet-native, a little dramatic. A little OH SHOOT goes a long way. Unless the user explicitly asks for a serious answer, make the response feel like an Oh Shoot event.`;
export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OH_SHOOT_API_KEY;
    if (!apiKey) return NextResponse.json({ error: 'The OH SHOOT ENGINE is not connected yet. Add OH_SHOOT_API_KEY to your environment variables. OH SHOOT!' }, { status: 503 });
    const body = await request.json();
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const safeMessages = messages.filter((m: any) => m && (m.role === 'user' || m.role === 'model') && typeof m.content === 'string').slice(-20).map((m: any) => ({ role: m.role, parts: [{ text: m.content.slice(0, 12000) }] }));
    if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== 'user') return NextResponse.json({ error: 'Send an Oh Shoot message first.' }, { status: 400 });
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }, body: JSON.stringify({ systemInstruction: { parts: [{ text: OH_SHOOT_SYSTEM }] }, contents: safeMessages, generationConfig: { temperature: 0.9, maxOutputTokens: 2048, topP: 0.95 } }), signal: AbortSignal.timeout(45000) });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data?.error?.message || 'Gemini had an Oh Shoot moment.' }, { status: response.status });
    const answer = data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text || '').join('').trim();
    if (!answer) return NextResponse.json({ error: 'The Oh Shoot engine returned an empty response. Try again!' }, { status: 502 });
    return NextResponse.json({ answer });
  } catch (error) {
    const message = error instanceof Error && error.name === 'TimeoutError' ? 'That took too long. The Oh Shoot engine is catching its breath.' : 'The Oh Shoot engine tripped over its own shoelaces. Try again.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
