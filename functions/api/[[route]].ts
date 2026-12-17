// Ponte entre o Cloudflare Pages Functions e o Hono: toda requisição em /api/* cai aqui.
// O Hono 5 não traz mais o adaptador `hono/cloudflare-pages`; esta é a versão manual dele.
import { app } from '../../server/app';
import type { AppBindings } from '../../server/app-env';

export const onRequest: PagesFunction<AppBindings> = (context) =>
	app.fetch(context.request, context.env, {
		waitUntil: (promise) => context.waitUntil(promise),
		passThroughOnException: () => context.passThroughOnException(),
		props: {},
	});
