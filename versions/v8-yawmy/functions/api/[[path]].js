// Cloudflare Pages: كل /api/* بيعدّي على البوابة
import { handle } from '../../server/gateway.js';
export const onRequest = ({ request, env }) => handle(request, env);
