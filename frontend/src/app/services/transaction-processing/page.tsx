import type {Metadata} from 'next';
import {PageHero,SectionTitle,FeatureGrid,Points,CTA} from '../../../components/rtc-v4';
import {getPublishedServices} from '../../../lib/api';
export const metadata:Metadata={title:'Transaction Processing'};
export const dynamic='force-dynamic';
const featureItems=[{title:'Invoice workflow support',description:'Organize and validate business invoice information.'},
{title:'Data and transaction validation',description:'Apply predefined checks and document anomalies.'},
{title:'Reconciliation',description:'Compare permitted records and flag differences.'},
{title:'Exception review',description:'Capture anomalies for trained human decision-makers.'}];
export default async function Detail(){
 let updatedSummary:string|undefined;
 try{ const records=await getPublishedServices();updatedSummary=records.find(x=>x.slug==='transaction-processing')?.summary; }catch{}
 return <><PageHero eyebrow={'BUSINESS PROCESS SERVICES · TRANSACTIONS'} title={'Transaction Processing'} description={updatedSummary||'RTC is developing a structured presentation of transaction services including validation, invoice processing, reconciliation and exception handling. Service availability varies.'}><span className="v4-hero-label">Planned service scope</span></PageHero>
 <section className="v4-section"><div className="container"><SectionTitle eyebrow="SERVICE AREAS" title="What this area covers." description="Illustrative capabilities for discovery and scoping; availability and project terms require confirmation."/><FeatureGrid items={featureItems}/></div></section>
 <section className="v4-section v4-tint"><div className="container v4-split"><div><div className="v4-kicker v4-kicker-light"><span/> PROPOSED DELIVERABLES</div><h2 className="v4-big-heading">A structured, transparent approach.</h2><p className="v4-muted-copy">We start by understanding current tasks, required outputs and the necessary level of human oversight.</p></div><div><Points items={["Invoice operations", "Validation", "Reconciliation", "Exception management"]}/><p className="v4-small-note">Operational responsibilities, data access and quality requirements must be agreed before processing client information.</p></div></div></section>
 <CTA title="Discuss a project in this service area." description="Share your workflow, required output and timing to assess the appropriate next step."/></>
}
