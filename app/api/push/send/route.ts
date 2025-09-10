import { NextResponse } from 'next/server';
import webpush from 'web-push';
import { subscriptions } from '../subscribe/route';

webpush.setVapidDetails(
  'mailto:your@email.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
);

export async function POST() {
  // テスト用: 全購読者に送信
  await Promise.all(
    subscriptions.map((sub) =>
      webpush.sendNotification(sub, JSON.stringify({ title: 'テスト', body: 'Web Push送信成功！' }))
    )
  );
  return NextResponse.json({ ok: true });
}