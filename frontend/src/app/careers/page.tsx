import type {Metadata} from 'next';
import {getJobs} from '@/lib/api';
export const metadata:Metadata={title:'Careers'};
export default async function Careers(){const jobs=await getJobs();return <main className="containerx py-22 min-h-[60vh]"><p className="eyebrow">Careers</p><h1 className="text-5xl font-extrabold mt-4">Build what comes next.</h1><p className="text-slate-600 mt-5 max-w-2xl leading-8">Explore current opportunities at RTC Knowledge Services. Vacancies are added by the team through the admin panel.</p><div className="grid md:grid-cols-2 gap-4 mt-11">{jobs.length?jobs.map(job=><article className="service-card" key={job.id}><h2 className="text-xl font-bold">{job.title}</h2><p className="text-sm text-emerald-700 mt-2">{job.location} · {job.employment_type}</p><p className="text-sm text-slate-600 mt-5">{job.summary}</p></article>):<div className="bg-white border p-8 text-slate-600">No open positions are currently published.</div>}</div></main>}

