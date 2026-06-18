import { redirect } from '@sveltejs/kit';
import type { RequestEvent } from '@sveltejs/kit';

export function requireAuth(event: RequestEvent) {
	if (!event.locals.user) {
		const redirectTo = event.url.pathname + event.url.search;
		throw redirect(302, `/auth/login?redirectTo=${encodeURIComponent(redirectTo)}`);
	}
	return { user: event.locals.user, session: event.locals.session! };
}

export function requireNoAuth(event: RequestEvent) {
	if (event.locals.user) {
		throw redirect(302, '/');
	}
}

export function getSession(event: RequestEvent) {
	return {
		user: event.locals.user ?? null,
		session: event.locals.session ?? null
	};
}

export const redirectTo = '/auth/profile';