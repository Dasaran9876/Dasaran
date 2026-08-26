import { z } from 'zod';

export const inputTypeSchema = z.enum(['person','vehicle','username','email','phone','vin','license_plate','url','social_profile','domain','image','unknown']);
export type InputType = z.infer<typeof inputTypeSchema>;
export const confidenceLabels = ['VERIFIED','HIGH CONFIDENCE','MEDIUM CONFIDENCE','LOW CONFIDENCE','UNCONFIRMED','CONFLICTING EVIDENCE'] as const;
export type ConfidenceLabel = typeof confidenceLabels[number];

export const researchModeSchema = z.enum(['auto','person','vehicle','username','social_profile','image']);
export type ResearchMode = z.infer<typeof researchModeSchema>;

export const personInputSchema = z.object({firstName:z.string().optional(),lastName:z.string().optional(),fullName:z.string().optional(),nickname:z.string().optional(),username:z.string().optional(),email:z.string().email().optional().or(z.literal('')),phone:z.string().optional(),city:z.string().optional(),country:z.string().optional(),organization:z.string().optional(),website:z.string().optional(),socialProfileUrl:z.string().optional(),imageUrl:z.string().optional(),notes:z.string().optional(),freeText:z.string().optional()});
export const vehicleInputSchema = z.object({vin:z.string().optional(),licensePlate:z.string().optional(),manufacturer:z.string().optional(),model:z.string().optional(),year:z.string().optional(),engine:z.string().optional(),listingUrl:z.string().optional(),imageUrl:z.string().optional(),notes:z.string().optional()});
export const researchRequestSchema = z.object({mode:researchModeSchema, query:z.string().max(2000).optional(), person:personInputSchema.optional(), vehicle:vehicleInputSchema.optional(), caseId:z.string().optional()});
export type ResearchRequest = z.infer<typeof researchRequestSchema>;

export type DetectedInput = { type: InputType; value: string; normalized: string; confidence: ConfidenceLabel; reasons: string[] };
export type QueryPlan = { id: string; inputType: InputType; query: string; variants: string[]; intendedSources: string[]; rationale: string };
export type SourceStatus = 'ok'|'connector_not_configured'|'source_unavailable'|'rate_limited'|'error'|'skipped';
export type Evidence = { id:string; sourceKey:string; title:string; url?:string; sourceType:string; discoveredAt:string; claim:string; relevantEvidence:string; directlySupportsClaim:boolean; confidence:ConfidenceLabel };
export type SourceResult = { sourceKey:string; sourceName:string; status:SourceStatus; query?:string; evidence:Evidence[]; message?:string };
export type Entity = { id:string; type:'person'|'vehicle'|'username'|'social_account'|'website'|'organization'|'article'|'post'|'other'; displayName:string; identifiers:string[]; confidence:ConfidenceLabel; evidenceIds:string[]; conflicts:string[] };
export type Relationship = { id:string; from:string; to:string; type:string; confidence:ConfidenceLabel; explanation:string; evidenceIds:string[]; conflictingEvidence:string[] };
export type ResearchPhase = { name:string; status:'pending'|'active'|'complete'|'warning'|'error'; sourcesProcessed:number; findings:number; workerActivity:string };
export type ResearchReport = { id:string; searchTarget:string; mode:ResearchMode; inputClues:DetectedInput[]; durationMs:number; sourceResults:SourceResult[]; queryPlans:QueryPlan[]; entities:Entity[]; relationships:Relationship[]; evidence:Evidence[]; facts:string[]; inferences:string[]; unknowns:string[]; conflicts:string[]; summary:string };
export type ResearchJob = { id:string; status:'queued'|'running'|'completed'|'failed'; request:ResearchRequest; phases:ResearchPhase[]; report?:ResearchReport; createdAt:string; updatedAt:string; error?:string };
export type ToolDefinition = { name:string; description:string; category:string; icon:string; route:string; requiredInputs:string[]; executionEngine:string; resultRenderer:string };
