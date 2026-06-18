<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { Toaster } from 'svelte-sonner';
	import { onNavigate } from '$app/navigation';
	import Header from '$lib/components/header.svelte';

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="flex flex-col min-h-svh">
	<Header />
	<main class="flex-1 w-full flex flex-col">
		{@render children()}
	</main>
</div>
<Toaster richColors  closeButton  position="top-center"/>
