import type { DetectedInput, InputType } from '../../shared/contracts';

const socialHosts = ['instagram.com','facebook.com','t.me','telegram.me','tiktok.com','x.com','twitter.com','threads.net','linkedin.com','reddit.com','youtube.com','github.com','twitch.tv','pinterest.com','bsky.app','mastodon.social','vk.com','tumblr.com','quora.com','steamcommunity.com'];
export function normalizeValue(type: InputType, value: string): string { const v=value.trim(); if(type==='email'||type==='username') return v.toLowerCase(); if(type==='phone') return v.replace(/[\s().-]/g,''); if(type==='vin') return v.toUpperCase().replace(/[^A-Z0-9]/g,''); if(type==='url'||type==='social_profile'||type==='domain') return normalizeUrl(v); return v.replace(/\s+/g,' '); }
export function normalizeUrl(value:string): string { try { const withProtocol=/^https?:\/\//i.test(value)?value:`https://${value}`; const url=new URL(withProtocol); url.hash=''; return url.toString().replace(/\/$/,''); } catch { return value.toLowerCase(); } }
export function detectInputs(raw:string): DetectedInput[] { const value=raw.trim(); const out: DetectedInput[]=[]; const add=(type:InputType,reasons:string[])=>out.push({type,value,normalized:normalizeValue(type,value),confidence:type==='unknown'?'UNCONFIRMED':'HIGH CONFIDENCE',reasons});
 if(!value) return []; if(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) add('email',['Contains a valid email shape.']);
 if(/^\+?[0-9][0-9\s().-]{6,}$/.test(value)) add('phone',['Matches international phone-like digits.']);
 if(/^[A-HJ-NPR-Z0-9]{17}$/i.test(value)) add('vin',['Matches 17-character VIN format excluding I/O/Q.']);
 if(/^https?:\/\//i.test(value)||/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(value)){ const norm=normalizeUrl(value); const host=safeHost(norm); add(socialHosts.some(h=>host.endsWith(h))?'social_profile':'url',[`Parsed public URL host: ${host || 'unknown'}.`]); }
 if(/^[A-Za-z0-9_.-]{3,32}$/.test(value) && !out.some(i=>['email','vin','url','social_profile'].includes(i.type))) add('username',['Compact identifier suitable for username discovery.']);
 if(value.includes(' ') && !out.length) add('person',['Contains multiple name-like tokens.']);
 if(!out.length) add('unknown',['No strong detector matched; route through broad query planning.']); return out; }
function safeHost(url:string){ try{return new URL(url).hostname.replace(/^www\./,'');}catch{return ''}}

const armenianMap: Record<string,string> = {ա:'a',բ:'b',գ:'g',դ:'d',ե:'e',զ:'z',է:'e',ը:'y',թ:'t',ժ:'zh',ի:'i',լ:'l',խ:'kh',ծ:'ts',կ:'k',հ:'h',ձ:'dz',ղ:'gh',ճ:'ch',մ:'m',յ:'y',ն:'n',շ:'sh',ո:'o',չ:'ch',պ:'p',ջ:'j',ռ:'r',ս:'s',վ:'v',տ:'t',ր:'r',ց:'ts',ւ:'v',փ:'p',ք:'q',օ:'o',ֆ:'f'};
const cyrillicMap: Record<string,string> = {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shch',ы:'y',э:'e',ю:'yu',я:'ya'};
export function generateVariants(value:string): string[] { const base=value.trim(); const lower=base.toLowerCase(); const translit=[...lower].map(ch=>armenianMap[ch]??cyrillicMap[ch]??ch).join(''); const variants=new Set([base, lower, translit, `"${base}"`]); if(base.includes(' ')) variants.add(base.replace(/\s+/g,'-')); return [...variants].filter(Boolean); }
