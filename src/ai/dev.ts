import { config } from 'dotenv';
config();

import '@/ai/flows/personalize-task-suggestions.ts';
import '@/ai/flows/suggest-ticket-prices.ts';
import '@/ai/flows/generate-descriptions.ts';