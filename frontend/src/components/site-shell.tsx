'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState} from 'react';
import {rtc} from '../lib/rtc-v4';
const links=[
  {href:'/',label:'Home'},{href:'/about',label:'About RTC'},
  {href:'/services',label:'Services'},{href:'/services/technology',label:'IT Solutions'},
  {href:'/services/agentic-ai',label:'Agentic AI'},
  {href:'/industries',label:'Industries'},{href:'/insights',label:'Insights'},
];
export function Header(){
 const [open,setOpen]=useState(false),path=usePathname();
 return <header className="site-header"><div className="container nav-bar">
  <Link href="/" className="brand" aria-label="RTC home" onClick={()=>setOpen(false)}><span className="brand-mark">R<span className="brand-mark-highlight">T</span>C<span className="brand-dot">.</span></span><span className="brand-name">KNOWLEDGE<br/>SERVICES</span></Link>
  <button className="mobile-toggle" aria-label="Toggle navigation" aria-expanded={open} aria-controls="primary-nav" onClick={()=>setOpen(!open)}>{open?'Close ✕':'Menu ☰'}</button>
  <nav id="primary-nav" className={'nav-links '+(open?'is-open':'')} aria-label="Primary navigation">{links.map(link=><Link key={link.href} href={link.href} onClick={()=>setOpen(false)} className={path===link.href?'active':''}>{link.label}</Link>)}<Link href="/request-proposal" className="nav-cta" onClick={()=>setOpen(false)}>Request proposal <span aria-hidden>↗</span></Link></nav>
 </div></header>;
}
export function Footer(){return <footer className="footer"><div className="container"><div className="footer-main"><div><Link href="/" className="footer-brand">RTC<span>.</span></Link><p>Business process expertise.<br/>Technology expansion.<br/>A responsible approach to AI.</p><span className="muted-small">{rtc.legalName}<br/>{rtc.location}</span></div><div className="footer-col"><b>Company</b><Link href="/about">About us</Link><Link href="/how-we-work">How we work</Link><Link href="/industries">Industries</Link><Link href="/insights">Insights</Link></div><div className="footer-col"><b>Services</b><Link href="/services/admissions">Admissions operations</Link><Link href="/services/accounting">Accounting operations</Link><Link href="/services/kpo">Knowledge processes</Link><Link href="/services/transaction-processing">Transaction processing</Link><Link href="/services/technology">IT solutions</Link><Link href="/services/agentic-ai">Agentic AI roadmap</Link></div><div className="footer-col"><b>Connect</b><Link href="/contact">Contact RTC</Link><Link href="/request-proposal">Request proposal</Link><Link href="/careers">Careers</Link><Link href="/privacy">Privacy notice</Link><span className="muted-small">{rtc.location}</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {rtc.legalName}.</span><span>AI and expansion-stage capabilities are clearly labeled; availability is subject to confirmation.</span></div></div></footer>}
