<script lang="ts">
	// Ilustrasi SVG: barisan pohon sawit di atas lahan, senja berlapis dan kabut tipis.
	// Gradasi natural, tanpa garis tebal kartun. Semua digambar tangan sebagai SVG inline.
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
		<linearGradient id="pp-sky" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#16382a" />
			<stop offset="38%" stop-color="#2c5a37" />
			<stop offset="62%" stop-color="#7d9c5a" stop-opacity="0.85" />
			<stop offset="80%" stop-color="#d9b45c" stop-opacity="0.6" />
			<stop offset="100%" stop-color="#ecd28a" stop-opacity="0.7" />
		</linearGradient>
		<linearGradient id="pp-ground" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#7a5a34" />
			<stop offset="55%" stop-color="#54401f" />
			<stop offset="100%" stop-color="#33250f" />
		</linearGradient>
		<radialGradient id="pp-sun" cx="0.5" cy="0.5" r="0.5">
			<stop offset="0%" stop-color="#f2e3ac" stop-opacity="0.95" />
			<stop offset="45%" stop-color="#ecd28a" stop-opacity="0.32" />
			<stop offset="100%" stop-color="#ecd28a" stop-opacity="0" />
		</radialGradient>
		<linearGradient id="pp-trunk" x1="0" y1="0" x2="1" y2="0">
			<stop offset="0%" stop-color="#7a5a34" />
			<stop offset="55%" stop-color="#5f4526" />
			<stop offset="100%" stop-color="#4a351b" />
		</linearGradient>
		<filter id="pp-blur" x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation="5" />
		</filter>
		<filter id="pp-blur-soft" x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation="2.5" />
		</filter>
	</defs>

	<!-- langit senja berlapis -->
	<rect x="0" y="0" width="720" height="340" fill="url(#pp-sky)" />

	<!-- matahari: cahaya bergeser halus -->
	<g class="sun-drift">
		<circle cx="600" cy="72" r="110" fill="url(#pp-sun)" />
		<circle cx="600" cy="72" r="38" fill="#f2e3ac" opacity="0.95" />
		<circle cx="600" cy="72" r="56" fill="#ecd28a" opacity="0.2" />
	</g>

	<!-- kabut tipis di kejauhan -->
	<ellipse class="haze-drift" cx="330" cy="238" rx="300" ry="16" fill="#e6ecd9" opacity="0.3" filter="url(#pp-blur)" />

	<!-- burung jauh -->
	<g stroke="#16301f" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.45">
		<path d="M120 62 Q128 55 136 62 Q144 55 152 62" />
		<path d="M180 44 Q186 39 192 44 Q198 39 204 44" />
	</g>

	<!-- siluet sawit jauh: kedalaman -->
	<g opacity="0.45" fill="#1b3a26" filter="url(#pp-blur-soft)">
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

	<!-- tanah kering -->
	<path d="M0 250 L720 250 L720 340 L0 340 Z" fill="url(#pp-ground)" />
	<path d="M0 252 Q180 247 360 252 T720 250" stroke="#d9b45c" stroke-width="1.2" fill="none" opacity="0.28" />
	<path d="M80 340 L120 288 L150 340 M300 340 L330 292 L360 340 M520 340 L560 284 L600 340" stroke="#2c1e08" stroke-width="2.5" fill="none" opacity="0.5" />
	<path d="M0 274 Q180 265 360 274 T720 272" stroke="#2c1e08" stroke-width="1.6" fill="none" opacity="0.35" />
	<path d="M200 340 L215 314 L228 340 M430 340 L448 316 L462 340" stroke="#2c1e08" stroke-width="2" fill="none" opacity="0.4" />

	<!-- pohon sawit depan -->
	{#each [{ x: 90, s: 1 }, { x: 250, s: 1.25 }, { x: 420, s: 0.95 }, { x: 580, s: 1.15 }] as tree}
		<g transform="translate({tree.x} 250) scale({tree.s})" class="sway">
			<path d="M-4 0 L-2 -95 L3 -95 L5 0 Z" fill="url(#pp-trunk)" />
			<g fill="#4f7d3c">
				<path d="M0 -95 Q-70 -130 -120 -105 Q-60 -85 0 -88 Z" />
				<path d="M0 -95 Q70 -130 120 -105 Q60 -85 0 -88 Z" />
			</g>
			<g fill="#6a9a52">
				<path d="M0 -95 Q-55 -165 -15 -185 Q5 -130 2 -98 Z" />
				<path d="M0 -95 Q55 -165 15 -185 Q-5 -130 -2 -98 Z" />
				<path d="M0 -95 Q-25 -150 -70 -160 Q-35 -115 0 -100 Z" />
				<path d="M0 -95 Q25 -150 70 -160 Q35 -115 0 -100 Z" />
			</g>
			<g fill="#8fbf7d" opacity="0.9">
				<path d="M0 -95 Q-40 -150 -62 -152 Q-30 -122 0 -102 Z" />
				<path d="M0 -95 Q40 -150 62 -152 Q30 -122 0 -102 Z" />
			</g>
			<g fill="#d9b45c">
				<circle cx="-10" cy="-82" r="6.5" />
				<circle cx="10" cy="-78" r="6.5" />
				<circle cx="0" cy="-70" r="6.5" />
			</g>
			<g fill="#f2e3ac" opacity="0.85">
				<circle cx="-10" cy="-84" r="2.2" />
				<circle cx="10" cy="-80" r="2.2" />
				<circle cx="0" cy="-72" r="2.2" />
			</g>
		</g>
	{/each}

	<!-- asap mengepul dari cerobong kecil -->
	<g transform="translate(660 250)">
		<rect x="-8" y="-52" width="16" height="52" fill="#3d3a33" />
		<rect x="-11" y="-56" width="22" height="6" rx="2" fill="#2c2924" />
		<g fill="#dfe4dc" opacity="0.75" filter="url(#pp-blur-soft)">
			<circle class="smoke-puff" cx="0" cy="-62" r="10" />
			<circle class="smoke-puff" cx="4" cy="-62" r="13" />
			<circle class="smoke-puff" cx="-3" cy="-62" r="8" />
		</g>
	</g>
</svg>
