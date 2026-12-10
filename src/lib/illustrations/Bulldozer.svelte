<script lang="ts">
	// Ilustrasi SVG: buldoser mendorong pohon tumbang.
	// Warna okker lembut dengan gradasi, debu tipis, dan langit berkabut.
	let { className = '' }: { className?: string } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 400 240"
	role="img"
	aria-label="Ilustrasi buldoser meratakan lahan hutan"
	xmlns="http://www.w3.org/2000/svg"
>
	<defs>
		<linearGradient id="bz-sky" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#2c5a37" />
			<stop offset="60%" stop-color="#4a6b44" />
			<stop offset="100%" stop-color="#7d9c5a" stop-opacity="0.8" />
		</linearGradient>
		<linearGradient id="bz-body" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#d9b45c" />
			<stop offset="55%" stop-color="#c9a44a" />
			<stop offset="100%" stop-color="#a8863a" />
		</linearGradient>
		<linearGradient id="bz-cab" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#e3c878" />
			<stop offset="100%" stop-color="#c9a44a" />
		</linearGradient>
		<linearGradient id="bz-ground" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#6b5a33" />
			<stop offset="100%" stop-color="#3a2a12" />
		</linearGradient>
		<filter id="bz-blur" x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation="4" />
		</filter>
		<filter id="bz-blur-soft" x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation="2" />
		</filter>
	</defs>

	<rect x="0" y="0" width="400" height="240" fill="url(#bz-sky)" />
	<g class="sun-drift">
		<circle cx="330" cy="42" r="34" fill="#f2e3ac" opacity="0.18" />
		<circle cx="330" cy="42" r="21" fill="#f2e3ac" opacity="0.85" />
	</g>
	<!-- kabut tipis di cakrawala -->
	<ellipse class="haze-drift" cx="200" cy="176" rx="190" ry="10" fill="#e6ecd9" opacity="0.25" filter="url(#bz-blur)" />

	<rect x="0" y="180" width="400" height="60" fill="url(#bz-ground)" />
	<path d="M0 190 Q100 183 200 190 T400 188" stroke="#2a1d0c" stroke-width="2.5" fill="none" opacity="0.7" />

	<!-- pohon tumbang -->
	<g transform="translate(60 178) rotate(-68)">
		<rect x="-5" y="-95" width="10" height="95" rx="4" fill="#5f4526" />
		<circle cx="0" cy="-105" r="26" fill="#4a7c3a" />
		<circle cx="-20" cy="-92" r="18" fill="#5c8f47" />
		<circle cx="20" cy="-92" r="18" fill="#3f6d31" />
		<circle cx="-8" cy="-100" r="10" fill="#7fb069" opacity="0.85" />
	</g>

	<!-- bayangan tanah di bawah buldoser -->
	<ellipse cx="255" cy="198" rx="95" ry="7" fill="#241806" opacity="0.35" filter="url(#bz-blur-soft)" />

	<!-- buldoser -->
	<g>
		<rect x="180" y="118" width="120" height="52" rx="8" fill="url(#bz-body)" />
		<rect x="205" y="82" width="62" height="42" rx="6" fill="url(#bz-cab)" />
		<rect x="214" y="90" width="44" height="26" rx="4" fill="#a8c8d8" opacity="0.9" />
		<rect x="214" y="90" width="44" height="26" rx="4" fill="#7fa8b8" opacity="0.35" />
		<rect x="300" y="128" width="34" height="42" rx="4" fill="#8a6d1f" />
		<circle cx="215" cy="182" r="16" fill="#2e2a24" />
		<circle cx="215" cy="182" r="7" fill="#5c564c" />
		<circle cx="258" cy="182" r="16" fill="#2e2a24" />
		<circle cx="258" cy="182" r="7" fill="#5c564c" />
		<rect x="196" y="172" width="92" height="20" rx="10" fill="#3a352e" />
		<rect x="330" y="118" width="14" height="58" rx="4" fill="#a8863a" />
		<!-- asap knalpot: kabut lembut -->
		<g fill="#d5d9d2" opacity="0.7" filter="url(#bz-blur-soft)">
			<circle class="smoke-puff" cx="292" cy="72" r="8" />
			<circle class="smoke-puff" cx="296" cy="72" r="11" />
		</g>
	</g>

	<!-- debu tipis di dekat bilah -->
	<ellipse cx="345" cy="186" rx="42" ry="8" fill="#cbb98a" opacity="0.28" filter="url(#bz-blur)" />
</svg>
