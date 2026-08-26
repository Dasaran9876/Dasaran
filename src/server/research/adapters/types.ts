import type { DetectedInput, QueryPlan, SourceResult } from '../../../shared/contracts';
export interface SourceAdapter { key:string; name:string; category:string; supportedInputTypes:string[]; authRequired:boolean; isConfigured():boolean; buildQueries(inputs:DetectedInput[]):QueryPlan[]; execute(plan:QueryPlan, signal:AbortSignal):Promise<SourceResult>; }
