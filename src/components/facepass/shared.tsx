import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowRight, ScanFace, Nfc, QrCode, CircleCheck, AlertCircle, Menu, X, ShieldCheck, Radio, ArrowUpRight, LogOut } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Button } from '@/components/ui/button';
import { useFacePass } from '@/features/facepass/store';
import { methodNames, money, type Method } from '@/features/facepass/simulation';
import { cn } from '@/lib/utils';

export const interfaces = [
  { to: '/chiosc', name: 'Chioșc', detail: 'Contul tău, sub control', number: '01', icon: ScanFace },
  { to: '/intrare', name: 'Intrare festival', detail: 'Mai puține cozi. Mai multă muzică.', number: '02', icon: QrCode },
  { to: '/plata', name: 'Terminal de plată', detail: 'Un gest. O plată. Înapoi la festival.', number: '03', icon: Nfc },
  { to: '/aplicatie', name: 'Aplicația ta', detail: 'Totul începe de acasă.', number: '04', icon: ShieldCheck },
] as const;
export function Logo({ light = false }: { light?: boolean }) {
  return <Link to="/" aria-label="FacePass — pagina principală" className={cn('flex items-center gap-2.5 text-[25px] font-semibold font-display', light && 'text-inverse')}><span className="logo-mark"><ScanFace size={24} strokeWidth={1.7} /></span>facepass<span className="text-primary text-2xl -ml-2">.</span></Link>;
}
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: s => s.location.pathname });
  useEffect(() => setOpen(false), [pathname]);
  return <header className="site-header"><div className="site-width flex h-20 items-center justify-between gap-6"><Logo /><nav className="hidden lg:flex items-center gap-7" aria-label="Navigare principală">{interfaces.slice(0, 3).map(i => <Link key={i.to} to={i.to} className={cn('text-sm transition-colors hover:text-primary', pathname === i.to ? 'text-primary font-semibold' : 'text-muted-foreground')}>{i.name}</Link>)}</nav><div className="flex items-center gap-5"><span className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground"><span className="status-dot" /> Mod simulare</span><Button asChild className="hidden sm:inline-flex h-10"><Link to="/aplicatie">Aplicația mea <ArrowUpRight /></Link></Button><Button variant="ghost" size="icon" className="lg:hidden" aria-label={open ? 'Închide meniul' : 'Deschide meniul'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></div></div>{open && <nav className="site-width pb-5 flex flex-col gap-3 lg:hidden" aria-label="Navigare mobilă">{interfaces.map(i => <Link key={i.to} to={i.to} className="py-2 text-sm">{i.name}</Link>)}</nav>}</header>;
}
export function Footer() {
  return <footer className="border-t border-border"><div className="site-width py-7 flex flex-wrap justify-between gap-4 items-center"><Logo /><p className="text-xs text-muted-foreground">© 2026 FacePass. Mai aproape de experiență.</p><span className="text-xs text-muted-foreground flex gap-2 items-center"><ShieldCheck size={14} /> Confidențialitate prin alegere.</span></div></footer>;
}
export function PageHeading({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle: string; children?: ReactNode }) {
  return <div className="page-heading"><div><p className="eyebrow mb-3">{eyebrow}</p><h1 className="font-display text-3xl md:text-[40px] leading-tight font-semibold">{title}</h1><p className="text-muted-foreground mt-3 text-sm md:text-base">{subtitle}</p></div><div className="flex items-center gap-3">{children}<span className="simulation-badge"><Radio size={13} /> SIMULARE</span></div></div>;
}
export function MethodPicker({ value, onChange }: { value: Method; onChange: (value: Method) => void }) {
  return <div className="method-picker" aria-label="Metodă de identificare">{(['face', 'nfc', 'qr'] as const).map(method => { const Icon = method === 'face' ? ScanFace : method === 'nfc' ? Nfc : QrCode; return <Button key={method} variant="ghost" onClick={() => onChange(method)} aria-pressed={value === method} className={cn('h-11 flex-1 rounded-sm', value === method && 'bg-background text-foreground shadow-sm')}><Icon />{method === 'nfc' ? 'Brățară' : methodNames[method]}</Button>; })}</div>;
}
export function ParticipantSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const { participants } = useFacePass();
  return <label className="flex flex-col gap-2 text-xs text-muted-foreground">Participant demonstrativ<select className="field text-foreground" value={value} onChange={e => onChange(e.target.value)}>{participants.map(p => <option key={p.id} value={p.id}>{p.name}{p.id === 'mihai' ? ' · fără acord facial' : ''}</option>)}</select></label>;
}
export function CameraPanel({ method, scanning = false, idle = false }: { method: Method; scanning?: boolean; idle?: boolean }) {
  return <div className={cn('camera-panel', scanning && 'is-scanning', idle && 'is-idle')}><div className="camera-top"><span className="flex items-center gap-2"><span className="status-dot" />{idle ? 'În așteptare' : scanning ? 'Verificare simulată' : 'Cameră simulată'}</span><span>FP / 01</span></div><div className="camera-frame"><span className="scan-corner tl" /><span className="scan-corner tr" /><span className="scan-corner bl" /><span className="scan-corner br" />{method === 'face' ? <svg viewBox="0 0 200 240" className="face-silhouette" aria-label="Siluetă facială demonstrativă"><path d="M45 237c0-44 22-61 55-61s55 17 55 61" /><path d="M100 28c-32 0-44 25-42 58l5 39c3 28 20 45 37 45s34-17 37-45l5-39c2-33-10-58-42-58Z" /><path className="face-feature" d="M78 92h9m26 0h9m-22 9-5 23h10m-19 20q14 9 28 0" /></svg> : method === 'nfc' ? <Nfc className="size-24 text-camera-detail" strokeWidth={1} /> : <QrCode className="size-24 text-camera-detail" strokeWidth={1} />}{scanning && <div className="scan-line" />}</div><div className="camera-bottom"><span>{method === 'face' ? 'Astra S · RGB' : method === 'nfc' ? 'Cititor NFC' : 'Scaner QR'}</span><span>FĂRĂ HARDWARE CONECTAT</span></div></div>;
}
export function Scanner({ method, onComplete, disabled = false, label = 'Pornește simularea' }: { method: Method; onComplete: () => void; disabled?: boolean; label?: string }) {
  const [scanning, setScanning] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);
  return <><CameraPanel method={method} scanning={scanning} idle={!scanning} /><Button size="lg" className="w-full h-12 mt-5" disabled={scanning || disabled} onClick={() => { setScanning(true); timeout.current = setTimeout(() => { setScanning(false); onComplete(); }, 1100); }}><ScanFace />{scanning ? 'Se verifică…' : label}{!scanning && <ArrowRight className="ml-auto" />}</Button><p className="text-xs text-muted-foreground text-center mt-3">Simulare digitală. Nu se capturează imagini sau date biometrice.</p></>;
}
export function Notice({ error = false, children }: { error?: boolean; children: ReactNode }) {
  const Icon = error ? AlertCircle : CircleCheck;
  return <div role={error ? 'alert' : 'status'} className={cn('notice', error && 'notice-error')}><Icon size={20} className="shrink-0" /><div>{children}</div></div>;
}
export function Ticket({ name, ticket, compact = false }: { name: string; ticket: string; compact?: boolean }) {
  return <div className={cn('festival-ticket', compact && 'compact-ticket')}><div className="flex justify-between gap-3 items-start"><div><p className="text-xs text-inverse/65 font-medium">FESTIVAL PASS / 2026</p><h3 className="font-display text-3xl mt-2">DAY & NIGHT<span className="text-highlight">.</span></h3></div><ArrowUpRight size={25} className="text-highlight" /></div><p className="text-inverse/70 text-xs mt-3">17–19 IULIE · CLUJ-NAPOCA</p><div className="ticket-perforation" /><div className="flex justify-between items-center gap-4"><div><p className="font-medium">{name}</p><p className="text-inverse/65 text-xs mt-1">General Access · 3 zile</p><p className="font-mono text-inverse/50 text-[10px] mt-4">{ticket}</p></div><div className="qr-paper"><QRCodeSVG value={`facepass-demo:${ticket}`} size={78} bgColor="var(--qr-background)" fgColor="var(--qr-foreground)" /></div></div><div className="flex justify-between mt-5 text-xs"><span className="flex items-center gap-1.5"><CircleCheck size={13} /> Bilet activ</span><span className="text-inverse/60">BILET DEMONSTRATIV</span></div></div>;
}
export function Balance({ balance, children }: { balance: number; children?: ReactNode }) {
  return <div className="balance-band"><div><p className="text-sm text-muted-foreground">Sold disponibil</p><p className="font-display text-4xl font-semibold mt-3">{money(balance)} <span className="text-lg font-normal text-muted-foreground">lei</span></p></div>{children}</div>;
}
export function SessionExit({ onClick }: { onClick: () => void }) { return <Button variant="outline" onClick={onClick}><LogOut />Încheie sesiunea</Button>; }
