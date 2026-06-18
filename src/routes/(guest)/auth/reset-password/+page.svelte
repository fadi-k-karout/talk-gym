<script lang="ts">
	import { authClient } from '$lib/client/auth-client';
	import { page } from '$app/state';
	import { toast } from 'svelte-sonner';
	import { goto } from '$app/navigation';
	import * as Card from '$lib/components/ui/card';
	import { Input } from '$lib/components/ui/input';
	import { Button } from '$lib/components/ui/button';
	import * as Field from '$lib/components/ui/field';
	import Loader2 from '@lucide/svelte/icons/loader-2';

	let newPassword = $state('');
	let isLoading = $state(false);

	async function handleResetPassword(e: SubmitEvent) {
		e.preventDefault();
		isLoading = true;

		const token = page.url.searchParams.get('token');
		if (!token) {
			toast.error('Invalid or missing token');
			isLoading = false;
			return;
		}

		const { error } = await authClient.resetPassword({
			newPassword,
			token
		});

		if (error) {
			toast.error(error.message || 'Failed to reset password');
		} else {
			toast.success('Password reset successfully!');
			goto('/auth/login');
		}
		isLoading = false;
	}
</script>

<div class="w-full max-w-md">
	<Card.Root>
		<Card.Header class="text-center">
			<Card.Title class="text-2xl">Reset password</Card.Title>
			<Card.Description>Enter your new password below</Card.Description>
		</Card.Header>
		<Card.Content>
			<form onsubmit={handleResetPassword}>
				<div class="flex flex-col gap-4">
					<Field.FieldGroup>
						<Field.Field>
							<Field.Label for="newPassword">New password</Field.Label>
							<Input
								id="newPassword"
								name="newPassword"
								type="password"
								placeholder="••••••••"
								bind:value={newPassword}
								required
								disabled={isLoading}
							/>
						</Field.Field>
					</Field.FieldGroup>

					<Button type="submit" class="w-full" disabled={isLoading}>
						{#if isLoading}
							<Loader2 class="mr-2 size-4 animate-spin" />
						{/if}
						Reset password
					</Button>
				</div>
			</form>

			<div class="mt-6 text-center text-sm">
				<a href="/auth/login" class="font-medium text-primary underline-offset-4 hover:underline">
					Back to login
				</a>
			</div>
		</Card.Content>
	</Card.Root>
</div>
