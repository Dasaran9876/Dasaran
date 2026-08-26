import type { ToolDefinition } from './contracts';
export const toolLibrary: ToolDefinition[] = [
{name:'Universal Deep Search',description:'Auto-detect public clues and orchestrate evidence-backed research.',category:'Web research',icon:'Radar',route:'/search',requiredInputs:['query or structured clues'],executionEngine:'research-orchestrator',resultRenderer:'unified-report'},
{name:'Person Search',description:'Multi-clue person research with conservative entity resolution.',category:'Social research',icon:'UserSearch',route:'/person',requiredInputs:['one or more person clues'],executionEngine:'person-pipeline',resultRenderer:'person-report'},
{name:'Vehicle Search',description:'VIN, plate, listing, and technical-clue research through lawful public sources.',category:'Vehicle research',icon:'Car',route:'/vehicle',requiredInputs:['one or more vehicle clues'],executionEngine:'vehicle-pipeline',resultRenderer:'vehicle-report'},
{name:'Username Scanner',description:'Cross-platform username discovery with confirmed versus possible matches.',category:'Username intelligence',icon:'AtSign',route:'/username',requiredInputs:['username'],executionEngine:'username-pipeline',resultRenderer:'username-grid'},
{name:'Social Profile Intelligence',description:'Extract public profile clues and expand them into evidence-tracked searches.',category:'Social research',icon:'Network',route:'/social-profile',requiredInputs:['public profile URL'],executionEngine:'social-profile-pipeline',resultRenderer:'profile-report'},
{name:'Image Intelligence',description:'Trace public image appearances without identity fabrication.',category:'Image research',icon:'Image',route:'/image',requiredInputs:['image URL or upload'],executionEngine:'image-pipeline',resultRenderer:'image-report'}
];
