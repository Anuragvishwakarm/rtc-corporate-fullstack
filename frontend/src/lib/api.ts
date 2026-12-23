export type Service = { slug:string; title:string; summary:string; category:'kpo'|'transaction'|'ai' };
export type Job = {id:number;title:string;location:string;employment_type:string;summary:string};
export type Article = {slug:string;title:string;excerpt:string;body:string;published_at:string};
const internalUrl = process.env.API_INTERNAL_URL || 'http://localhost:8000';
export async function getServices():Promise<Service[]>{
  try {const response=await fetch(`${internalUrl}/api/services/`,{next:{revalidate:60}});if(!response.ok)throw Error('API error');return await response.json();}
  catch{return [
    {slug:'kpo',title:'Knowledge Process Outsourcing',summary:'Business research, structured analysis, documentation and reporting support.',category:'kpo'},
    {slug:'transaction',title:'Transaction Processing',summary:'Data capture, invoice processing, reconciliation and exception review.',category:'transaction'},
    {slug:'ai',title:'Agentic AI & Automation',summary:'Proposed AI-assisted classification and human-supervised workflow automation.',category:'ai'},
  ];}
}
export async function getJobs():Promise<Job[]>{
  try {const response=await fetch(`${internalUrl}/api/jobs/`,{next:{revalidate:60}});if(!response.ok)throw Error('API error');return await response.json();}
  catch{return [];}
}
export async function getArticles():Promise<Article[]>{
  try{const response=await fetch(`${internalUrl}/api/articles/`,{next:{revalidate:60}});if(!response.ok)throw Error('API error');return await response.json();}
  catch{return [];}
}
export async function getArticle(slug:string):Promise<Article|null>{
  try{const response=await fetch(`${internalUrl}/api/articles/${encodeURIComponent(slug)}/`,{next:{revalidate:60}});if(!response.ok)return null;return await response.json();}
  catch{return null;}
}



export type ContentService = {
  slug: string;
  title: string;
  summary: string;
  detail: string;
  category: 'kpo' | 'transaction' | 'ai' | 'admissions' | 'accounting' | 'it';
  capability_status: 'active' | 'planned' | 'concept';
};
export type ContentIndustry = {slug: string; name: string; detail: string};

// The backend uses published=True to control public visibility.
// A successful empty response means no records are published: do not show drafts.
export async function getPublishedServices(): Promise<ContentService[]> {
  try {
    const response = await fetch(`${internalUrl}/api/services/`, {next: {revalidate: 30}});
    if (!response.ok) throw new Error('services API unavailable');
    return await response.json() as ContentService[];
  } catch (error) {
    console.error('RTC services request failed', error);
    return [];
  }
}
export async function getPublishedIndustries(): Promise<ContentIndustry[]> {
  try {
    const response = await fetch(`${internalUrl}/api/industries/`, {next: {revalidate: 30}});
    if (!response.ok) throw new Error('industries API unavailable');
    return await response.json() as ContentIndustry[];
  } catch (error) {
    console.error('RTC industries request failed', error);
    return [];
  }
}
