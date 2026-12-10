<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import { base } from '$app/paths';

	const items = [
		{
			src: '/images/buldoser.jpg',
			alt: 'Buldoser bekerja di lahan berdebu dengan pepohonan di latar belakang',
			title: 'Tim Ekspansi',
			text: 'Buldoser kami tidak pernah libur. Hutan tidak pernah sempat tumbuh kembali.'
		},
		{
			src: '/images/pabrik-asap.jpg',
			alt: 'Pabrik dengan cerobong mengeluarkan asap ke langit biru',
			title: 'Pabrik Kami',
			text: 'Beroperasi 24 jam. Cerobongnya rajin, langitnya yang lelah.'
		},
		{
			src: '/images/transformasi-lahan.jpg',
			alt: 'Kebun kelapa sawit luas dilihat dari udara, dengan rumah-rumah desa di sekitarnya',
			title: 'Transformasi Lahan',
			text: 'Dari hutan menjadi kebun dalam waktu singkat. Kami menyebutnya efisiensi.'
		},
		{
			src: '/images/tandan-buah-segar.jpg',
			alt: 'Tandan buah sawit berwarna oranye di antara dedaunan hijau',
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
				Seluruh foto di situs ini adalah foto asli dari Pexels. Tidak ada hutan yang
				dirugikan dalam pembuatan situs ini — tidak seperti operasi kami.
			</p>
		</div>
		<div class="gallery-grid">
			{#each items as item, i}
				<figure class="card gallery-card" use:reveal={i * 100}>
					<img
						src="{base}{item.src}"
						alt={item.alt}
						class="gallery-illus"
						loading="lazy"
					/>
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
		gap: 24px;
		margin-top: 52px;
	}
	.gallery-card {
		padding: 0;
		overflow: hidden;
	}
	.gallery-card .gallery-illus {
		display: block;
		width: 100%;
		aspect-ratio: 5 / 3;
		object-fit: cover;
		border-bottom: 1px solid var(--line);
		transition: transform 0.8s var(--ease-out);
	}
	.gallery-card:hover .gallery-illus {
		transform: scale(1.045);
	}
	.gallery-card figcaption {
		padding: 24px 28px 28px;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.gallery-card figcaption strong {
		font-size: 1.15rem;
		font-family: var(--font-display);
	}
	.gallery-card figcaption span {
		color: var(--muted);
		font-size: 0.96rem;
		line-height: 1.7;
	}
	@media (max-width: 720px) {
		.gallery-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
