<script lang="ts">
	let { children } = $props();
</script>

<div class="flex-1 flex flex-col items-center justify-center p-4">
	{@render children()}
</div>
