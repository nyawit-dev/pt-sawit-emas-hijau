<script lang="ts">
	// Ilustrasi SVG: barisan pohon sawit di atas lahan, dengan asap mengepul.
	// Semua digambar tangan sebagai SVG inline — tanpa gambar eksternal.
	let { className = '' }: { className?: string } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 720 340"
	role="img"
	aria-label="Ilustrasi perkebunan kelapa sawit dengan asap mengepul"
	xmlns="http://www.w3.org/2000/svg"
>
	<defs>
		<linearGradient id="skyGold" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#f5d76e" stop-opacity="0.9" />
			<stop offset="55%" stop-color="#e8b923" stop-opacity="0.35" />
			<stop offset="100%" stop-color="#e8b923" stop-opacity="0" />
		</linearGradient>
		<linearGradient id="groundDry" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#5a3d1e" />
			<stop offset="100%" stop-color="#3a2a12" />
		</linearGradient>
	</defs>

	<!-- langit senja -->
	<rect x="0" y="0" width="720" height="340" fill="url(#skyGold)" opacity="0.25" />
	<circle cx="600" cy="70" r="42" fill="#f5d76e" opacity="0.9" />
	<circle cx="600" cy="70" r="62" fill="#f5d76e" opacity="0.18" />

	<!-- tanah kering retak -->
	<path d="M0 250 L720 250 L720 340 L0 340 Z" fill="url(#groundDry)" />
	<path d="M80 340 L120 285 L150 340 M300 340 L330 290 L360 340 M520 340 L560 282 L600 340" stroke="#2a1d0c" stroke-width="3" fill="none" opacity="0.7" />
	<path d="M0 268 Q180 258 360 268 T720 266" stroke="#2a1d0c" stroke-width="2" fill="none" opacity="0.5" />

	<!-- pohon sawit -->
	{#each [{ x: 90, s: 1 }, { x: 250, s: 1.25 }, { x: 420, s: 0.95 }, { x: 580, s: 1.15 }] as tree}
		<g transform="translate({tree.x} 250) scale({tree.s})" class="sway">
			<path d="M-4 0 L-2 -95 L3 -95 L5 0 Z" fill="#6b4a22" />
			<g fill="#7fb069">
				<path d="M0 -95 Q-70 -130 -120 -105 Q-60 -85 0 -88 Z" />
				<path d="M0 -95 Q70 -130 120 -105 Q60 -85 0 -88 Z" />
				<path d="M0 -95 Q-55 -165 -15 -185 Q5 -130 2 -98 Z" />
				<path d="M0 -95 Q55 -165 15 -185 Q-5 -130 -2 -98 Z" />
				<path d="M0 -95 Q-25 -150 -70 -160 Q-35 -115 0 -100 Z" />
				<path d="M0 -95 Q25 -150 70 -160 Q35 -115 0 -100 Z" />
			</g>
			<g fill="#e8b923">
				<circle cx="-10" cy="-82" r="7" />
				<circle cx="10" cy="-78" r="7" />
				<circle cx="0" cy="-70" r="7" />
			</g>
		</g>
	{/each}

	<!-- asap mengepul dari cerobong kecil -->
	<g transform="translate(660 250)">
		<rect x="-8" y="-52" width="16" height="52" fill="#3a3f3a" />
		<g fill="#c9cfc9" opacity="0.85">
			<circle class="smoke-puff" cx="0" cy="-58" r="10" />
			<circle class="smoke-puff" cx="4" cy="-58" r="13" />
			<circle class="smoke-puff" cx="-3" cy="-58" r="8" />
		</g>
	</g>
</svg>
