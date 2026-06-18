import { env } from '$env/dynamic/private';
import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { db } from '$lib/server/db';
import { sendResetPasswordEmail, sendVerificationEmail } from '$lib/server/email';

export const auth = betterAuth({
	baseURL: env.ORIGIN,
	secret: env.BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, { provider: 'pg' }),
	emailAndPassword: {
		enabled: true,
		sendResetPassword: async ({ user, url }) => {
			await sendResetPasswordEmail(user, url);
		}
	},
	socialProviders: {
		google: {
			clientId: env.GOOGLE_CLIENT_ID,
			clientSecret: env.GOOGLE_CLIENT_SECRET
		}
	},
	emailVerification: {
		sendVerificationEmail: async ({ user, url }) => {
			await sendVerificationEmail(user, url);
		},
		sendOnSignUp: true,
		autoSignInAfterVerification: true
	},
	user: {
		deleteUser: { enabled: true },
		changeEmail: { enabled: true }
	},
	session: {
		expiresIn: 60 * 60 * 24 * 7, // 7 days
		updateAge: 60 * 60 * 24, // refresh every 1 day
		storeSessionInDatabase: true,
		cookieCache: {
			enabled: true,
			maxAge: 60 * 60 * 24 * 7 // 7 days
		}
	},
	rateLimit: {
		enabled: true,
		window: 60, // 1 minute
		max: 10 // max requests per window
	},
	advanced: {
		useSecureCookies: env.ORIGIN?.startsWith('https') ?? false,
		crossSubDomainCookies: { enabled: false },
		ipAddress: {
			ipAddressHeaders: ['x-forwarded-for', 'x-real-ip']
		}
	},
	trustedOrigins: [env.ORIGIN],
	plugins: [
		sveltekitCookies(getRequestEvent) // must be the last plugin in the array
	]
});
