import { getEnv } from './config/env';
import { createApp } from './app';

async function bootstrap(): Promise<void> {
  const env = getEnv();
  const app = createApp();

  app.listen(env.PORT, () => {
    console.log(`[server] Listening on port ${env.PORT} (${env.NODE_ENV})`);
  });
}

bootstrap().catch((err: unknown) => {
  console.error('[server] Fatal startup error:', err instanceof Error ? err.message : err);
  process.exit(1);
});
