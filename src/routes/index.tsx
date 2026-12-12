import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, ScanFace, Nfc, QrCode, ShieldCheck, MoveDown, Check, Radio } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { interfaces } from '@/components/facepass/shared';
import festival from '@/assets/festival.jpg.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'FacePass — Mai mult festival. Mai puține griji.' },
    { name: 'description', content: 'Identitatea ta digitală de festival. Intrare, plăți și brățara ta, într-un singur cont. Descoperă cele patru experiențe FacePass.' },
    { property: 'og:title', content: 'FacePass — Mai mult festival. Mai puține griji.' },
    { property: 'og:description', content: 'Un singur cont. Față, brățară sau QR. Experiența de festival, fără griji.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});
function Index() {
  return <main>
    <section className="landing-hero">
      <img src={festival.url} alt="Publicul unui festival de muzică în aer liber, în lumina apusului" className="hero-photo" fetchPriority="high" />
      <div className="hero-shade" />
      <div className="site-width hero-content">
        <div className="hero-eyebrow"><span className="status-dot" /> IDENTITATEA TA DE FESTIVAL</div>
        <h1 className="font-display"><span className="hero-brand">FacePass<span className="text-highlight">.</span></span><span className="hero-title">Mai mult festival.<br />Mai puține griji.</span></h1>
        <p className="hero-description">Intră. Plătește. Bucură-te.<br />Un singur cont, de la primul beat până la ultimul bis.</p>
        <div className="flex flex-wrap gap-3 mt-8"><Button asChild size="lg" className="hero-primary"><Link to="/aplicatie">Începe experiența <ArrowUpRight /></Link></Button><Button variant="outline" size="lg" className="hero-secondary" onClick={() => document.getElementById('interfete')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Explorează interfețele <ArrowRight /></Button></div>
        <div className="hero-trust"><span><Check size={14} /> Fața este opțională</span><span><Check size={14} /> Tu confirmi fiecare plată</span></div>
        <div className="hero-bottom"><span>MAI APROAPE DE MUZICĂ. MAI DEPARTE DE COZI.</span><MoveDown size={18} /></div>
      </div>
      <div className="hero-pass"><span className="pass-label">UN CONT. TREI POSIBILITĂȚI.</span><div className="flex gap-5 mt-4">{[{ Icon: ScanFace, label: 'Față' }, { Icon: Nfc, label: 'Brățară' }, { Icon: QrCode, label: 'QR' }].map(({ Icon, label }) => <div key={label} className="flex flex-col gap-2 items-center"><Icon size={28} strokeWidth={1.4} /><span className="text-xs">{label}</span></div>)}</div><div className="pass-status"><span className="status-dot" /> Aceeași identitate. Alegerea ta.</div></div>
    </section>
    <section className="benefit-strip"><div className="site-width grid grid-cols-1 sm:grid-cols-3"><div><ScanFace /><span>Trei moduri de identificare</span></div><div><ShieldCheck /><span>Controlul rămâne la tine</span></div><div><Nfc /><span>Un singur portofel de festival</span></div></div></section>
    <section id="interfete" className="site-width interfaces-section">
      <div className="flex flex-wrap justify-between gap-5 items-end mb-9"><div><p className="eyebrow mb-3">ECOSISTEMUL FACEPASS</p><h2 className="font-display text-3xl md:text-4xl font-semibold">Patru interfețe. O singură experiență.</h2></div><p className="text-sm text-muted-foreground max-w-[310px] leading-relaxed">De acasă până în mijlocul festivalului,<br className="hidden md:block" /> totul este conectat prin tine.</p></div>
      <div className="interface-grid">{interfaces.map(i => <Link to={i.to} key={i.to} className="interface-card group"><div className="flex items-center justify-between"><span className="font-mono text-xs text-muted-foreground">/{i.number}</span><ArrowUpRight size={20} className="text-muted-foreground group-hover:text-primary transition-colors" /></div><div className="interface-icon"><i.icon strokeWidth={1.2} /></div><h3 className="font-display text-xl font-semibold">{i.name}</h3><p className="text-sm text-muted-foreground mt-2 min-h-10 leading-relaxed">{i.detail}</p><div className="interface-link">Deschide interfața <ArrowRight size={16} /></div></Link>)}</div>
      <div className="demo-disclaimer"><span className="flex gap-2 items-center font-medium"><Radio size={15} /> Experiență demonstrativă</span><span>Camera, NFC-ul și plățile sunt simulate. Fără date biometrice reale.</span></div>
    </section>
    <section className="privacy-section"><div className="site-width grid md:grid-cols-2 gap-10 items-center"><div><p className="eyebrow mb-4">IDENTITATE, NU COMPROMISURI</p><h2 className="font-display text-3xl md:text-[40px] leading-tight font-semibold">Festivalul e despre libertate.<br />Și alegerea ta, la fel.</h2><p className="text-muted-foreground text-sm leading-7 max-w-lg mt-5">Fața, brățara sau codul QR duc la același cont. Tu alegi cum intri și cum plătești. Dacă pierzi brățara, soldul și experiența rămân ale tale.</p><Button asChild variant="link" className="px-0 mt-4"><Link to="/aplicatie">Descoperă contul tău <ArrowRight /></Link></Button></div><div className="privacy-points">{[{ title: 'Acordul tău. Regulile tale.', body: 'Identificarea facială este opțională. Îți poți retrage acordul oricând.' }, { title: 'Nicio plată fără un „da”.', body: 'Vezi suma și confirmi fiecare plată înainte de a fi scăzută din sold.' }, { title: 'O brățară pierdută. Nu și accesul.', body: 'Blochează brățara și continuă cu QR sau cu fața, dacă ai ales această opțiune.' }].map(p => <div key={p.title} className="flex gap-4"><span className="privacy-check"><Check size={17} /></span><div><h3 className="font-semibold text-sm">{p.title}</h3><p className="text-muted-foreground text-sm mt-2 leading-relaxed">{p.body}</p></div></div>)}</div></div></section>
  </main>;
}
