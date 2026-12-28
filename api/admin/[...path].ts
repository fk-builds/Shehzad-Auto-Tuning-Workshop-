import app from '../../server.ts';

// Route admin API calls through a dedicated, more-specific Vercel function.
// This avoids relying on the root API catch-all to resolve nested /api/admin/* paths.
export default app;
