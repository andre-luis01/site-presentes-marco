import type { PublicReservation } from '@common/interfaces/public-reservation';
import type { ReservationsRepositoryInterface } from '../../models/interface/reservations-repository.interface';

export class ListAllReservationsUseCase {
	constructor(private readonly reservationsRepository: ReservationsRepositoryInterface) {}

	async execute(): Promise<Array<PublicReservation>> {
		const reservations = await this.reservationsRepository.listAll();
		return reservations.map(({ book_id, name }) => ({ bookId: book_id, name }));
	}
}
