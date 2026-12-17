import { useQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import { env } from '@/shared/constants/env-variables';

export const Route = createFileRoute('/_home/')({
	head: () => ({ meta: [{ title: `${env.VITE_APP_NAME} | Lista de presentes` }] }),
	component: HomePage,
});

// Fase 1: tela provisória só para provar que front, API e D1 estão ligados.
// Na fase 2 entram o header, a lista de livros e os cards.
function HomePage() {
	const { data, error, isPending } = useQuery({
		queryKey: ['health-reservations'],
		queryFn: async () => {
			const response = await fetch('/api/reservations');
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			return (await response.json()) as Array<unknown>;
		},
	});

	return (
		<div className="space-y-2">
			<h1 className="font-heading text-2xl font-semibold">{env.VITE_APP_NAME}</h1>
			<p className="text-muted-foreground">Esqueleto no ar.</p>
			<p className="text-sm">
				API: {isPending ? 'consultando…' : error ? `erro (${error.message})` : `ok, ${data.length} reserva(s)`}
			</p>
		</div>
	);
}
