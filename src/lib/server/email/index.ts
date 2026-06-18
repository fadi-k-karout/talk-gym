import { templates } from './templates';
import { emailProvider } from './provider';

export async function sendVerificationEmail(
	user: { name: string; email: string; id: string },
	url: string
) {
	const idempotencyKey = `verify-email/${user.id}`;
	return emailProvider.send({
		to: user.email,
		subject: 'Verify your email',
		html: templates.verificationHtml({ name: user.name, url }),
		idempotencyKey
	});
}

export async function sendResetPasswordEmail(
	user: { name: string; email: string; id: string },
	url: string
) {
	const idempotencyKey = `reset-password/${user.id}`;
	return emailProvider.send({
		to: user.email,
		subject: 'Reset your password',
		html: templates.resetPasswordHtml({ name: user.name, url }),
		idempotencyKey
	});
}
