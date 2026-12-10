<script lang="ts">
	// Ilustrasi SVG: hutan rimbun di kiri, perkebunan sawit monokultur di kanan.
	// Kanopi berlapis dengan kabut tipis; garis pemisah emas lembut dengan daun.
	let { className = '' }: { className?: string } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 400 240"
	role="img"
	aria-label="Ilustrasi hutan rimbun berubah menjadi perkebunan sawit"
	xmlns="http://www.w3.org/2000/svg"
>
	<defs>
		<linearGradient id="fvp-forest-sky" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#2c5a37" />
			<stop offset="55%" stop-color="#1e4227" />
			<stop offset="100%" stop-color="#16301f" />
		</linearGradient>
		<linearGradient id="fvp-palm-sky" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#8a7a4a" />
			<stop offset="55%" stop-color="#6b5a33" />
			<stop offset="100%" stop-color="#4a3a1c" />
		</linearGradient>
		<radialGradient id="fvp-sun" cx="0.5" cy="0.5" r="0.5">
			<stop offset="0%" stop-color="#f2e3ac" stop-opacity="0.9" />
			<stop offset="100%" stop-color="#f2e3ac" stop-opacity="0" />
		</radialGradient>
		<filter id="fvp-blur" x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation="4" />
		</filter>
	</defs>

	<!-- sisi hutan -->
	<rect x="0" y="0" width="200" height="240" fill="url(#fvp-forest-sky)" />
	<circle cx="60" cy="34" r="46" fill="url(#fvp-sun)" opacity="0.5" />
	<g stroke="#eef3ea" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.4">
		<path d="M40 36 Q45 31 50 36 Q55 31 60 36" />
		<path d="M130 28 Q134 24 138 28 Q142 24 146 28" />
	</g>
	<!-- kanopi berlapis, hijau bertingkat -->
	<g fill="#2c5e28" opacity="0.95">
		<circle cx="50" cy="80" r="34" />
		<circle cx="110" cy="60" r="28" />
		<circle cx="150" cy="100" r="30" />
		<circle cx="80" cy="130" r="26" />
		<circle cx="30" cy="140" r="22" />
	</g>
	<g fill="#3f7d3a" opacity="0.95">
		<circle cx="55" cy="74" r="26" />
		<circle cx="115" cy="56" r="22" />
		<circle cx="145" cy="96" r="24" />
		<circle cx="78" cy="124" r="20" />
	</g>
	<g fill="#7fb069" opacity="0.9">
		<circle cx="60" cy="70" r="16" />
		<circle cx="130" cy="90" r="14" />
		<circle cx="100" cy="110" r="11" />
		<circle cx="42" cy="108" r="9" />
	</g>
	<g fill="#a5d493" opacity="0.75">
		<circle cx="66" cy="64" r="8" />
		<circle cx="122" cy="82" r="7" />
	</g>
	<rect x="46" y="100" width="8" height="80" rx="3" fill="#5f4526" />
	<rect x="146" y="118" width="8" height="62" rx="3" fill="#5f4526" />
	<rect x="96" y="128" width="6" height="52" rx="3" fill="#4a351b" />
	<!-- kabut tipis di antara pepohonan -->
	<ellipse class="haze-drift" cx="100" cy="168" rx="90" ry="10" fill="#e6ecd9" opacity="0.28" filter="url(#fvp-blur)" />
	<path d="M0 180 L200 180 L200 240 L0 240 Z" fill="#142a1c" opacity="0.8" />
	<text x="100" y="222" font-size="15" text-anchor="middle" fill="#eef3ea" font-weight="bold" letter-spacing="3">HUTAN</text>

	<!-- garis pemisah: emas lembut dengan daun -->
	<line x1="200" y1="0" x2="200" y2="240" stroke="#d9b45c" stroke-width="2.5" stroke-dasharray="8 7" opacity="0.9" />
	<circle cx="200" cy="120" r="14" fill="#d9b45c" />
	<path d="M200 128 C194 122 194 114 200 110 C206 114 206 122 200 128 Z" fill="#14301f" />
	<path d="M200 128 L200 112" stroke="#14301f" stroke-width="1.2" />

	<!-- sisi sawit -->
	<rect x="200" y="0" width="200" height="240" fill="url(#fvp-palm-sky)" />
	<circle cx="330" cy="42" r="20" fill="#f2e3ac" opacity="0.85" />
	<circle cx="330" cy="42" r="30" fill="#f2e3ac" opacity="0.16" />
	{#each [{ x: 240 }, { x: 290 }, { x: 340 }, { x: 380 }] as tree}
		<g transform="translate({tree.x} 180)">
			<rect x="-3" y="-70" width="6" height="70" fill="#5f4526" />
			<g fill="#4f7d3c">
				<path d="M0 -70 Q-28 -88 -48 -76 Q-24 -66 0 -68 Z" />
				<path d="M0 -70 Q28 -88 48 -76 Q24 -66 0 -68 Z" />
			</g>
			<g fill="#7fb069">
				<path d="M0 -70 Q-14 -100 -34 -102 Q-14 -80 0 -72 Z" />
				<path d="M0 -70 Q14 -100 34 -102 Q14 -80 0 -72 Z" />
			</g>
			<circle cx="-8" cy="-62" r="4" fill="#d9b45c" />
			<circle cx="8" cy="-60" r="4" fill="#d9b45c" />
		</g>
	{/each}
	<ellipse class="haze-drift" cx="300" cy="172" rx="90" ry="9" fill="#e6d9b0" opacity="0.2" filter="url(#fvp-blur)" />
	<path d="M200 180 L400 180 L400 240 L200 240 Z" fill="#33250f" opacity="0.8" />
	<path d="M220 240 L235 214 L250 240 M310 240 L325 216 L340 240" stroke="#241806" stroke-width="2.2" fill="none" opacity="0.5" />
	<text x="300" y="222" font-size="15" text-anchor="middle" fill="#ecd28a" font-weight="bold" letter-spacing="3">SAWIT</text>
</svg>
