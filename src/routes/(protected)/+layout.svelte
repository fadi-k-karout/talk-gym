<script lang="ts">
	import { authClient } from '$lib/client/auth-client';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';

	let { children } = $props();
	const session = authClient.useSession();

	$effect(() => {
		if (!$session.data?.user?.id && !$session.isPending && !$session.isRefetching) {
			const redirectTo = page.url.pathname + page.url.search;
			goto(`/auth/login?redirectTo=${encodeURIComponent(redirectTo)}`);
		}
	});
</script>

{@render children()}
