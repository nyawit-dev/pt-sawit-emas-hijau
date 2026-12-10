<script lang="ts">
	// Ilustrasi SVG: pabrik dengan cerobong berasap dan tumpukan uang.
	// Langit hijau lembut berkabut, cerobong bergradasi, asap blur halus.
	let { className = '' }: { className?: string } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 400 240"
	role="img"
	aria-label="Ilustrasi pabrik kelapa sawit dengan cerobong berasap"
	xmlns="http://www.w3.org/2000/svg"
>
	<defs>
		<linearGradient id="fs-sky" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#33523a" />
			<stop offset="55%" stop-color="#46604a" />
			<stop offset="100%" stop-color="#7d9c5a" stop-opacity="0.75" />
		</linearGradient>
		<linearGradient id="fs-chimney" x1="0" y1="0" x2="1" y2="0">
			<stop offset="0%" stop-color="#5c615a" />
			<stop offset="55%" stop-color="#484d46" />
			<stop offset="100%" stop-color="#33372f" />
		</linearGradient>
		<linearGradient id="fs-building" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#7d8f74" />
			<stop offset="100%" stop-color="#55664f" />
		</linearGradient>
		<linearGradient id="fs-window" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#f2e3ac" />
			<stop offset="100%" stop-color="#d9b45c" />
		</linearGradient>
		<radialGradient id="fs-coin" cx="0.38" cy="0.35" r="0.75">
			<stop offset="0%" stop-color="#f2e3ac" />
			<stop offset="55%" stop-color="#d9b45c" />
			<stop offset="100%" stop-color="#a8863a" />
		</radialGradient>
		<filter id="fs-blur" x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation="4" />
		</filter>
		<filter id="fs-blur-soft" x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation="2" />
		</filter>
	</defs>

	<rect x="0" y="0" width="400" height="240" fill="url(#fs-sky)" />
	<g class="sun-drift">
		<circle cx="330" cy="42" r="30" fill="#f2e3ac" opacity="0.16" />
		<circle cx="330" cy="42" r="19" fill="#f2e3ac" opacity="0.7" />
	</g>
	<ellipse class="haze-drift" cx="200" cy="182" rx="180" ry="9" fill="#e6ecd9" opacity="0.22" filter="url(#fs-blur)" />
	<rect x="0" y="190" width="400" height="50" fill="#2c3a28" />

	<!-- cerobong -->
	<rect x="70" y="60" width="34" height="130" fill="url(#fs-chimney)" />
	<rect x="64" y="52" width="46" height="12" rx="3" fill="#2c2f2a" />
	<g fill="#dfe4dc" opacity="0.8" filter="url(#fs-blur-soft)">
		<circle class="smoke-puff" cx="87" cy="46" r="12" />
		<circle class="smoke-puff" cx="92" cy="46" r="16" />
		<circle class="smoke-puff" cx="82" cy="46" r="10" />
	</g>

	<!-- gedung pabrik -->
	<rect x="130" y="120" width="180" height="70" rx="6" fill="url(#fs-building)" />
	<path d="M130 120 L220 82 L310 120 Z" fill="#3d4a38" />
	<rect x="150" y="140" width="26" height="26" fill="url(#fs-window)" opacity="0.95" />
	<rect x="190" y="140" width="26" height="26" fill="url(#fs-window)" opacity="0.95" />
	<rect x="230" y="140" width="26" height="26" fill="url(#fs-window)" opacity="0.95" />
	<rect x="268" y="152" width="26" height="38" fill="#2c362a" />

	<!-- tumpukan uang -->
	<g transform="translate(320 150)">
		<rect x="0" y="26" width="58" height="14" rx="2" fill="#7fb069" stroke="#3f6d31" stroke-width="0.8" />
		<rect x="3" y="13" width="58" height="14" rx="2" fill="#8fbf7d" stroke="#3f6d31" stroke-width="0.8" />
		<rect x="6" y="0" width="58" height="14" rx="2" fill="#a5d493" stroke="#3f6d31" stroke-width="0.8" />
		<circle cx="35" cy="7" r="5" fill="url(#fs-coin)" />
		<text x="35" y="10.5" font-size="8" text-anchor="middle" fill="#2a1f05" font-weight="bold">$</text>
	</g>
</svg>
