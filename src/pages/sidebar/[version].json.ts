import { sidebarJSON, version } from '../../lib/sidebar';

export const getStaticPaths = () => [{ params: { version } }];
export const GET = () => new Response(sidebarJSON, { headers: { 'Content-Type': 'application/json' } });
