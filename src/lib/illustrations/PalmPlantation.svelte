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
		<linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#0e2a1a" />
			<stop offset="52%" stop-color="#274d2c" />
			<stop offset="78%" stop-color="#c9900a" stop-opacity="0.55" />
			<stop offset="100%" stop-color="#f2c531" stop-opacity="0.75" />
		</linearGradient>
		<linearGradient id="groundDry" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#6b4a22" />
			<stop offset="55%" stop-color="#4a3315" />
			<stop offset="100%" stop-color="#2e1f0b" />
		</linearGradient>
		<radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
			<stop offset="0%" stop-color="#f6d47c" stop-opacity="0.95" />
			<stop offset="45%" stop-color="#f6d47c" stop-opacity="0.35" />
			<stop offset="100%" stop-color="#f6d47c" stop-opacity="0" />
		</radialGradient>
	</defs>

	<!-- langit senja berlapis -->
	<rect x="0" y="0" width="720" height="340" fill="url(#skyDusk)" />
	<circle cx="600" cy="72" r="110" fill="url(#sunGlow)" />
	<circle cx="600" cy="72" r="40" fill="#f6d47c" opacity="0.95" />
	<circle cx="600" cy="72" r="58" fill="#f6d47c" opacity="0.22" />

	<!-- burung jauh -->
	<g stroke="#0a1f13" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.55">
		<path d="M120 62 Q128 54 136 62 Q144 54 152 62" />
		<path d="M180 44 Q186 38 192 44 Q198 38 204 44" />
	</g>

	<!-- siluet sawit jauh: kedalaman -->
	<g opacity="0.5" fill="#122419">
		{#each [{ x: 160, s: 0.7 }, { x: 340, s: 0.55 }, { x: 500, s: 0.65 }] as tree}
			<g transform="translate({tree.x} 252) scale({tree.s})">
				<path d="M-3 0 L-2 -80 L2 -80 L3 0 Z" />
				<path d="M0 -80 Q-55 -108 -95 -88 Q-48 -72 0 -74 Z" />
				<path d="M0 -80 Q55 -108 95 -88 Q48 -72 0 -74 Z" />
				<path d="M0 -80 Q-18 -130 -50 -138 Q-14 -96 0 -82 Z" />
				<path d="M0 -80 Q18 -130 50 -138 Q14 -96 0 -82 Z" />
			</g>
		{/each}
	</g>

	<!-- tanah kering retak -->
	<path d="M0 250 L720 250 L720 340 L0 340 Z" fill="url(#groundDry)" />
	<path d="M0 252 Q180 246 360 252 T720 250" stroke="#f2c531" stroke-width="1.5" fill="none" opacity="0.35" />
	<path d="M80 340 L120 285 L150 340 M300 340 L330 290 L360 340 M520 340 L560 282 L600 340" stroke="#241806" stroke-width="3" fill="none" opacity="0.7" />
	<path d="M0 272 Q180 262 360 272 T720 270" stroke="#241806" stroke-width="2" fill="none" opacity="0.5" />
	<path d="M200 340 L215 312 L228 340 M430 340 L448 314 L462 340" stroke="#241806" stroke-width="2.5" fill="none" opacity="0.55" />

	<!-- pohon sawit depan -->
	{#each [{ x: 90, s: 1 }, { x: 250, s: 1.25 }, { x: 420, s: 0.95 }, { x: 580, s: 1.15 }] as tree}
		<g transform="translate({tree.x} 250) scale({tree.s})" class="sway">
			<path d="M-4 0 L-2 -95 L3 -95 L5 0 Z" fill="#6b4a22" />
			<path d="M-4 0 L-2 -95 L0 -95 L0 0 Z" fill="#54371a" opacity="0.6" />
			<g fill="#5c8f47">
				<path d="M0 -95 Q-70 -130 -120 -105 Q-60 -85 0 -88 Z" />
				<path d="M0 -95 Q70 -130 120 -105 Q60 -85 0 -88 Z" />
			</g>
			<g fill="#7fb069">
				<path d="M0 -95 Q-55 -165 -15 -185 Q5 -130 2 -98 Z" />
				<path d="M0 -95 Q55 -165 15 -185 Q-5 -130 -2 -98 Z" />
				<path d="M0 -95 Q-25 -150 -70 -160 Q-35 -115 0 -100 Z" />
				<path d="M0 -95 Q25 -150 70 -160 Q35 -115 0 -100 Z" />
			</g>
			<g fill="#8fbf7d" opacity="0.85">
				<path d="M0 -95 Q-40 -150 -62 -152 Q-30 -122 0 -102 Z" />
				<path d="M0 -95 Q40 -150 62 -152 Q30 -122 0 -102 Z" />
			</g>
			<g fill="#e8b923">
				<circle cx="-10" cy="-82" r="7" />
				<circle cx="10" cy="-78" r="7" />
				<circle cx="0" cy="-70" r="7" />
			</g>
			<g fill="#f6d47c" opacity="0.9">
				<circle cx="-10" cy="-84" r="2.5" />
				<circle cx="10" cy="-80" r="2.5" />
				<circle cx="0" cy="-72" r="2.5" />
			</g>
		</g>
	{/each}

	<!-- asap mengepul dari cerobong kecil -->
	<g transform="translate(660 250)">
		<rect x="-8" y="-52" width="16" height="52" fill="#33302a" />
		<rect x="-11" y="-56" width="22" height="6" rx="2" fill="#241f18" />
		<g fill="#d8ddd8" opacity="0.8">
			<circle class="smoke-puff" cx="0" cy="-62" r="10" />
			<circle class="smoke-puff" cx="4" cy="-62" r="13" />
			<circle class="smoke-puff" cx="-3" cy="-62" r="8" />
		</g>
	</g>
</svg>
