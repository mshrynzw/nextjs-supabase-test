import { NextRequest, NextResponse } from 'next/server';

let subscriptions: any[] = []; // 本番ではDB保存推奨

export async function POST(req: NextRequest) {
  const sub = await req.json();
  subscriptions.push(sub);
  return NextResponse.json({ ok: true });
}

export { subscriptions }; // 送信APIで使うためexport