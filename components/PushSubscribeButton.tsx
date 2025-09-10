'use client';
import { useEffect, useState } from 'react';

export function PushSubscribeButton() {
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js');
    }
  }, []);

  const subscribe = async () => {
    const reg = await navigator.serviceWorker.ready;
    // 既存の購読があれば解除
    const existing = await reg.pushManager.getSubscription();
    if (existing) {
      await existing.unsubscribe();
    }
    const key = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!;
    const sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(key),
    });
    // サーバーに購読情報を送信
    await fetch('/api/push/subscribe', {
      method: 'POST',
      body: JSON.stringify(sub),
      headers: { 'Content-Type': 'application/json' },
    });
    setSubscribed(true);
  };

  // VAPID鍵の変換
  function urlBase64ToUint8Array(base64String: string) {
    const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const raw = atob(base64);
    return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
  }

  return (
    <button className="bg-blue-500 text-white p-2 rounded-md" onClick={subscribe} disabled={subscribed}>
      {subscribed ? '購読済み' : 'Push通知を購読'}
    </button>
  );
}