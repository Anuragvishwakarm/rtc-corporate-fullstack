import type {Metadata} from 'next';
import {PageHero,SectionTitle,FeatureGrid,Points,CTA} from '../../../components/rtc-v4';
import {getPublishedServices} from '../../../lib/api';
export const metadata:Metadata={title:'Agentic AI & Intelligent Automation'};
export const dynamic='force-dynamic';
const featureItems=[{title:'Transaction classification — concept',description:'Explore narrow classification use cases with measurable evaluation.'},
{title:'Exception handling — concept',description:'Route uncertain or high-impact cases for human review.'},
{title:'Private model hosting — proposed',description:'Evaluate local or private deployments with appropriate security controls.'},
{title:'Workflow orchestration — concept',description:'Connect controlled steps, approval gates and audit information.'}];
export default async function Detail(){
 let updatedSummary:string|undefined;
 try{ const records=await getPublishedServices();updatedSummary=records.find(x=>x.slug==='agentic-ai-automation')?.summary; }catch{}
 return <><PageHero eyebrow={'INNOVATION · CONCEPT / R&D'} title={'Agentic AI & Intelligent Automation'} description={updatedSummary||'RTC is researching AI-assisted transaction workflows and privately hosted open-weight models. These are concepts and development objectives, not an available production automation platform.'}><span className="v4-hero-label">Proposed / R&D</span></PageHero>
 <section className="v4-section"><div className="container"><SectionTitle eyebrow="SERVICE AREAS" title="What this area covers." description="Illustrative capabilities for discovery and scoping; availability and project terms require confirmation."/><FeatureGrid items={featureItems}/></div></section>
 <section className="v4-section v4-tint"><div className="container v4-split"><div><div className="v4-kicker v4-kicker-light"><span/> PROPOSED DELIVERABLES</div><h2 className="v4-big-heading">A structured, transparent approach.</h2><p className="v4-muted-copy">We start by understanding current tasks, required outputs and the necessary level of human oversight.</p></div><div><Points items={["Private AI research", "Human-in-the-loop", "Transaction classification", "UBTAP product vision"]}/><p className="v4-small-note">UBTAP is a proposed platform. No claim is made that the system has been built, commercially launched or independently certified.</p></div></div></section>
 <CTA title="Discuss a project in this service area." description="Share your workflow, required output and timing to assess the appropriate next step."/></>
}
