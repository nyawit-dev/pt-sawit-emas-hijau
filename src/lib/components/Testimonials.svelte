<script lang="ts">
	import { reveal } from '$lib/actions/reveal';

	const testimonials = [
		{
			quote:
				'Saya tidak pernah melihat hutan sebagai hutan. Saya melihatnya sebagai laporan laba yang belum dipanen.',
			name: 'Bpk. H. Untung Terus',
			role: 'Direktur Utama (fiktif)',
			initials: 'UT'
		},
		{
			quote:
				'Investasi terbaik saya tahun ini. Dividen naik, hutan turun. Keduanya bergerak ke arah yang saya suka.',
			name: 'Ibu Laba Bersih',
			role: 'Investor (fiktif)',
			initials: 'LB'
		},
		{
			quote:
				'Dulu saya punya kebun karet warisan keluarga. Sekarang saya punya gaji bulanan dan kenangan. Terima kasih, Pak.',
			name: 'Pak Sabar Menanti',
			role: 'Mantan pemilik lahan (fiktif)',
			initials: 'SM'
		}
	];
</script>

<section id="testimoni" class="section-light">
	<div class="container">
		<div use:reveal>
			<p class="eyebrow">Testimoni</p>
			<h2 class="section-title">Kata mereka tentang kami.</h2>
			<p class="section-sub">
				Semua testimoni di bawah ini fiktif — seperti perusahaannya.
			</p>
		</div>
		<div class="testi-grid">
			{#each testimonials as t, i}
				<figure class="card" use:reveal={i * 110}>
					<span class="quote-mark" aria-hidden="true">“</span>
					<blockquote>{t.quote}</blockquote>
					<figcaption>
						<span class="avatar" aria-hidden="true">{t.initials}</span>
						<span class="who">
							<strong>{t.name}</strong>
							<small>{t.role}</small>
						</span>
					</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>

<style>
	.testi-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 24px;
		margin-top: 52px;
	}
	.testi-grid .card {
		display: flex;
		flex-direction: column;
	}
	.quote-mark {
		font-family: var(--font-display);
		font-size: 4rem;
		line-height: 0.5;
		color: var(--gold);
		display: block;
		margin-bottom: 20px;
	}
	blockquote {
		margin: 0 0 24px;
		font-family: var(--font-display);
		font-size: 1.14rem;
		line-height: 1.65;
		color: var(--ink-soft);
	}
	figcaption {
		display: flex;
		align-items: center;
		gap: 14px;
		border-top: 1px solid rgba(27, 42, 32, 0.12);
		padding-top: 20px;
		margin-top: auto;
	}
	.avatar {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		background: var(--gold-grad);
		color: #241a02;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-weight: 800;
		flex-shrink: 0;
		box-shadow: 0 0 0 3px rgba(232, 185, 35, 0.25);
	}
	.who {
		display: flex;
		flex-direction: column;
		line-height: 1.4;
	}
	.who strong {
		color: var(--ink);
	}
	.who small {
		color: var(--ink-muted);
		font-size: 0.85rem;
	}
	@media (max-width: 860px) {
		.testi-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
