<script lang="ts">
	// Ilustrasi SVG: hutan rimbun di kiri, perkebunan sawit monokultur di kanan.
	let { className = '' }: { className?: string } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 400 240"
	role="img"
	aria-label="Ilustrasi hutan rimbun berubah menjadi perkebunan sawit"
	xmlns="http://www.w3.org/2000/svg"
>
	<!-- sisi hutan -->
	<rect x="0" y="0" width="200" height="240" fill="#16301f" />
	<g fill="#3f7d3a">
		<circle cx="50" cy="80" r="34" />
		<circle cx="110" cy="60" r="28" />
		<circle cx="150" cy="100" r="30" />
		<circle cx="80" cy="130" r="26" />
		<circle cx="30" cy="140" r="22" />
	</g>
	<g fill="#7fb069">
		<circle cx="60" cy="70" r="16" />
		<circle cx="130" cy="90" r="14" />
	</g>
	<rect x="46" y="100" width="8" height="80" fill="#6b4a22" />
	<rect x="146" y="118" width="8" height="62" fill="#6b4a22" />
	<text x="100" y="222" font-size="15" text-anchor="middle" fill="#eef3ea" font-weight="bold">HUTAN</text>

	<!-- garis pemisah: gergaji -->
	<line x1="200" y1="0" x2="200" y2="240" stroke="#e2725b" stroke-width="4" stroke-dasharray="10 6" />

	<!-- sisi sawit -->
	<rect x="200" y="0" width="200" height="240" fill="#3a2a12" />
	{#each [{ x: 240 }, { x: 290 }, { x: 340 }, { x: 380 }] as tree}
		<g transform="translate({tree.x} 180)">
			<rect x="-3" y="-70" width="6" height="70" fill="#6b4a22" />
			<g fill="#7fb069">
				<path d="M0 -70 Q-28 -88 -48 -76 Q-24 -66 0 -68 Z" />
				<path d="M0 -70 Q28 -88 48 -76 Q24 -66 0 -68 Z" />
				<path d="M0 -70 Q-14 -100 -34 -102 Q-14 -80 0 -72 Z" />
				<path d="M0 -70 Q14 -100 34 -102 Q14 -80 0 -72 Z" />
			</g>
		</g>
	{/each}
	<text x="300" y="222" font-size="15" text-anchor="middle" fill="#f5d76e" font-weight="bold">SAWIT</text>
</svg>
