function escapeHtml(str: string) {
	return str
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#039;');
}

function verificationHtml({ name, url }: { name: string; url: string }) {
	const escapedName = escapeHtml(name);
	return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="font-family: sans-serif; background: #f5f5f5; padding: 40px 20px;">
	<table align="center" style="max-width: 480px; width: 100%; background: white; border-radius: 12px; padding: 40px;">
		<tr><td style="text-align: center; padding-bottom: 24px;">
			<h1 style="font-size: 24px; margin: 0; color: #111;">Verify your email</h1>
		</td></tr>
		<tr><td style="color: #555; font-size: 15px; line-height: 1.6; padding-bottom: 24px;">
			Hi ${escapedName},<br /><br />
			Thanks for signing up! Click the button below to verify your email address.
		</td></tr>
		<tr><td style="text-align: center; padding-bottom: 24px;">
			<a href="${url}" style="display: inline-block; background: #111; color: white; font-size: 15px; font-weight: 600; padding: 12px 32px; border-radius: 8px; text-decoration: none;">Verify email</a>
		</td></tr>
		<tr><td style="color: #888; font-size: 13px; text-align: center;">
			If you didn't sign up, ignore this email.<br />
			Link expires in 1 hour.
		</td></tr>
	</table>
</body>
</html>`;
}

function resetPasswordHtml({ name, url }: { name: string; url: string }) {
	const escapedName = escapeHtml(name);
	return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="font-family: sans-serif; background: #f5f5f5; padding: 40px 20px;">
	<table align="center" style="max-width: 480px; width: 100%; background: white; border-radius: 12px; padding: 40px;">
		<tr><td style="text-align: center; padding-bottom: 24px;">
			<h1 style="font-size: 24px; margin: 0; color: #111;">Reset your password</h1>
		</td></tr>
		<tr><td style="color: #555; font-size: 15px; line-height: 1.6; padding-bottom: 24px;">
			Hi ${escapedName},<br /><br />
			Someone requested a password reset. Click the button below to set a new password.
		</td></tr>
		<tr><td style="text-align: center; padding-bottom: 24px;">
			<a href="${url}" style="display: inline-block; background: #111; color: white; font-size: 15px; font-weight: 600; padding: 12px 32px; border-radius: 8px; text-decoration: none;">Reset password</a>
		</td></tr>
		<tr><td style="color: #888; font-size: 13px; text-align: center;">
			If you didn't request this, ignore this email.<br />
			Link expires in 1 hour.
		</td></tr>
	</table>
</body>
</html>`;
}

export const templates = {
	verificationHtml,
	resetPasswordHtml
};
