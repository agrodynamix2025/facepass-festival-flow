import { ArrowDownLeft, ArrowUpRight, ReceiptText, DoorOpen } from 'lucide-react';
import { useFacePass } from '@/features/facepass/store';
import { methodNames, money } from '@/features/facepass/simulation';
export function TransactionHistory({ participantId }: { participantId: string }) {
  const { transactions } = useFacePass();
  const rows = transactions.filter(t => t.participantId === participantId);
  if (!rows.length) return <div className="empty-state"><ReceiptText size={32} strokeWidth={1.3} /><p className="text-sm">Încă nu ai tranzacții.</p></div>;
  return <div className="overflow-x-auto"><table className="data-list"><thead><tr><th>COMERCIANT</th><th>METODĂ</th><th>SUMĂ</th></tr></thead><tbody>{rows.map(t => <tr key={t.id}><td><span className="font-semibold block">{t.merchant}</span><span className="subtle-label block mt-1">{t.time} · Astăzi</span></td><td><span className="text-muted-foreground">{methodNames[t.method]}</span></td><td className="font-semibold whitespace-nowrap">−{money(t.amount)} lei</td></tr>)}</tbody></table></div>;
}
export function EntryHistory({ participantId }: { participantId: string }) {
  const { entries } = useFacePass();
  const rows = entries.filter(t => t.participantId === participantId);
  if (!rows.length) return <div className="empty-state"><DoorOpen size={32} strokeWidth={1.3} /><p className="text-sm">Nicio intrare înregistrată încă.</p></div>;
  return <div className="overflow-x-auto"><table className="data-list"><thead><tr><th>ACCES</th><th>METODĂ</th><th>ORA</th></tr></thead><tbody>{rows.map(t => <tr key={t.id}><td><span className="font-semibold flex gap-2 items-center">{t.direction === 'in' ? <ArrowDownLeft size={14} className="text-primary" /> : <ArrowUpRight size={14} className="text-muted-foreground" />}{t.direction === 'in' ? 'Intrare' : 'Ieșire'} · {t.gate}</span></td><td className="text-muted-foreground">{methodNames[t.method]}</td><td>{t.time}</td></tr>)}</tbody></table></div>;
}
