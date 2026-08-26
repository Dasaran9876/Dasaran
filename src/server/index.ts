import express from 'express'; import cors from 'cors'; import helmet from 'helmet'; import pino from 'pino'; import { nanoid } from 'nanoid';
import { researchRequestSchema } from '../shared/contracts'; import { toolLibrary } from '../shared/tools'; import { createJob, getJob, listJobs } from './repository';
const app=express(); const log=pino(); app.use(helmet()); app.use(cors()); app.use(express.json({limit:'1mb'})); app.use((req,res,next)=>{const id=nanoid(); res.setHeader('x-request-id',id); log.info({id,path:req.path},'request'); next();});
app.get('/api/health',(_,res)=>res.json({status:'ok',service:'nexus-intelligence',time:new Date().toISOString()}));
app.get('/api/tools',(_,res)=>res.json(toolLibrary)); app.get('/api/jobs',(_,res)=>res.json(listJobs())); app.get('/api/jobs/:id',(req,res)=>{const job=getJob(req.params.id); if(!job) return res.status(404).json({error:'job_not_found'}); res.json(job);});
app.post('/api/research',(req,res)=>{const parsed=researchRequestSchema.safeParse(req.body); if(!parsed.success) return res.status(400).json({error:'validation_error',issues:parsed.error.issues}); res.status(202).json(createJob(parsed.data));});
app.use((err:unknown,_req:express.Request,res:express.Response,_next:express.NextFunction)=>{log.error({err},'unhandled'); res.status(500).json({error:'internal_error'});});
const port=Number(process.env.PORT??4173); if(process.env.NODE_ENV!=='test') app.listen(port,()=>log.info({port},'api listening')); export default app;
