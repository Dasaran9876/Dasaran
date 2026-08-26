import { describe, expect, it } from 'vitest';
import { detectInputs, generateVariants } from '../server/research/normalize';
import { runResearch } from '../server/research/pipeline/orchestrator';

describe('input detection',()=>{ it('detects email and VIN without treating them as fabricated identity',()=>{ expect(detectInputs('a@example.com')[0].type).toBe('email'); expect(detectInputs('1HGCM82633A004352')[0].type).toBe('vin'); }); it('generates Armenian transliteration candidates',()=>{ expect(generateVariants('Արամ')).toContain('aram'); }); });

describe('research safety',()=>{ it('returns connector status rather than fake findings for unconfigured web search',async()=>{ delete process.env.NEXUS_WEB_SEARCH_ENDPOINT; delete process.env.NEXUS_WEB_SEARCH_API_KEY; const report=await runResearch({mode:'auto',query:'johnsmith99'}); expect(report.evidence).toHaveLength(0); expect(report.sourceResults.some(r=>r.status==='connector_not_configured')).toBe(true); expect(report.summary).toContain('No real public findings'); }); });
