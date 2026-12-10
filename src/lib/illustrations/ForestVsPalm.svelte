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
	<defs>
		<linearGradient id="forestSky" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#1d4a2c" />
			<stop offset="100%" stop-color="#16301f" />
		</linearGradient>
		<linearGradient id="palmSky" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#5a3d1e" />
			<stop offset="100%" stop-color="#3a2a12" />
		</linearGradient>
	</defs>

	<!-- sisi hutan -->
	<rect x="0" y="0" width="200" height="240" fill="url(#forestSky)" />
	<g stroke="#eef3ea" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.5">
		<path d="M40 36 Q45 31 50 36 Q55 31 60 36" />
		<path d="M130 28 Q134 24 138 28 Q142 24 146 28" />
	</g>
	<g fill="#2c5e28">
		<circle cx="50" cy="80" r="34" />
		<circle cx="110" cy="60" r="28" />
		<circle cx="150" cy="100" r="30" />
		<circle cx="80" cy="130" r="26" />
		<circle cx="30" cy="140" r="22" />
	</g>
	<g fill="#3f7d3a">
		<circle cx="55" cy="74" r="26" />
		<circle cx="115" cy="56" r="22" />
		<circle cx="145" cy="96" r="24" />
		<circle cx="78" cy="124" r="20" />
	</g>
	<g fill="#7fb069">
		<circle cx="60" cy="70" r="16" />
		<circle cx="130" cy="90" r="14" />
		<circle cx="100" cy="110" r="11" />
	</g>
	<rect x="46" y="100" width="8" height="80" rx="3" fill="#6b4a22" />
	<rect x="146" y="118" width="8" height="62" rx="3" fill="#6b4a22" />
	<rect x="96" y="128" width="6" height="52" rx="3" fill="#54371a" />
	<path d="M0 180 L200 180 L200 240 L0 240 Z" fill="#122419" opacity="0.7" />
	<text x="100" y="222" font-size="15" text-anchor="middle" fill="#eef3ea" font-weight="bold" letter-spacing="3">HUTAN</text>

	<!-- garis pemisah: gergaji -->
	<line x1="200" y1="0" x2="200" y2="240" stroke="#e2725b" stroke-width="4" stroke-dasharray="10 6" />
	<circle cx="200" cy="120" r="13" fill="#e2725b" />
	<text x="200" y="125" font-size="13" text-anchor="middle" fill="#fff" font-weight="bold">→</text>

	<!-- sisi sawit -->
	<rect x="200" y="0" width="200" height="240" fill="url(#palmSky)" />
	<circle cx="330" cy="42" r="20" fill="#f5d76e" opacity="0.85" />
	<circle cx="330" cy="42" r="30" fill="#f5d76e" opacity="0.18" />
	{#each [{ x: 240 }, { x: 290 }, { x: 340 }, { x: 380 }] as tree}
		<g transform="translate({tree.x} 180)">
			<rect x="-3" y="-70" width="6" height="70" fill="#6b4a22" />
			<g fill="#5c8f47">
				<path d="M0 -70 Q-28 -88 -48 -76 Q-24 -66 0 -68 Z" />
				<path d="M0 -70 Q28 -88 48 -76 Q24 -66 0 -68 Z" />
			</g>
			<g fill="#7fb069">
				<path d="M0 -70 Q-14 -100 -34 -102 Q-14 -80 0 -72 Z" />
				<path d="M0 -70 Q14 -100 34 -102 Q14 -80 0 -72 Z" />
			</g>
			<circle cx="-8" cy="-62" r="4" fill="#e8b923" />
			<circle cx="8" cy="-60" r="4" fill="#e8b923" />
		</g>
	{/each}
	<path d="M200 180 L400 180 L400 240 L200 240 Z" fill="#2e1f0b" opacity="0.75" />
	<path d="M220 240 L235 214 L250 240 M310 240 L325 216 L340 240" stroke="#241806" stroke-width="2.5" fill="none" opacity="0.6" />
	<text x="300" y="222" font-size="15" text-anchor="middle" fill="#f5d76e" font-weight="bold" letter-spacing="3">SAWIT</text>
</svg>
