<script lang="ts">
	import { authClient } from '$lib/client/auth-client';
	import { toast } from 'svelte-sonner';
	import * as Card from '$lib/components/ui/card';
	import { Input } from '$lib/components/ui/input';
	import { Button } from '$lib/components/ui/button';
	import * as Field from '$lib/components/ui/field';
	import Loader2 from '@lucide/svelte/icons/loader-2';

	let email = $state('');
	let isLoading = $state(false);
	let isSent = $state(false);

	async function handleForgotPassword(e: SubmitEvent) {
		e.preventDefault();
		isLoading = true;
		const { error } = await authClient.requestPasswordReset({
			email,
			redirectTo: '/auth/reset-password'
		});

		if (error) {
			toast.error(error.message || 'Failed to send reset link');
		} else {
			isSent = true;
			toast.success('Reset link sent to your email!');
		}
		isLoading = false;
	}
</script>

<div class="w-full max-w-md">
	{#if isSent}
		<Card.Root>
			<Card.Header class="text-center">
				<Card.Title class="text-2xl">Check your email</Card.Title>
				<Card.Description>
					If that email is registered, you will receive a password reset link.
				</Card.Description>
			</Card.Header>
			<Card.Content class="flex flex-col gap-4">
				<Button variant="outline" class="w-full" onclick={() => (isSent = false)}>
					Try another email
				</Button>
				<div class="text-center text-sm">
					<a href="/auth/login" class="font-medium text-primary underline-offset-4 hover:underline">
						Back to login
					</a>
				</div>
			</Card.Content>
		</Card.Root>
	{:else}
		<Card.Root>
			<Card.Header class="text-center">
				<Card.Title class="text-2xl">Forgot password</Card.Title>
				<Card.Description>
					Enter your email address and we'll send you a link to reset your password.
				</Card.Description>
			</Card.Header>
			<Card.Content>
				<form onsubmit={handleForgotPassword}>
					<div class="flex flex-col gap-4">
						<Field.FieldGroup>
							<Field.Field>
								<Field.Label for="email">Email</Field.Label>
								<Input
									id="email"
									name="email"
									type="email"
									placeholder="name@example.com"
									bind:value={email}
									required
									disabled={isLoading}
								/>
							</Field.Field>
						</Field.FieldGroup>

						<Button type="submit" class="w-full" disabled={isLoading}>
							{#if isLoading}
								<Loader2 class="mr-2 size-4 animate-spin" />
							{/if}
							Send reset link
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
	{/if}
</div>
