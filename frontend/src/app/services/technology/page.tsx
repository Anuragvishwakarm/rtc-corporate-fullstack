import type {Metadata} from 'next';
import {PageHero,SectionTitle,FeatureGrid,Points,CTA} from '../../../components/rtc-v4';
import {getPublishedServices} from '../../../lib/api';
export const metadata:Metadata={title:'IT & Technology Solutions'};
export const dynamic='force-dynamic';
const featureItems=[{title:'Corporate websites',description:'Responsive company websites designed around clear business communication.'},
{title:'Business applications',description:'Web-based internal tools and structured data interfaces.'},
{title:'API integration',description:'Connect approved systems through secure, well-defined interfaces.'},
{title:'Technology consulting',description:'Assess practical software needs, implementation options and workflows.'}];
export default async function Detail(){
 let updatedSummary:string|undefined;
 try{ const records=await getPublishedServices();updatedSummary=records.find(x=>x.slug==='rtc-it-solutions')?.summary; }catch{}
 return <><PageHero eyebrow={'EXPANDING DIVISION · TECHNOLOGY'} title={'IT & Technology Solutions'} description={updatedSummary||'RTC is expanding its IT and software focus. The solutions shown here describe the intended direction; project delivery commitments will depend on available expertise, scope and agreement.'}><span className="v4-hero-label">Expanding division</span></PageHero>
 <section className="v4-section"><div className="container"><SectionTitle eyebrow="SERVICE AREAS" title="What this area covers." description="Illustrative capabilities for discovery and scoping; availability and project terms require confirmation."/><FeatureGrid items={featureItems}/></div></section>
 <section className="v4-section v4-tint"><div className="container v4-split"><div><div className="v4-kicker v4-kicker-light"><span/> PROPOSED DELIVERABLES</div><h2 className="v4-big-heading">A structured, transparent approach.</h2><p className="v4-muted-copy">We start by understanding current tasks, required outputs and the necessary level of human oversight.</p></div><div><Points items={["Web development", "Business applications", "API integration", "Workflow tools"]}/><p className="v4-small-note">IT services are part of RTC’s growing business direction. No claim of deployed client products or certifications is implied.</p></div></div></section>
 <CTA title="Discuss a project in this service area." description="Share your workflow, required output and timing to assess the appropriate next step."/></>
}
