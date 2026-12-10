<script lang="ts">
	import { onMount } from 'svelte';

	let {
		value = 0,
		decimals = 0,
		suffix = '',
		prefix = '',
		duration = 2200
	}: {
		value: number;
		decimals?: number;
		suffix?: string;
		prefix?: string;
		duration?: number;
	} = $props();

	let shown = $state(0);
	let started = $state(false);
	let el: HTMLSpanElement | undefined = $state();

	onMount(() => {
		if (!el) return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting && !started) {
					started = true;
					const t0 = performance.now();
					const tick = (t: number) => {
						const p = Math.min(1, (t - t0) / duration);
						// ease-out eksponensial: cepat di awal, mendarat lembut
						const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
						shown = value * eased;
						if (p < 1) requestAnimationFrame(tick);
						else shown = value;
					};
					requestAnimationFrame(tick);
					observer.disconnect();
				}
			},
			{ threshold: 0.4 }
		);
		observer.observe(el);
		return () => observer.disconnect();
	});

	const formatted = $derived(
		shown.toLocaleString('id-ID', {
			minimumFractionDigits: decimals,
			maximumFractionDigits: decimals
		})
	);
</script>

<span bind:this={el}>{prefix}{formatted}{suffix}</span>
