<script lang="ts">
	import { onMount } from 'svelte';
	import PalmPlantation from '$lib/illustrations/PalmPlantation.svelte';

	let parallax = $state(0);

	onMount(() => {
		const onScroll = () => {
			parallax = Math.min(60, window.scrollY * 0.18);
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});
</script>

<section id="beranda" class="hero">
	<div class="hero-glow" aria-hidden="true"></div>
	<div class="container hero-grid">
		<div class="hero-copy">
			<p class="tag"><span class="blink" aria-hidden="true">●</span> Situs satire — perusahaan fiktif</p>
			<h1>
				Untung dulu,<br />
				<span class="gold">hutan kemudian.</span>
			</h1>
			<p class="hero-lede">
				PT Sawit Emas Hijau mengubah hutan menjadi angka. Kami menanam sawit, memanen
				keuntungan, dan membiarkan alam mengurus dirinya sendiri — karena alam kan tidak
				punya kuasa hukum.
			</p>
			<div class="hero-cta">
				<a href="#layanan" class="btn btn-gold">Lihat Keuntungan Kami ↓</a>
				<a href="#dampak" class="btn btn-ghost">Baca "Keberlanjutan" Kami</a>
			</div>
			<p class="hero-note">
				* Seluruh isi situs ini rekaan dan satire. Bukan perusahaan sungguhan.
			</p>
		</div>
		<div class="hero-art" style="transform: translateY({parallax}px)">
			<PalmPlantation className="hero-illus" />
			<div class="hero-badge float-y">
				<strong>Sejak 1998</strong>
				<span>27 tahun membuka lahan</span>
			</div>
		</div>
	</div>
	<div class="marquee" aria-hidden="true">
		<div class="marquee-track">
			{#each Array(2) as _}
				<span>CPO NAIK ✦ LAHAN DIBUKA ✦ IZIN DIPERCEPAT ✦ HUTAN JADI ANGKA ✦ KEUNTUNGAN DIREKSI ✦&nbsp;</span>
			{/each}
		</div>
	</div>
</section>

<style>
	.hero {
		padding: 168px 0 0;
		overflow: hidden;
	}
	.hero-glow {
		position: absolute;
		inset: -10% -20% auto;
		height: 560px;
		background: radial-gradient(ellipse at 70% 0%, rgba(232, 185, 35, 0.22), transparent 60%),
			radial-gradient(ellipse at 20% 20%, rgba(127, 176, 105, 0.18), transparent 55%);
		pointer-events: none;
	}
	.hero-grid {
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
		gap: 56px;
		align-items: center;
		position: relative;
	}
	.hero-copy h1 {
		font-size: clamp(2.6rem, 6vw, 4.4rem);
		font-weight: 900;
		margin: 18px 0 20px;
	}
	.hero-copy h1 .gold {
		color: var(--gold);
	}
	.hero-lede {
		font-size: 1.15rem;
		color: var(--muted);
		max-width: 540px;
	}
	.hero-cta {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
		margin: 30px 0 18px;
	}
	.hero-note {
		font-size: 0.85rem;
		color: var(--muted);
		font-style: italic;
	}
	.hero-art {
		position: relative;
		transition: transform 0.1s linear;
	}
	.hero-illus {
		width: 100%;
		border-radius: 24px;
		border: 1px solid var(--line);
		box-shadow: var(--shadow);
		background: #122419;
	}
	.hero-badge {
		position: absolute;
		left: -14px;
		bottom: 24px;
		background: var(--gold);
		color: #1a1405;
		border-radius: 14px;
		padding: 12px 18px;
		box-shadow: var(--shadow);
		display: flex;
		flex-direction: column;
		line-height: 1.3;
	}
	.hero-badge strong {
		font-size: 1.15rem;
	}
	.hero-badge span {
		font-size: 0.82rem;
	}
	.marquee {
		margin-top: 72px;
		border-top: 1px solid var(--line);
		border-bottom: 1px solid var(--line);
		padding: 14px 0;
		overflow: hidden;
		background: rgba(232, 185, 35, 0.06);
	}
	.marquee-track span {
		font-weight: 800;
		letter-spacing: 0.14em;
		font-size: 0.9rem;
		color: var(--gold);
		white-space: nowrap;
	}
	@media (max-width: 860px) {
		.hero {
			padding-top: 128px;
		}
		.hero-grid {
			grid-template-columns: 1fr;
			gap: 40px;
		}
		.hero-badge {
			left: 8px;
		}
	}
</style>
