import type {Metadata} from 'next';
import {PageHero,SectionTitle,FeatureGrid,Points,CTA} from '../../../components/rtc-v4';
import {getPublishedServices} from '../../../lib/api';
export const metadata:Metadata={title:'Knowledge Process Outsourcing'};
export const dynamic='force-dynamic';
const featureItems=[{title:'Business research',description:'Organize sources and prepare structured business information.'},
{title:'Information review',description:'Review data consistency and support knowledge validation.'},
{title:'Reporting preparation',description:'Prepare useful business summaries and working reports.'},
{title:'Documentation workflows',description:'Maintain records, templates and review checkpoints.'}];
export default async function Detail(){
 let updatedSummary:string|undefined;
 try{ const records=await getPublishedServices();updatedSummary=records.find(x=>x.slug==='knowledge-process-outsourcing')?.summary; }catch{}
 return <><PageHero eyebrow={'BUSINESS PROCESS SERVICES · KPO'} title={'Knowledge Process Outsourcing'} description={updatedSummary||'RTC is considering a focused knowledge-process portfolio spanning structured research, information review, reporting and documentation. Confirm deliverable scope and availability with RTC.'}><span className="v4-hero-label">Planned service scope</span></PageHero>
 <section className="v4-section"><div className="container"><SectionTitle eyebrow="SERVICE AREAS" title="What this area covers." description="Illustrative capabilities for discovery and scoping; availability and project terms require confirmation."/><FeatureGrid items={featureItems}/></div></section>
 <section className="v4-section v4-tint"><div className="container v4-split"><div><div className="v4-kicker v4-kicker-light"><span/> PROPOSED DELIVERABLES</div><h2 className="v4-big-heading">A structured, transparent approach.</h2><p className="v4-muted-copy">We start by understanding current tasks, required outputs and the necessary level of human oversight.</p></div><div><Points items={["Research support", "Data interpretation", "Reporting support", "Documentation"]}/><p className="v4-small-note">The detailed KPO service scope remains subject to verification and a project agreement.</p></div></div></section>
 <CTA title="Discuss a project in this service area." description="Share your workflow, required output and timing to assess the appropriate next step."/></>
}
