import { createFileRoute, Outlet } from '@tanstack/react-router';

export const Route = createFileRoute('/_home')({
	component: HomeLayout,
});

function HomeLayout() {
	return (
		<main className="mx-auto w-full max-w-2xl p-4">
			<Outlet />
		</main>
	);
}
