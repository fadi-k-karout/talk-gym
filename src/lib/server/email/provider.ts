import { env } from '$env/dynamic/private';
import type { EmailProvider } from './types';
import { createResendProvider } from './providers/resend';
import { createSmtpProvider } from './providers/smtp';

function getEmailProvider(): EmailProvider {
	const provider = env.EMAIL_PROVIDER ?? 'resend';

	switch (provider) {
		case 'smtp': {
			const validPorts = new Set([587, 465, 588]);
			const host = env.SMTP_HOST;
			const portStr = env.SMTP_PORT;
			const user = env.SMTP_USER;
			const pass = env.SMTP_PASS;
			const from = env.SMTP_FROM;
			if (!host) throw new Error('SMTP_HOST is not set in environment variables');
			if (!portStr) throw new Error('SMTP_PORT is not set in environment variables');
			if (!user) throw new Error('SMTP_USER is not set in environment variables');
			if (!pass) throw new Error('SMTP_PASS is not set in environment variables');
			if (!from) throw new Error('SMTP_FROM is not set in environment variables');

			const port = parseInt(portStr, 10);
			if (isNaN(port) || !validPorts.has(port)) throw new Error('SMTP_PORT must be a valid TLS port number (587, 465, or 588)');

			return createSmtpProvider({
				host,
				port,
				requireTLS: true, 
				user,
				pass,
				from
			});
		}

		case 'resend':
		default: {
			const apiKey = env.RESEND_API_KEY;
			const from = env.EMAIL_FROM;
			if (!apiKey) throw new Error('RESEND_API_KEY is not set in environment variables');
			if (!from) throw new Error('EMAIL_FROM is not set in environment variables');

			return createResendProvider(apiKey, from);
		}
	}
}

export const emailProvider = getEmailProvider();
