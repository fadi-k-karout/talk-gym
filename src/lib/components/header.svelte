<script lang="ts">
	import { goto } from '$app/navigation';
	import { Button } from '$lib/components/ui/button';
</script>

<header class="sticky top-0 z-50 bg-background">
	<nav class="flex justify-between items-center px-4 py-2">
		<div class="flex">
			<a href="/" class="text-xl font-bold">Talk GYM</a>
		</div>
		<ul class="flex items-center gap-2">
			<li>
				<Button onclick={() => goto('/auth/signup')}>Signup</Button>
			</li>
			<li>
				<Button variant="outline" onclick={() => goto('/auth/login')}>Login</Button>
			</li>
		</ul>
	</nav>
</header>

<style>
	header {
		view-transition-name: header;
	}
</style>
