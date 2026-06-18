import { requireNoAuth } from '$lib/server/auth/auth-helpers';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = (event) => {
	requireNoAuth(event);
	return {};
};
