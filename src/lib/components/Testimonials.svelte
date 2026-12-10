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

<section id="testimoni" style="background: var(--bg-2)">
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
		gap: 22px;
		margin-top: 44px;
	}
	.quote-mark {
		font-size: 3.4rem;
		line-height: 0.6;
		color: var(--gold);
		display: block;
		margin-bottom: 14px;
	}
	blockquote {
		margin: 0 0 22px;
		font-size: 1.05rem;
		color: var(--text);
	}
	figcaption {
		display: flex;
		align-items: center;
		gap: 14px;
		border-top: 1px solid var(--line);
		padding-top: 18px;
	}
	.avatar {
		width: 46px;
		height: 46px;
		border-radius: 50%;
		background: var(--gold);
		color: #1a1405;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-weight: 800;
		flex-shrink: 0;
	}
	.who {
		display: flex;
		flex-direction: column;
		line-height: 1.35;
	}
	.who small {
		color: var(--muted);
		font-size: 0.85rem;
	}
	@media (max-width: 860px) {
		.testi-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
