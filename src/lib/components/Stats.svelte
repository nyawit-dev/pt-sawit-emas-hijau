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

<section id="statistik" class="stats-band">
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
	.stats-band {
		background:
			radial-gradient(700px 300px at 15% 0%, rgba(255, 255, 255, 0.22), transparent 60%),
			linear-gradient(135deg, #e3c878 0%, #c9a44a 55%, #bd9a3e 100%);
		color: var(--ink);
	}
	.stats-band .eyebrow {
		color: #6d5200;
	}
	.stats-band .eyebrow::before {
		background: #6d5200;
	}
	.stats-band .section-sub {
		color: rgba(27, 42, 32, 0.72);
	}
	.stats-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 0;
		margin-top: 56px;
		background: rgba(255, 255, 255, 0.22);
		border: 1px solid rgba(27, 42, 32, 0.14);
		border-radius: var(--radius-lg);
		box-shadow: 0 20px 44px rgba(90, 62, 0, 0.22);
		overflow: hidden;
	}
	.stat {
		text-align: center;
		display: flex;
		flex-direction: column;
		gap: 8px;
		align-items: center;
		padding: 38px 22px;
		background: transparent;
		border: none;
		border-radius: 0;
		box-shadow: none;
	}
	.stat + .stat {
		border-left: 1px solid rgba(27, 42, 32, 0.14);
	}
	.stat:hover {
		transform: none;
		box-shadow: none;
		background: rgba(255, 255, 255, 0.14);
	}
	.stat-number {
		font-family: var(--font-display);
		font-size: clamp(2.4rem, 4.4vw, 3.4rem);
		font-weight: 700;
		color: #12240f;
		letter-spacing: -0.02em;
		line-height: 1;
	}
	.stat-label {
		font-size: 1.04rem;
		color: var(--ink);
	}
	.stat-note {
		font-size: 0.88rem;
		color: rgba(27, 42, 32, 0.66);
		line-height: 1.6;
	}
	@media (max-width: 860px) {
		.stats-grid {
			grid-template-columns: 1fr 1fr;
		}
		.stat:nth-child(3) {
			border-left: none;
		}
		.stat:nth-child(n + 3) {
			border-top: 1px solid rgba(27, 42, 32, 0.14);
		}
	}
	@media (max-width: 480px) {
		.stats-grid {
			grid-template-columns: 1fr;
		}
		.stat + .stat {
			border-left: none;
			border-top: 1px solid rgba(27, 42, 32, 0.14);
		}
	}
</style>
