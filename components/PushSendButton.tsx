'use client';
export function PushSendButton() {
  const send = async () => {
    await fetch('/api/push/send', { method: 'POST' });
    alert('送信リクエスト完了');
  };
  return <button className="bg-blue-500 text-white p-2 rounded-md" onClick={send}>Push通知を送信</button>;
}