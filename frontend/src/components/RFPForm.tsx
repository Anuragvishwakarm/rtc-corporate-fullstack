'use client';
import {FormEvent, useState} from 'react';
import styles from './RFPForm.module.css';

type Fields = {name:string;email:string;company:string;country:string;service:string;project_title:string;message:string;estimated_volume:string;preferred_timeline:string;budget_range:string;website:string};
const empty:Fields = {name:'',email:'',company:'',country:'',service:'general',project_title:'',message:'',estimated_volume:'',preferred_timeline:'',budget_range:'',website:''};
const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export default function RFPForm(){
  const [data,setData]=useState<Fields>(empty);const [sending,setSending]=useState(false);
  const [error,setError]=useState('');const [success,setSuccess]=useState(false);
  function change(key:keyof Fields,value:string){setData(v=>({...v,[key]:value}));}
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setSending(true);setError('');setSuccess(false);
    try{
      const response=await fetch(`${API}/api/rfp/`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
      if(!response.ok){throw new Error(response.status===429?'Too many requests. Try again later.':'Could not submit. Please check your details and try again.');}
      setData(empty);setSuccess(true);
    }catch(e){setError(e instanceof Error?e.message:'Network error. Please try again.');}
    finally{setSending(false);}
  }
  return <form className={styles.form} onSubmit={submit}>
    <h2>Request a proposal</h2><p className={styles.help}>Fields marked * are required.</p>
    <div className={styles.two}>
      <label>Full name *<input required maxLength={100} value={data.name} onChange={e=>change('name',e.target.value)}/></label>
      <label>Business email *<input type="email" required maxLength={254} value={data.email} onChange={e=>change('email',e.target.value)}/></label>
      <label>Company<input maxLength={150} value={data.company} onChange={e=>change('company',e.target.value)}/></label>
      <label>Country<input maxLength={100} value={data.country} onChange={e=>change('country',e.target.value)}/></label>
    </div>
    <label>Service area *<select required value={data.service} onChange={e=>change('service',e.target.value)}><option value="general">General inquiry</option><option value="admissions">Admissions outsourcing</option><option value="accounting">Accounting outsourcing</option><option value="it">IT & technology solutions</option><option value="kpo">Knowledge Process Outsourcing</option><option value="transaction">Transaction Processing</option><option value="ai">Agentic AI — proposed capability</option></select></label>
    <label>Project title *<input required maxLength={180} value={data.project_title} onChange={e=>change('project_title',e.target.value)}/></label>
    <label>Project requirements *<textarea required minLength={10} maxLength={3000} rows={5} value={data.message} onChange={e=>change('message',e.target.value)} placeholder="Describe your goals, scope and challenges without sharing sensitive data"/></label>
    <div className={styles.two}>
      <label>Estimated volume (optional)<input maxLength={120} value={data.estimated_volume} onChange={e=>change('estimated_volume',e.target.value)} placeholder="e.g. 1,000 records/month"/></label>
      <label>Preferred timeline (optional)<input maxLength={120} value={data.preferred_timeline} onChange={e=>change('preferred_timeline',e.target.value)} placeholder="e.g. Next quarter"/></label>
    </div>
    <label>Indicative budget (optional)<input maxLength={80} value={data.budget_range} onChange={e=>change('budget_range',e.target.value)} placeholder="Budget range, if known"/></label>
    <div className={styles.honey} aria-hidden="true"><label>Leave blank<input tabIndex={-1} autoComplete="off" value={data.website} onChange={e=>change('website',e.target.value)}/></label></div>
    <p className={styles.help}>Submitting this form allows RTC to review and respond to this business inquiry. Please do not include confidential data.</p>
    <button type="submit" disabled={sending}>{sending?'Submitting…':'Submit proposal request →'}</button>
    {success&&<p className={styles.ok} role="status">Thank you. Your proposal request has been received.</p>}
    {error&&<p className={styles.error} role="alert">{error}</p>}
  </form>;
}
