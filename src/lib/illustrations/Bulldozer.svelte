<script lang="ts">
	// Ilustrasi SVG: buldoser mendorong pohon tumbang.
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
		<linearGradient id="dozerSky" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#274d2c" />
			<stop offset="100%" stop-color="#16301f" />
		</linearGradient>
	</defs>
	<rect x="0" y="0" width="400" height="240" fill="url(#dozerSky)" />
	<circle cx="330" cy="42" r="22" fill="#f5d76e" opacity="0.85" />
	<circle cx="330" cy="42" r="34" fill="#f5d76e" opacity="0.16" />
	<rect x="0" y="180" width="400" height="60" fill="#3a2a12" />
	<path d="M0 190 Q100 182 200 190 T400 188" stroke="#2a1d0c" stroke-width="3" fill="none" />
	<!-- pohon tumbang -->
	<g transform="translate(60 178) rotate(-68)">
		<rect x="-5" y="-95" width="10" height="95" rx="4" fill="#6b4a22" />
		<circle cx="0" cy="-105" r="26" fill="#4a7c3a" />
		<circle cx="-20" cy="-92" r="18" fill="#5c8f47" />
		<circle cx="20" cy="-92" r="18" fill="#3f6d31" />
	</g>
	<!-- buldoser -->
	<g>
		<rect x="180" y="118" width="120" height="52" rx="8" fill="#e8b923" />
		<rect x="205" y="82" width="62" height="42" rx="6" fill="#f5d76e" />
		<rect x="214" y="90" width="44" height="26" rx="4" fill="#9fd8e8" />
		<rect x="300" y="128" width="34" height="42" rx="4" fill="#8a6d1f" />
		<circle cx="215" cy="182" r="16" fill="#222" />
		<circle cx="215" cy="182" r="7" fill="#555" />
		<circle cx="258" cy="182" r="16" fill="#222" />
		<circle cx="258" cy="182" r="7" fill="#555" />
		<rect x="196" y="172" width="92" height="20" rx="10" fill="#333" />
		<rect x="330" y="118" width="14" height="58" rx="4" fill="#c9a227" />
		<!-- asap knalpot -->
		<g fill="#c9cfc9">
			<circle class="smoke-puff" cx="292" cy="72" r="8" />
			<circle class="smoke-puff" cx="296" cy="72" r="11" />
		</g>
	</g>
</svg>
