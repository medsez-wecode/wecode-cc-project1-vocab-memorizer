import express, { type Express, type Request, type Response } from 'express';

// The app: routes only. It does not start a server, so tests can import it.
export const app: Express = express();

app.get('/api/health', (req: Request, res: Response) => {
  res.json({ ok: true });
});
