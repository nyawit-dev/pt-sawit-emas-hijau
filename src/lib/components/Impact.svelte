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

<section id="dampak" style="background: var(--bg-2)">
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
		gap: 22px;
		margin-top: 44px;
	}
	.claim blockquote {
		font-size: 1.2rem;
		font-weight: 700;
		margin: 16px 0;
		color: var(--gold-2);
	}
	.fact {
		border-top: 1px dashed var(--line);
		padding-top: 16px;
		display: grid;
		gap: 10px;
		align-items: start;
	}
	.fact p {
		color: var(--muted);
	}
	.impact-banner {
		margin-top: 36px;
		background: rgba(226, 114, 91, 0.1);
		border: 1px solid rgba(226, 114, 91, 0.4);
		border-radius: var(--radius);
		padding: 22px 26px;
	}
	.impact-banner p {
		color: var(--text);
	}
	@media (max-width: 720px) {
		.claims-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
