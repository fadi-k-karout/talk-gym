import { Resend } from 'resend';
import type { EmailProvider, SendParams, SendResult } from '../types';

export function createResendProvider(apiKey: string, from: string): EmailProvider {
	const resend = new Resend(apiKey);

	return {
		async send({
			to,
			subject,
			html,
			idempotencyKey
		}: SendParams & { idempotencyKey?: string }): Promise<SendResult> {
			const { data, error } = await resend.emails.send({
				from,
				to,
				subject,
				html,
				...(idempotencyKey ? { idempotencyKey } : {})
			});

			if (error) {
				console.error('[email:resend] send failed:', error);
				throw new Error(error.message);
			}

			return data;
		}
	};
}
