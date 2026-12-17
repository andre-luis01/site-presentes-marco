import { QueryClientProvider } from '@tanstack/react-query';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import { getQueryClient } from '@/lib/providers/tanstack-query';
import { routeTree } from './routeTree.gen';

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
	interface Register {
		router: typeof router;
	}
}

export function App() {
	return (
		<QueryClientProvider client={getQueryClient()}>
			<RouterProvider router={router} />
		</QueryClientProvider>
	);
}
