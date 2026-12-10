<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import { base } from '$app/paths';
</script>

<section id="tentang" class="section-light">
	<div class="container about-grid">
		<div use:reveal>
			<p class="eyebrow">Tentang Kami</p>
			<h2 class="section-title">Dari hutan lebat menjadi laporan laba yang lebat.</h2>
			<p class="section-sub">
				Berdiri tahun <strong>1998</strong>, PT Sawit Emas Hijau adalah perusahaan perkebunan
				kelapa sawit fiktif yang percaya pada satu prinsip sederhana: <strong
					>pohon yang berdiri tidak menghasilkan dividen</strong
				>. Maka kami tebang, kami tanam sawit, kami panen — dan kami ulangi di lahan
				berikutnya.
			</p>
			<div class="values">
				<div class="value">
					<h3>Visi</h3>
					<p>Menjadi perusahaan sawit paling menguntungkan di muka bumi, berapa pun hutannya.</p>
				</div>
				<div class="value">
					<h3>Misi</h3>
					<p>
						Membuka lahan secepat mungkin, memangkas biaya lingkungan seminimal mungkin, dan
						menyebut semuanya "pembangunan".
					</p>
				</div>
				<div class="value">
					<h3>Nilai</h3>
					<p>Keuntungan di atas segalanya. Hutan boleh menunggu — pemegang saham tidak.</p>
				</div>
			</div>
		</div>
		<div class="about-art" use:reveal={150}>
			<img
				src="{base}/images/hutan-vs-sawit.jpg"
				alt="Hutan tropis yang berbatasan langsung dengan kebun kelapa sawit"
				class="about-illus"
				loading="lazy"
			/>
			<p class="caption">Kiri: dulu. Kanan: sekarang. Kami menyebutnya "transformasi".</p>
		</div>
	</div>
</section>

<style>
	.about-grid {
		display: grid;
		grid-template-columns: 1.08fr 0.92fr;
		gap: 64px;
		align-items: center;
	}
	.values {
		display: grid;
		gap: 14px;
		margin-top: 36px;
	}
	.value {
		background: #fffdf7;
		border: 1px solid rgba(27, 42, 32, 0.09);
		border-left: 3px solid var(--gold);
		border-radius: 16px;
		padding: 20px 22px;
		box-shadow: 0 8px 22px rgba(27, 42, 32, 0.06);
		transition:
			transform 0.4s var(--ease-out),
			box-shadow 0.4s var(--ease-out);
	}
	.value:hover {
		transform: translateY(-3px);
		box-shadow: 0 16px 34px rgba(27, 42, 32, 0.12);
	}
	.value h3 {
		color: var(--ink);
		font-size: 1.08rem;
		margin-bottom: 5px;
	}
	.value p {
		color: var(--ink-muted);
		font-size: 0.98rem;
		line-height: 1.7;
	}
	.about-art {
		position: relative;
	}
	.about-art::before {
		content: '';
		position: absolute;
		inset: -14px 14px 14px -14px;
		border: 1.5px solid rgba(138, 109, 31, 0.35);
		border-radius: 28px;
		pointer-events: none;
	}
	.about-illus {
		position: relative;
		display: block;
		width: 100%;
		aspect-ratio: 3 / 2;
		object-fit: cover;
		border-radius: var(--radius-lg);
		box-shadow: 0 24px 54px rgba(27, 42, 32, 0.28);
	}
	.caption {
		margin-top: 18px;
		font-size: 0.9rem;
		color: var(--ink-muted);
		font-style: italic;
		text-align: center;
	}
	@media (max-width: 860px) {
		.about-grid {
			grid-template-columns: 1fr;
			gap: 48px;
		}
	}
</style>
