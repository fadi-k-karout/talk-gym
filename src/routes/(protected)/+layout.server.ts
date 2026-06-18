import { requireAuth } from '$lib/server/auth/auth-helpers';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = (event) => {
	const { user, session } = requireAuth(event);
	return { user, session };
};
