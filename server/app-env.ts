// Bindings do Cloudflare (wrangler.toml / painel do Pages). Os demais entram nas próximas fases.
export interface AppBindings {
	DB: D1Database;
}

export type AppEnv = {
	Bindings: AppBindings;
};
