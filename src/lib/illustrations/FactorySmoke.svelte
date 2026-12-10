<script lang="ts">
	// Ilustrasi SVG: pabrik dengan cerobong berasap dan tumpukan uang.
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
		<linearGradient id="factorySky" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#2c3a2c" />
			<stop offset="100%" stop-color="#22301f" />
		</linearGradient>
	</defs>
	<rect x="0" y="0" width="400" height="240" fill="url(#factorySky)" />
	<circle cx="330" cy="42" r="20" fill="#f5d76e" opacity="0.7" />
	<circle cx="330" cy="42" r="30" fill="#f5d76e" opacity="0.14" />
	<rect x="0" y="190" width="400" height="50" fill="#22301f" />
	<!-- cerobong -->
	<rect x="70" y="60" width="34" height="130" fill="#4a4f4a" />
	<rect x="64" y="52" width="46" height="12" rx="3" fill="#333" />
	<g fill="#c9cfc9" opacity="0.9">
		<circle class="smoke-puff" cx="87" cy="46" r="12" />
		<circle class="smoke-puff" cx="92" cy="46" r="16" />
		<circle class="smoke-puff" cx="82" cy="46" r="10" />
	</g>
	<!-- gedung pabrik -->
	<rect x="130" y="120" width="180" height="70" rx="6" fill="#5c6b52" />
	<path d="M130 120 L220 82 L310 120 Z" fill="#3d4a38" />
	<rect x="150" y="140" width="26" height="26" fill="#f5d76e" />
	<rect x="190" y="140" width="26" height="26" fill="#f5d76e" />
	<rect x="230" y="140" width="26" height="26" fill="#f5d76e" />
	<rect x="268" y="152" width="26" height="38" fill="#2c362a" />
	<!-- tumpukan uang -->
	<g transform="translate(320 150)">
		<rect x="0" y="26" width="58" height="14" rx="2" fill="#7fb069" stroke="#3f6d31" />
		<rect x="3" y="13" width="58" height="14" rx="2" fill="#8fbf7d" stroke="#3f6d31" />
		<rect x="6" y="0" width="58" height="14" rx="2" fill="#a5d493" stroke="#3f6d31" />
		<circle cx="35" cy="7" r="5" fill="#e8b923" />
		<text x="35" y="11" font-size="9" text-anchor="middle" fill="#1a1405" font-weight="bold">$</text>
	</g>
</svg>
