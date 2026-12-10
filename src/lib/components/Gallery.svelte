<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import Bulldozer from '$lib/illustrations/Bulldozer.svelte';
	import FactorySmoke from '$lib/illustrations/FactorySmoke.svelte';
	import ForestVsPalm from '$lib/illustrations/ForestVsPalm.svelte';
	import MoneyTree from '$lib/illustrations/MoneyTree.svelte';

	const items = [
		{
			component: Bulldozer,
			title: 'Tim Ekspansi',
			text: 'Buldoser kami tidak pernah libur. Hutan tidak pernah sempat tumbuh kembali.'
		},
		{
			component: FactorySmoke,
			title: 'Pabrik Kami',
			text: 'Beroperasi 24 jam. Cerobongnya rajin, langitnya yang lelah.'
		},
		{
			component: ForestVsPalm,
			title: 'Transformasi Lahan',
			text: 'Dari hutan menjadi kebun dalam waktu singkat. Kami menyebutnya efisiensi.'
		},
		{
			component: MoneyTree,
			title: 'Pohon Uang',
			text: 'Satu-satunya pohon yang benar-benar kami rawat sampai berbuah.'
		}
	];
</script>

<section id="galeri">
	<div class="container">
		<div use:reveal>
			<p class="eyebrow">Galeri</p>
			<h2 class="section-title">Dokumentasi "kemajuan" kami.</h2>
			<p class="section-sub">
				Seluruh ilustrasi digambar khusus untuk situs ini. Tidak ada hutan yang dirugikan
				dalam pembuatan gambar-gambar ini — tidak seperti operasi kami.
			</p>
		</div>
		<div class="gallery-grid">
			{#each items as item, i}
				<figure class="card gallery-card" use:reveal={i * 100}>
					<svelte:component this={item.component} className="gallery-illus" />
					<figcaption>
						<strong>{item.title}</strong>
						<span>{item.text}</span>
					</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>

<style>
	.gallery-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 22px;
		margin-top: 44px;
	}
	.gallery-card {
		padding: 0;
		overflow: hidden;
	}
	.gallery-card :global(.gallery-illus) {
		width: 100%;
		background: #122419;
		border-bottom: 1px solid var(--line);
	}
	.gallery-card figcaption {
		padding: 20px 24px 24px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
	.gallery-card figcaption strong {
		font-size: 1.1rem;
	}
	.gallery-card figcaption span {
		color: var(--muted);
		font-size: 0.95rem;
	}
	@media (max-width: 720px) {
		.gallery-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
