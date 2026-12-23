import Link from 'next/link';
import type {ReactNode} from 'react';
import {divisions,workSteps} from '../lib/rtc-v4';
export function PageHero({eyebrow,title,description,children}:{eyebrow:string;title:string;description:string;children?:ReactNode}){
 return <section className="v4-page-hero"><div className="container v4-page-hero-inner"><div className="v4-kicker"><span/> {eyebrow}</div><h1>{title}</h1><p>{description}</p>{children}</div><div className="v4-orb v4-orb-one"/><div className="v4-orb v4-orb-two"/></section>;
}
export function SectionTitle({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}){
 return <div className="v4-section-title"><div><span className="v4-kicker v4-kicker-light"><span/>{eyebrow}</span><h2>{title}</h2></div>{description&&<p>{description}</p>}</div>;
}
export function Status({value}:{value:string}){return <span className={'v4-status '+(value.includes('R&D')?'v4-status-concept':value.includes('Expanding')?'v4-status-expanding':'v4-status-existing')}>{value}</span>}
export function DivisionCards(){return <div className="v4-division-grid">{divisions.map((d)=><Link className="v4-division" href={d.href} key={d.id}><div className="v4-division-top"><span className="v4-index">{d.icon} / RTC</span><span className="v4-circle-arrow">↗</span></div><div><Status value={d.phase}/><h3>{d.name}</h3><p>{d.description}</p></div><span className="v4-card-link">Explore focus area <b>→</b></span></Link>)}</div>}
export function WorkSteps(){return <div className="v4-step-grid">{workSteps.map(s=><div className="v4-step-card" key={s.num}><span>{s.num}</span><h3>{s.title}</h3><p>{s.desc}</p></div>)}</div>}
export function Points({items}:{items:string[]}){return <div className="v4-points">{items.map(x=><div key={x}><span className="v4-point-dot"/>{x}</div>)}</div>}
export function CTA({title='Let’s explore the right business workflow.',description='Tell us about your requirements and we can discuss an appropriate next step.'}:{title?:string;description?:string}){return <section className="v4-cta-section"><div className="container"><div className="v4-cta"><div><span className="v4-kicker">START A CONVERSATION</span><h2>{title}</h2><p>{description}</p></div><Link href="/request-proposal" className="v4-action v4-action-light">Request a proposal <span>↗</span></Link></div></div></section>}
export function FeatureGrid({items}:{items:{title:string;description:string}[]}){return <div className="v4-feature-grid">{items.map((x,i)=><article className="v4-feature" key={x.title}><span className="v4-feature-num">0{i+1}</span><h3>{x.title}</h3><p>{x.description}</p></article>)}</div>}
