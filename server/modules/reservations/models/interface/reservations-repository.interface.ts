import type { Reservation } from '../entities/reservation';

export interface ReservationsRepositoryInterface {
	listAll(): Promise<Array<Pick<Reservation, 'book_id' | 'name'>>>;
}
