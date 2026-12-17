import type { Reservation } from '../entities/reservation';
import type { ReservationsRepositoryInterface } from '../interface/reservations-repository.interface';

export class ReservationsRepository implements ReservationsRepositoryInterface {
	constructor(private readonly db: D1Database) {}

	async listAll() {
		const { results } = await this.db
			.prepare('SELECT book_id, name FROM reservations ORDER BY created_at')
			.all<Pick<Reservation, 'book_id' | 'name'>>();
		return results;
	}
}
