<script lang="ts">
	import { reveal } from '$lib/actions/reveal';

	const services = [
		{
			icon: '🛢️',
			title: 'Minyak Sawit Mentah (CPO)',
			text: 'Kami memproduksi CPO dalam jumlah besar untuk pasar dunia. Setiap tetesnya membawa jejak karbon — tapi tenang, jejak itu tidak masuk laporan keuangan.'
		},
		{
			icon: '🌴',
			title: 'Perkebunan Skala Raksasa',
			text: 'Ratusan ribu hektare sawit monokultur, seragam, dan rapi. Keanekaragaman hayati kami ganti dengan keanekaragaman varian produk turunan sawit.'
		},
		{
			icon: '🚜',
			title: 'Ekspansi Lahan',
			text: 'Lahan baru selalu tersedia — selama masih ada hutan yang belum kami sentuh. Tim ekspansi kami bekerja lebih cepat dari proses perizinan lingkungan.'
		},
		{
			icon: '⚡',
			title: 'Perizinan Kilat',
			text: 'Dokumen kami lengkap, proses kami cepat, dan pertanyaan kami sedikit. Lingkungan? Itu urusan divisi lain yang belum pernah kami bentuk.'
		},
		{
			icon: '🏭',
			title: 'Pengolahan & Pabrik',
			text: 'Pabrik kami beroperasi 24 jam, lengkap dengan cerobong yang rajin berasap. Asapnya kami sebut "uap pembangunan".'
		},
		{
			icon: '📈',
			title: 'Konsultasi Profitabilitas',
			text: 'Kami membantu investor memahami bahwa satu-satunya metrik keberlanjutan yang penting adalah keberlanjutan laba.'
		}
	];
</script>

<section id="layanan" class="section-dark-alt">
	<div class="container">
		<div use:reveal>
			<p class="eyebrow">Layanan & Bisnis</p>
			<h2 class="section-title">Apa yang kami lakukan — dengan bangga.</h2>
			<p class="section-sub">
				Enam lini bisnis kami, semuanya dirancang untuk satu tujuan:
				<strong>memaksimalkan keuntungan</strong> dengan meminimalkan rasa bersalah.
			</p>
		</div>
		<div class="services-grid">
			{#each services as service, i}
				<article class="card" use:reveal={i * 90}>
					<span class="service-icon" aria-hidden="true">{service.icon}</span>
					<h3>{service.title}</h3>
					<p>{service.text}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.services-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 24px;
		margin-top: 52px;
	}
	.service-icon {
		width: 58px;
		height: 58px;
		border-radius: 16px;
		background: rgba(232, 185, 35, 0.12);
		border: 1px solid rgba(232, 185, 35, 0.32);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-size: 1.65rem;
		margin-bottom: 20px;
	}
	.card h3 {
		font-size: 1.18rem;
		margin-bottom: 10px;
	}
	.card p {
		color: var(--muted);
		font-size: 0.98rem;
		line-height: 1.75;
	}
	@media (max-width: 860px) {
		.services-grid {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (max-width: 560px) {
		.services-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
