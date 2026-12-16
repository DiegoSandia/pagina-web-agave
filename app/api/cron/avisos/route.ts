import { NextResponse } from 'next/server';
import { noticeForToday, sendToAll } from '@/lib/push';

// Vercel Cron (vercel.json) calls this at 2 PM Mexico City on Wednesday, Friday and Sunday.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const notice = noticeForToday();
  if (!notice) return NextResponse.json({ ok: true, skipped: 'no notice today' });
  const result = await sendToAll(notice);
  return NextResponse.json({ ...result, notice: notice.title });
}
