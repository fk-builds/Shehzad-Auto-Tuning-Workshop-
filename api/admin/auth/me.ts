import app from '../../../server.ts';

// Pin the Admin bootstrap/auth probe to a concrete Vercel function route.
// The Express handler still owns the response and passwordless-demo behavior.
export default app;
