// O que a API devolve publicamente sobre uma reserva. Nunca inclui o hash do código de cancelamento.
export interface PublicReservation {
	bookId: string;
	name: string;
}
