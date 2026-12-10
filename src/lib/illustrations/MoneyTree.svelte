<script lang="ts">
	// Ilustrasi SVG: pohon uang — koin emas tumbuh dari batang sawit.
	// Koin berkilau pelan (bukan melayang), langit hijau lembut dengan cahaya.
	let { className = '' }: { className?: string } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 400 240"
	role="img"
	aria-label="Ilustrasi pohon uang dari perkebunan sawit"
	xmlns="http://www.w3.org/2000/svg"
>
	<defs>
		<linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#2c5a37" />
			<stop offset="60%" stop-color="#46604a" />
			<stop offset="100%" stop-color="#7d9c5a" stop-opacity="0.8" />
		</linearGradient>
		<radialGradient id="mt-glow" cx="0.5" cy="0.5" r="0.5">
			<stop offset="0%" stop-color="#ecd28a" stop-opacity="0.28" />
			<stop offset="100%" stop-color="#ecd28a" stop-opacity="0" />
		</radialGradient>
		<radialGradient id="mt-coin" cx="0.38" cy="0.35" r="0.75">
			<stop offset="0%" stop-color="#f2e3ac" />
			<stop offset="55%" stop-color="#d9b45c" />
			<stop offset="100%" stop-color="#a8863a" />
		</radialGradient>
		<linearGradient id="mt-trunk" x1="0" y1="0" x2="1" y2="0">
			<stop offset="0%" stop-color="#7a5a34" />
			<stop offset="55%" stop-color="#5f4526" />
			<stop offset="100%" stop-color="#4a351b" />
		</linearGradient>
		<filter id="mt-blur" x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation="4" />
		</filter>
	</defs>

	<rect x="0" y="0" width="400" height="240" fill="url(#mt-sky)" />
	<g class="sun-drift">
		<circle cx="330" cy="42" r="30" fill="#f2e3ac" opacity="0.16" />
		<circle cx="330" cy="42" r="19" fill="#f2e3ac" opacity="0.8" />
	</g>
	<ellipse class="haze-drift" cx="200" cy="182" rx="180" ry="9" fill="#e6ecd9" opacity="0.22" filter="url(#mt-blur)" />
	<rect x="0" y="190" width="400" height="50" fill="#4a3a1c" />

	<!-- cahaya lembut di balik tajuk -->
	<circle cx="200" cy="110" r="95" fill="url(#mt-glow)" />

	<g transform="translate(200 190)">
		<rect x="-6" y="-110" width="12" height="110" rx="5" fill="url(#mt-trunk)" />
		<g fill="#4f7d3c">
			<path d="M0 -110 Q-70 -140 -110 -120 Q-55 -100 0 -102 Z" />
			<path d="M0 -110 Q70 -140 110 -120 Q55 -100 0 -102 Z" />
		</g>
		<g fill="#6a9a52">
			<path d="M0 -110 Q-40 -150 -70 -158 Q-32 -122 0 -106 Z" />
			<path d="M0 -110 Q40 -150 70 -158 Q32 -122 0 -106 Z" />
		</g>
		<!-- koin: berkilau pelan, tidak melayang -->
		<g class="shimmer">
			<circle cx="-52" cy="-128" r="20" fill="url(#mt-coin)" stroke="#a8863a" stroke-width="1.5" />
			<text x="-52" y="-121" font-size="21" text-anchor="middle" fill="#2a1f05" font-weight="bold">Rp</text>
		</g>
		<g class="shimmer" style="animation-delay: 1.5s">
			<circle cx="52" cy="-128" r="20" fill="url(#mt-coin)" stroke="#a8863a" stroke-width="1.5" />
			<text x="52" y="-121" font-size="21" text-anchor="middle" fill="#2a1f05" font-weight="bold">Rp</text>
		</g>
		<g class="shimmer" style="animation-delay: 3s">
			<circle cx="0" cy="-160" r="24" fill="url(#mt-coin)" stroke="#a8863a" stroke-width="1.5" />
			<text x="0" y="-152" font-size="23" text-anchor="middle" fill="#2a1f05" font-weight="bold">Rp</text>
		</g>
	</g>

	<!-- koin di tanah: lebih kecil dan lembut -->
	<g fill="url(#mt-coin)" opacity="0.85">
		<circle cx="90" cy="202" r="9" />
		<circle cx="120" cy="212" r="7" />
		<circle cx="310" cy="206" r="9" />
		<circle cx="285" cy="218" r="7" />
	</g>
</svg>
