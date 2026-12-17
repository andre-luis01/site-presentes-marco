import { object, string } from 'zod/v4';

const rawClientEnv = {
	VITE_APP_NAME: import.meta.env.VITE_APP_NAME,
};

const clientEnvSchema = object({
	VITE_APP_NAME: string({ error: 'VITE_APP_NAME is required.' }),
});

export const env = clientEnvSchema.parse(rawClientEnv);

export const is_production = import.meta.env.PROD;
