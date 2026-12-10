<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import Counter from '$lib/components/Counter.svelte';

	const stats = [
		{ value: 12400, suffix: ' ha', label: 'Hutan dibuka', note: 'Dan terus bertambah setiap kuartal.' },
		{ value: 0, suffix: '', label: 'Pohon ditanam kembali', note: 'Angka ini sangat konsisten sejak 1998.' },
		{ value: 98, suffix: '%', label: 'Keuntungan untuk direksi', note: 'Sisanya untuk "program sosial" brosur.' },
		{ value: 3700, suffix: '+', label: 'Izin dipercepat', note: 'Rata-rata selesai sebelum AMDAL dibaca.' }
	];
</script>

<section id="statistik" class="stats-section">
	<div class="container">
		<div use:reveal>
			<p class="eyebrow">Angka Bicara</p>
			<h2 class="section-title">Prestasi kami, dalam angka.</h2>
			<p class="section-sub">
				Kami percaya pada transparansi — selama angkanya menguntungkan kami.
			</p>
		</div>
		<div class="stats-grid">
			{#each stats as stat, i}
				<div class="stat card" use:reveal={i * 100}>
					<span class="stat-number">
						<Counter value={stat.value} suffix={stat.suffix} />
					</span>
					<strong class="stat-label">{stat.label}</strong>
					<span class="stat-note">{stat.note}</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.stats-section {
		background: linear-gradient(180deg, var(--bg) 0%, #0a1a10 100%);
	}
	.stats-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 22px;
		margin-top: 44px;
	}
	.stat {
		text-align: center;
		display: flex;
		flex-direction: column;
		gap: 6px;
		align-items: center;
	}
	.stat-number {
		font-size: clamp(2.2rem, 4vw, 3rem);
		font-weight: 900;
		color: var(--gold);
		letter-spacing: -0.03em;
	}
	.stat-label {
		font-size: 1.02rem;
	}
	.stat-note {
		font-size: 0.88rem;
		color: var(--muted);
	}
	@media (max-width: 860px) {
		.stats-grid {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (max-width: 480px) {
		.stats-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
