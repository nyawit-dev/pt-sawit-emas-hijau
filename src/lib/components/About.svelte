<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import ForestVsPalm from '$lib/illustrations/ForestVsPalm.svelte';
</script>

<section id="tentang">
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
			<ForestVsPalm className="about-illus" />
			<p class="caption">Kiri: dulu. Kanan: sekarang. Kami menyebutnya "transformasi".</p>
		</div>
	</div>
</section>

<style>
	.about-grid {
		display: grid;
		grid-template-columns: 1.1fr 0.9fr;
		gap: 56px;
		align-items: center;
	}
	.values {
		display: grid;
		gap: 16px;
		margin-top: 32px;
	}
	.value {
		border-left: 3px solid var(--gold);
		padding-left: 18px;
	}
	.value h3 {
		color: var(--gold-2);
		font-size: 1.05rem;
		margin-bottom: 4px;
	}
	.value p {
		color: var(--muted);
	}
	.about-illus {
		width: 100%;
		border-radius: var(--radius);
		border: 1px solid var(--line);
		box-shadow: var(--shadow);
	}
	.caption {
		margin-top: 14px;
		font-size: 0.9rem;
		color: var(--muted);
		font-style: italic;
		text-align: center;
	}
	@media (max-width: 860px) {
		.about-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
