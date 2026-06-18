<script lang="ts">
	import * as Card from '$lib/components/ui/card';
	import * as Avatar from '$lib/components/ui/avatar';
	import { Button } from '$lib/components/ui/button';
	import { Separator } from '$lib/components/ui/separator';
	import { authClient } from '$lib/client/auth-client';
	import { goto } from '$app/navigation';
	import { toast } from 'svelte-sonner';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let initials = $derived(
		data.user?.name
			? data.user.name
					.split(' ')
					.filter((n) => n.length > 0)
					.map((n) => n[0])
					.join('')
					.toUpperCase()
					.slice(0, 2)
			: '??'
	);

	async function handleSignOut() {
		const { error } = await authClient.signOut();
		if (error) {
			toast.error(error.message || 'Failed to sign out');
		} else {
			goto('/auth/login');
		}
	}
</script>

<div class="mx-auto flex max-w-lg flex-col gap-6 py-10">
	<div class="flex items-center gap-4">
		<Avatar.Root class="size-16">
			<Avatar.Image src={data.user?.image} alt={data.user?.name} />
			<Avatar.Fallback class="text-lg">{initials}</Avatar.Fallback>
		</Avatar.Root>
		<div class="flex flex-col">
			<h1 class="text-xl font-semibold">{data.user?.name}</h1>
			<p class="text-muted-foreground text-sm">{data.user?.email}</p>
		</div>
	</div>

	<Card.Root>
		<Card.Header>
			<Card.Title>User Information</Card.Title>
			<Card.Description>Your account details</Card.Description>
		</Card.Header>
		<Card.Content>
			<dl class="flex flex-col gap-4">
				<div class="flex flex-col gap-0.5">
					<dt class="text-muted-foreground text-xs font-medium">ID</dt>
					<dd class="font-mono text-xs">{data.user?.id}</dd>
				</div>
				<Separator />
				<div class="flex flex-col gap-0.5">
					<dt class="text-muted-foreground text-xs font-medium">Name</dt>
					<dd class="text-sm">{data.user?.name}</dd>
				</div>
				<Separator />
				<div class="flex flex-col gap-0.5">
					<dt class="text-muted-foreground text-xs font-medium">Email</dt>
					<dd class="text-sm">{data.user?.email}</dd>
				</div>
			</dl>
		</Card.Content>
	</Card.Root>

	<Button variant="outline" class="w-full" onclick={handleSignOut}>Sign out</Button>
</div>
