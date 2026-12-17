// Linha da tabela `reservations` (migrations/0001_initial.sql).
export interface Reservation {
	book_id: string;
	name: string;
	token_hash: string;
	created_at: string;
}
