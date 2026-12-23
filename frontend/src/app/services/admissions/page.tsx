import type {Metadata} from 'next';
import {PageHero,SectionTitle,FeatureGrid,Points,CTA} from '../../../components/rtc-v4';
import {getPublishedServices} from '../../../lib/api';
export const metadata:Metadata={title:'Admissions & Education Process Outsourcing'};
export const dynamic='force-dynamic';
const featureItems=[{title:'Application process coordination',description:'Organize stages of application intake, review and handoff.'},
{title:'Documentation workflows',description:'Support systematic collection and review of application documents.'},
{title:'Data organization',description:'Maintain structured records and track application status.'},
{title:'Process communication',description:'Coordinate handoffs, follow-ups and reporting requirements.'}];
export default async function Detail(){
 let updatedSummary:string|undefined;
 try{ const records=await getPublishedServices();updatedSummary=records.find(x=>x.slug==='rtc-admissions-outsourcing')?.summary; }catch{}
 return <><PageHero eyebrow={'BUSINESS SERVICES · ADMISSIONS'} title={'Admissions & Education Process Outsourcing'} description={updatedSummary||'RTC’s admissions-related business area focuses on education operations and structured administrative support. Individual activities should be scoped and confirmed before a client engagement.'}><span className="v4-hero-label">Established business area</span></PageHero>
 <section className="v4-section"><div className="container"><SectionTitle eyebrow="SERVICE AREAS" title="What this area covers." description="Illustrative capabilities for discovery and scoping; availability and project terms require confirmation."/><FeatureGrid items={featureItems}/></div></section>
 <section className="v4-section v4-tint"><div className="container v4-split"><div><div className="v4-kicker v4-kicker-light"><span/> PROPOSED DELIVERABLES</div><h2 className="v4-big-heading">A structured, transparent approach.</h2><p className="v4-muted-copy">We start by understanding current tasks, required outputs and the necessary level of human oversight.</p></div><div><Points items={["Admissions process outsourcing", "Student data administration", "Document workflows", "Structured education operations"]}/><p className="v4-small-note">For education providers and related organizations evaluating admissions process support.</p></div></div></section>
 <CTA title="Discuss a project in this service area." description="Share your workflow, required output and timing to assess the appropriate next step."/></>
}
