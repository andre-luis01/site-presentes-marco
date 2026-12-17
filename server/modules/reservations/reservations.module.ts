import { Hono } from 'hono';
import type { AppEnv } from '../../app-env';
import { ReservationsRepository } from './models/repository/reservations.repository';
import { ListAllReservationsUseCase } from './use-cases/list-all-reservations/list-all-reservations.use-case';
import { listAllReservationsPublicRoute } from './use-cases/list-all-reservations/list-all-reservations-public.route';

export type ReservationsModuleEnv = AppEnv & {
	Variables: {
		useCases: {
			listAllReservations: ListAllReservationsUseCase;
		};
	};
};

// Equivalente ao @Module do Nest: instancia o repository com o binding do D1 e os use-cases,
// e registra as rotas do módulo.
export function reservationsModule() {
	return new Hono<ReservationsModuleEnv>()
		.use('*', async (c, next) => {
			const reservationsRepository = new ReservationsRepository(c.env.DB);
			c.set('useCases', {
				listAllReservations: new ListAllReservationsUseCase(reservationsRepository),
			});
			await next();
		})
		.route('/', listAllReservationsPublicRoute);
}
