<script lang="ts">
	import { authClient } from '$lib/client/auth-client';
	import { page } from '$app/state';
	import { toast } from 'svelte-sonner';
	import * as Card from '$lib/components/ui/card';
	import { Input } from '$lib/components/ui/input';
	import { Button } from '$lib/components/ui/button';
	import { Separator } from '$lib/components/ui/separator';
	import * as Field from '$lib/components/ui/field';
	import Loader2 from '@lucide/svelte/icons/loader-2';
	import googleLogo from '$lib/assets/google-logo.png';

	let email = $state('');
	let password = $state('');
	let isLoading = $state(false);

	const redirectTo = page.url.searchParams.get('redirectTo') || '/auth/profile';

	async function handleSignIn(e: SubmitEvent) {
		e.preventDefault();
		isLoading = true;
		const { error } = await authClient.signIn.email({
			email,
			password,
			callbackURL: redirectTo
		});

		if (error) {
			toast.error(error.message || 'Failed to sign in');
		}
		isLoading = false;
	}

	async function handleSocialSignIn(provider: 'google') {
		const { error } = await authClient.signIn.social({
			provider,
			callbackURL: redirectTo
		});
		if (error) {
			toast.error(error.message || `Failed to sign in with ${provider}`);
		}
	}
</script>

<div class="w-full max-w-md">
	<Card.Root class="w-full">
		<Card.Header class="text-center">
			<Card.Title class="text-2xl">Sign in</Card.Title>
			<Card.Description>Welcome back! Sign in to your account</Card.Description>
		</Card.Header>
		<Card.Content>
			<form onsubmit={handleSignIn}>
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

						<Field.Field>
							<div class="flex items-center justify-between">
								<Field.Label for="password">Password</Field.Label>
								<a
									href="/auth/forgot-password"
									class="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
								>
									Forgot password?
								</a>
							</div>
							<Input
								id="password"
								name="password"
								type="password"
								bind:value={password}
								required
								disabled={isLoading}
							/>
						</Field.Field>
					</Field.FieldGroup>

					<Button type="submit" class="w-full" disabled={isLoading}>
						{#if isLoading}
							<Loader2 class="mr-2 size-4 animate-spin" />
						{/if}
						Sign in
					</Button>
				</div>
			</form>

			<Separator class="my-6" />

			<Button
				variant="outline"
				class="w-full"
				onclick={() => handleSocialSignIn('google')}
				disabled={isLoading}
			>
				<img src={googleLogo} alt="Google logo" class="h-9 w-9" />
				Sign in with Google
			</Button>

			<div class="mt-6 text-center text-sm">
				<span class="text-muted-foreground">Don't have an account?</span>
				<a
					href="/auth/signup"
					class="ml-1 font-medium text-primary underline-offset-4 hover:underline">Sign up</a
				>
			</div>
		</Card.Content>
	</Card.Root>
</div>
