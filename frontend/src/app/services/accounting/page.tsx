import type {Metadata} from 'next';
import {PageHero,SectionTitle,FeatureGrid,Points,CTA} from '../../../components/rtc-v4';
import {getPublishedServices} from '../../../lib/api';
export const metadata:Metadata={title:'Accounting & Financial Process Outsourcing'};
export const dynamic='force-dynamic';
const featureItems=[{title:'Bookkeeping support',description:'Organize transaction records and financial documents.'},
{title:'Accounts payable and receivable support',description:'Support invoice and payment-record workflows.'},
{title:'Reconciliation assistance',description:'Compare records, identify discrepancies and prepare exception lists.'},
{title:'Business reporting',description:'Prepare structured data summaries and management reports.'}];
export default async function Detail(){
 let updatedSummary:string|undefined;
 try{ const records=await getPublishedServices();updatedSummary=records.find(x=>x.slug==='rtc-accounting-outsourcing')?.summary; }catch{}
 return <><PageHero eyebrow={'BUSINESS SERVICES · ACCOUNTING'} title={'Accounting & Financial Process Outsourcing'} description={updatedSummary||'RTC’s accounting-related services provide a foundation for discussing bookkeeping support, reconciliation and financial data operations. Exact deliverables and regulatory responsibility depend on agreed scope.'}><span className="v4-hero-label">Established business area</span></PageHero>
 <section className="v4-section"><div className="container"><SectionTitle eyebrow="SERVICE AREAS" title="What this area covers." description="Illustrative capabilities for discovery and scoping; availability and project terms require confirmation."/><FeatureGrid items={featureItems}/></div></section>
 <section className="v4-section v4-tint"><div className="container v4-split"><div><div className="v4-kicker v4-kicker-light"><span/> PROPOSED DELIVERABLES</div><h2 className="v4-big-heading">A structured, transparent approach.</h2><p className="v4-muted-copy">We start by understanding current tasks, required outputs and the necessary level of human oversight.</p></div><div><Points items={["Accounting data operations", "AP and AR support", "Reconciliation workflows", "Reporting coordination"]}/><p className="v4-small-note">Accounting support is distinct from regulated audit, tax or assurance services unless performed by appropriately authorized professionals.</p></div></div></section>
 <CTA title="Discuss a project in this service area." description="Share your workflow, required output and timing to assess the appropriate next step."/></>
}
