import nodemailer from 'nodemailer';
import type { EmailProvider, SendParams, SendResult } from '../types';

export type SmtpConfig = {
	host: string;
	port: number;
	requireTLS: boolean;
	user: string;
	pass: string;
	from: string;
};

export function createSmtpProvider(config: SmtpConfig): EmailProvider {
	const transporter = nodemailer.createTransport({
		host: config.host,
		port: config.port,
		requireTLS: config.requireTLS,
		auth: {
			user: config.user,
			pass: config.pass
		}
	});

	return {
		async send({
			to,
			subject,
			html
		}: SendParams & { idempotencyKey?: string }): Promise<SendResult> {
			try {
				const info = await transporter.sendMail({
					from: config.from,
					to,
					subject,
					html
				});

				return { id: info.messageId };
			} catch (error) {
				console.error('[email:smtp] send failed:', error);
				throw error;
			}
		}
	};
}
