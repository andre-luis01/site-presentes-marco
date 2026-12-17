import { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';
import type { AppEnv } from './app-env';
import { reservationsModule } from './modules/reservations/reservations.module';

export const app = new Hono<AppEnv>().basePath('/api').route('/reservations', reservationsModule());

app.notFound((c) => c.json({ message: 'Rota não encontrada.' }, 404));

// Todo erro vira { message } em português; o front mostra essa mensagem num toast.
app.onError((error, c) => {
	if (error instanceof HTTPException) return c.json({ message: error.message }, error.status);
	console.error(error);
	return c.json({ message: 'Algo deu errado. Tente de novo.' }, 500);
});
