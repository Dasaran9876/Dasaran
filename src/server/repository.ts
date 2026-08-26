import { nanoid } from 'nanoid';
import type { ResearchJob, ResearchRequest } from '../shared/contracts';
import { initialPhases, runResearch } from './research/pipeline/orchestrator';
const jobs = new Map<string, ResearchJob>();
export function createJob(request:ResearchRequest){ const now=new Date().toISOString(); const job:ResearchJob={id:nanoid(),status:'queued',request,phases:initialPhases(),createdAt:now,updatedAt:now}; jobs.set(job.id,job); void start(job.id); return job; }
async function start(id:string){ const job=jobs.get(id); if(!job) return; job.status='running'; job.updatedAt=new Date().toISOString(); try{ job.report=await runResearch(job.request, phases=>{const j=jobs.get(id); if(j){j.phases=phases;j.updatedAt=new Date().toISOString();}}); job.status='completed'; }catch(e){ job.status='failed'; job.error=e instanceof Error?e.message:'Unknown research failure'; } finally { job.updatedAt=new Date().toISOString(); } }
export const getJob=(id:string)=>jobs.get(id);
export const listJobs=()=>[...jobs.values()].sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
