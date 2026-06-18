<script lang="ts">
	import { authClient } from '$lib/client/auth-client';
	import { page } from '$app/state';
	import { toast } from 'svelte-sonner';
	import * as Card from '$lib/components/ui/card';
	import { Input } from '$lib/components/ui/input';
	import { Button } from '$lib/components/ui/button';
	import * as Field from '$lib/components/ui/field';
	import Loader2 from '@lucide/svelte/icons/loader-2';
	import { Separator } from '$lib/components/ui/separator';
	import googleLogo from '$lib/assets/google-logo.png';
	import handleSocialSignIn from '../login/+page.svelte';

	let name = $state('');
	let email = $state('');
	let password = $state('');
	let isLoading = $state(false);

	const redirectTo = page.url.searchParams.get('redirectTo') || '/auth/profile';

	async function handleSignUp(e: SubmitEvent) {
		e.preventDefault();
		isLoading = true;
		const { error } = await authClient.signUp.email({
			email,
			password,
			name,
			callbackURL: redirectTo
		});

		if (error) {
			toast.error(error.message || 'Failed to create account');
		} else {
			toast.success('Account created successfully!');
		}
		isLoading = false;
	}

	async function handleSocialSignUp(provider: 'google') {
		const { error } = await authClient.signIn.social({
			provider,
			callbackURL: redirectTo
		});
		if (error) {
			toast.error(error.message || `Failed to sign up with ${provider}`);
		}
	}
</script>

<div class="w-full max-w-md">
	<Card.Root>
		<Card.Header class="text-center">
			<Card.Title class="text-2xl">Create an account</Card.Title>
			<Card.Description>Enter your details below to create your account</Card.Description>
		</Card.Header>
		<Card.Content>
			<form onsubmit={handleSignUp}>
				<div class="flex flex-col gap-4">
					<Field.FieldGroup>
						<Field.Field>
							<Field.Label for="name">Name</Field.Label>
							<Input
								id="name"
								name="name"
								type="text"
								placeholder="John Doe"
								bind:value={name}
								required
								disabled={isLoading}
							/>
						</Field.Field>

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
							<Field.Label for="password">Password</Field.Label>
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
						Create account
					</Button>
				</div>
			</form>
			<Separator class="my-6" />
			<Button
				variant="outline"
				class="w-full"
				onclick={() => handleSocialSignUp('google')}
				disabled={isLoading}
			>
				<img src={googleLogo} alt="Google logo" class="h-9 w-9" />
				Sign up with Google
			</Button>
			<div class="mt-6 text-center text-sm">
				<span class="text-muted-foreground">Already have an account?</span>
				<a
					href="/auth/login"
					class="ml-1 font-medium text-primary underline-offset-4 hover:underline">Sign in</a
				>
			</div>
		</Card.Content>
	</Card.Root>
</div>
