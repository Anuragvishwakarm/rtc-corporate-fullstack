export type Capability = 'Planned offering' | 'Concept / R&D' | 'Verified active';
export type Service = {
  slug: string; eyebrow: string; title: string; summary: string; intro: string;
  status: Capability; number: string; points: string[]; workflow: string[];
};
export const services: Service[] = [
  {slug:'kpo',eyebrow:'Knowledge services',title:'Knowledge Process Outsourcing',summary:'Research, structured analysis and decision-ready business information.',intro:'Explore a focused portfolio of research, data quality, documentation and reporting workflows designed around business context and human review.',status:'Planned offering',number:'01',points:['Business & market research','Data cleaning and validation','Reporting and documentation','Research operations support'],workflow:['Define scope','Collect inputs','Research & structure','Quality review','Deliver outputs']},
  {slug:'transaction-processing',eyebrow:'Business operations',title:'Transaction Processing',summary:'More structured workflows for high-volume business transactions.',intro:'Proposed operational support covering capture, validation, exception handling and reporting—with transparent checkpoints and accountable review.',status:'Planned offering',number:'02',points:['Invoice & document processing','Accounts payable support','Transaction categorization','Reconciliation support'],workflow:['Receive data','Classify and validate','Resolve exceptions','Approve results','Export & report']},
  {slug:'agentic-ai',eyebrow:'Technology roadmap',title:'Agentic AI & Automation',summary:'Human-supervised intelligent workflows, designed with control in mind.',intro:'RTC is exploring private-model workflows and agentic orchestration for selected transaction processes. These are concepts under evaluation, not live platform claims.',status:'Concept / R&D',number:'03',points:['AI-assisted classification concepts','Human-in-the-loop review','Private model hosting research','Workflow orchestration and auditability'],workflow:['Evaluate use case','Prepare approved data','Prototype model','Human validation','Pilot & assess']},
];
export const industries = [
  {name:'Financial & Professional Services',detail:'Structured research, reporting and controlled document workflows.',abbr:'FS'},
  {name:'E-commerce & Retail',detail:'Transaction review, order-related data workflows and reconciliation support.',abbr:'EC'},
  {name:'Technology & SaaS',detail:'Operational data quality, customer-facing documentation and workflow design.',abbr:'TS'},
  {name:'Business Services',detail:'Back-office process improvement and knowledge-intensive support activities.',abbr:'BS'},
];
export const engagement = [
  {number:'01',title:'Discover',description:'Understand business context, process volume, data restrictions and success criteria.'},
  {number:'02',title:'Design',description:'Define proposed scope, quality controls, roles and measurable deliverables.'},
  {number:'03',title:'Pilot',description:'Test a small, agreed workflow before expanding responsibilities.'},
  {number:'04',title:'Improve',description:'Use feedback and monitored results to refine future delivery.'},
];
