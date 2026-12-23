export const rtc = {
  legalName: 'RTC Knowledge Services Private Limited',
  shortName: 'RTC Knowledge Services',
  tagline: 'Business Services. Technology. Intelligent Automation.',
  location: 'Noida, Uttar Pradesh, India',
  address: 'Third Floor, A-22, A Block, Sector 9, Noida, Uttar Pradesh 201301, India',
  phone: '+91 120 403 4554',
  website: 'https://rtcknowledge.com/',
};

export type Division = {
  id:string; name:string; short:string; description:string; href:string;
  phase:'Established business area'|'Expanding division'|'Proposed / R&D'; icon:string;
  features:string[];
};
export const divisions:Division[] = [
  {id:'admissions',name:'Admissions & Education Process Outsourcing',short:'Admissions Operations',
    description:'Admissions coordination and process support for education-focused workflows.',
    href:'/services/admissions',phase:'Established business area',icon:'01',
    features:['Application processing coordination','Documentation and record checks','Workflow tracking','Operational reporting']},
  {id:'accounting',name:'Accounting & Financial Process Outsourcing',short:'Accounting Operations',
    description:'Structured accounting support, financial data processing and reconciliations.',
    href:'/services/accounting',phase:'Established business area',icon:'02',
    features:['Bookkeeping support','AP / AR process support','Reconciliation workflows','Management reporting']},
  {id:'it',name:'IT & Technology Solutions',short:'IT Solutions',
    description:'An expanding focus on digital experiences, business applications and integration.',
    href:'/services/technology',phase:'Expanding division',icon:'03',
    features:['Corporate websites','Business web applications','Systems integration','Technical process consulting']},
  {id:'ai',name:'Agentic AI & Intelligent Automation',short:'AI Innovation',
    description:'An R&D roadmap for privately hosted models and human-supervised business workflows.',
    href:'/services/agentic-ai',phase:'Proposed / R&D',icon:'04',
    features:['Transaction classification concepts','AI-assisted exception review','Human approval workflows','UBTAP product vision']},
];
export const workSteps=[
  {num:'01',title:'Understand',desc:'Clarify the process, business goals, constraints and success criteria.'},
  {num:'02',title:'Design',desc:'Define responsibilities, review steps, data requirements and quality checkpoints.'},
  {num:'03',title:'Pilot',desc:'Validate a bounded scope and agree on delivery or implementation changes.'},
  {num:'04',title:'Improve',desc:'Review results and identify justified opportunities to refine the workflow.'},
];
