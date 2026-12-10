<script lang="ts">
	// Ilustrasi SVG: pohon uang — koin emas tumbuh dari batang sawit.
	let { className = '' }: { className?: string } = $props();
</script>

<svg
	class={className}
	viewBox="0 0 400 240"
	role="img"
	aria-label="Ilustrasi pohon uang dari perkebunan sawit"
	xmlns="http://www.w3.org/2000/svg"
>
	<rect x="0" y="190" width="400" height="50" fill="#3a2a12" />
	<g transform="translate(200 190)">
		<rect x="-6" y="-110" width="12" height="110" rx="5" fill="#6b4a22" />
		<g fill="#7fb069">
			<path d="M0 -110 Q-70 -140 -110 -120 Q-55 -100 0 -102 Z" />
			<path d="M0 -110 Q70 -140 110 -120 Q55 -100 0 -102 Z" />
		</g>
		<g class="float-y">
			<circle cx="-52" cy="-128" r="20" fill="#e8b923" stroke="#c9a227" stroke-width="3" />
			<text x="-52" y="-121" font-size="22" text-anchor="middle" fill="#1a1405" font-weight="bold">Rp</text>
		</g>
		<g class="float-y" style="animation-delay: 0.8s">
			<circle cx="52" cy="-128" r="20" fill="#e8b923" stroke="#c9a227" stroke-width="3" />
			<text x="52" y="-121" font-size="22" text-anchor="middle" fill="#1a1405" font-weight="bold">Rp</text>
		</g>
		<g class="float-y" style="animation-delay: 1.6s">
			<circle cx="0" cy="-160" r="24" fill="#f5d76e" stroke="#c9a227" stroke-width="3" />
			<text x="0" y="-152" font-size="24" text-anchor="middle" fill="#1a1405" font-weight="bold">Rp</text>
		</g>
	</g>
	<!-- koin berjatuhan -->
	<g fill="#e8b923" opacity="0.9">
		<circle cx="90" cy="200" r="10" />
		<circle cx="120" cy="212" r="8" />
		<circle cx="310" cy="205" r="10" />
		<circle cx="285" cy="218" r="8" />
	</g>
</svg>
