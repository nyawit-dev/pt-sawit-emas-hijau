<script lang="ts">
	import { reveal } from '$lib/actions/reveal';

	const claims = [
		{
			claim: '“Kami menanam 1 juta pohon setiap tahun.”',
			fact: 'Yang ditanam adalah 1 juta pohon sawit. Di lahan bekas hutan. Yang ditebang juga oleh kami.'
		},
		{
			claim: '“Kami 100% ramah lingkungan.”',
			fact: 'Ramah terhadap lingkungan kerja direksi: kantor ber-AC, pemandangan kebun dari lantai 40.'
		},
		{
			claim: '“Emisi kami netral.”',
			fact: 'Netral karena kami tidak pernah mengukurnya. Tidak diukur, tidak ada. Itulah sains versi kami.'
		},
		{
			claim: '“Kami memberdayakan masyarakat.”',
			fact: 'Masyarakat diberdayakan untuk menjual lahannya, lalu bekerja di kebun yang dulu milik mereka.'
		},
		{
			claim: '“Sertifikasi keberlanjutan kami lengkap.”',
			fact: 'Sertifikatnya lengkap. Keberlanjutannya yang belum pernah diverifikasi siapa pun.'
		},
		{
			claim: '“Hutan akan pulih sendiri.”',
			fact: 'Dalam 200–300 tahun, jika tidak diganggu. Kami berencana mengganggunya lagi tahun depan.'
		}
	];
</script>

<section id="dampak" class="section-light">
	<div class="container">
		<div use:reveal>
			<p class="eyebrow">Keberlanjutan™</p>
			<h2 class="section-title">"Keberlanjutan" menurut kami.</h2>
			<p class="section-sub">
				Setiap perusahaan besar punya laporan keberlanjutan. Punya kami paling tebal —
				dan paling sedikit isinya. Di bawah ini klaim resmi kami, beserta faktanya.
			</p>
		</div>
		<div class="claims-grid">
			{#each claims as item, i}
				<article class="claim card" use:reveal={i * 90}>
					<span class="tag">Klaim resmi</span>
					<blockquote>{item.claim}</blockquote>
					<div class="fact">
						<span class="tag tag-red">Fakta</span>
						<p>{item.fact}</p>
					</div>
				</article>
			{/each}
		</div>
		<div class="impact-banner" use:reveal>
			<p>
				<strong>Catatan editor:</strong> semua klaim di atas adalah parodi greenwashing.
				Perusahaan sungguhan yang bicara seperti ini biasanya sedang menyembunyikan sesuatu —
				seringkali hutan yang sudah tidak ada.
			</p>
		</div>
	</div>
</section>

<style>
	.claims-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 24px;
		margin-top: 52px;
	}
	.claim {
		display: flex;
		flex-direction: column;
	}
	.claim blockquote {
		font-family: var(--font-display);
		font-size: 1.32rem;
		font-weight: 700;
		line-height: 1.45;
		margin: 18px 0 20px;
		color: var(--ink);
	}
	.fact {
		border-top: 1px dashed rgba(27, 42, 32, 0.22);
		padding-top: 18px;
		margin-top: auto;
		display: grid;
		gap: 12px;
		align-items: start;
	}
	.fact p {
		color: var(--ink-muted);
		line-height: 1.75;
	}
	.impact-banner {
		margin-top: 40px;
		background: rgba(190, 60, 40, 0.07);
		border: 1px solid rgba(190, 60, 40, 0.32);
		border-left: 4px solid #b0402a;
		border-radius: var(--radius);
		padding: 24px 28px;
		box-shadow: var(--shadow-soft);
	}
	.impact-banner p {
		color: var(--ink-soft);
		line-height: 1.75;
	}
	.impact-banner strong {
		color: #8f2f1c;
	}
	@media (max-width: 720px) {
		.claims-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
