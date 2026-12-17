import { Hono } from 'hono';
import type { ReservationsModuleEnv } from '../../reservations.module';

export const listAllReservationsPublicRoute = new Hono<ReservationsModuleEnv>().get('/', async (c) => {
	const reservations = await c.var.useCases.listAllReservations.execute();
	c.header('Cache-Control', 'no-store'); // a lista muda a cada reserva
	return c.json(reservations);
});
