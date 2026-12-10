<script lang="ts">
	import { onMount } from 'svelte';
	import { base } from '$app/paths';

	let parallax = $state(0);

	onMount(() => {
		const onScroll = () => {
			parallax = Math.min(24, window.scrollY * 0.06);
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});
</script>

<section id="beranda" class="hero">
	<div class="hero-glow" aria-hidden="true"></div>
	<div class="hero-pattern" aria-hidden="true"></div>
	<div class="container hero-grid">
		<div class="hero-copy">
			<p class="tag"><span class="breathe" aria-hidden="true">●</span> Situs satire — perusahaan fiktif</p>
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
			<div class="hero-frame">
				<img
					src="{base}/images/hero-perkebunan.jpg"
					alt="Perkebunan kelapa sawit luas dilihat dari udara, di samping jalan desa"
					class="hero-illus"
					fetchpriority="high"
				/>
			</div>
			<div class="hero-badge drift-soft">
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
		padding: 176px 0 0;
		overflow: hidden;
		background:
			radial-gradient(1000px 520px at 85% -10%, rgba(217, 180, 92, 0.14), transparent 60%),
			radial-gradient(800px 500px at 8% 30%, rgba(74, 222, 128, 0.07), transparent 55%),
			linear-gradient(180deg, #0f2a1c 0%, #123522 100%);
	}
	.hero-glow {
		position: absolute;
		inset: -10% -20% auto;
		height: 560px;
		background: radial-gradient(ellipse at 70% 0%, rgba(217, 180, 92, 0.2), transparent 60%),
			radial-gradient(ellipse at 20% 20%, rgba(143, 191, 125, 0.16), transparent 55%);
		pointer-events: none;
	}
	.hero-pattern {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(rgba(238, 243, 234, 0.055) 1px, transparent 1px);
		background-size: 26px 26px;
		mask-image: linear-gradient(180deg, black 0%, transparent 75%);
		pointer-events: none;
	}
	.hero-grid {
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
		gap: 64px;
		align-items: center;
		position: relative;
	}
	.hero-copy h1 {
		font-size: clamp(3rem, 6.8vw, 5.2rem);
		font-weight: 700;
		line-height: 1.02;
		margin: 22px 0 24px;
		letter-spacing: -0.015em;
	}
	.hero-copy h1 .gold {
		background: linear-gradient(115deg, #ecd28a 0%, #d9b45c 45%, #bd9a3e 100%);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
		font-style: italic;
	}
	.hero-lede {
		font-size: 1.18rem;
		line-height: 1.8;
		color: var(--muted);
		max-width: 540px;
	}
	.hero-cta {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
		margin: 34px 0 20px;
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
	.hero-frame {
		padding: 1.5px;
		border-radius: 28px;
		background: linear-gradient(150deg, rgba(236, 210, 138, 0.75), rgba(217, 180, 92, 0.12) 35%, rgba(143, 191, 125, 0.45));
		box-shadow: 0 30px 70px rgba(0, 0, 0, 0.5);
	}
	.hero-illus {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		border-radius: 26.5px;
		background: #16301f;
	}
	.hero-badge {
		position: absolute;
		left: -18px;
		bottom: 28px;
		background: rgba(15, 42, 28, 0.82);
		backdrop-filter: blur(10px);
		color: var(--text);
		border: 1px solid rgba(217, 180, 92, 0.45);
		border-radius: 16px;
		padding: 13px 20px;
		box-shadow: 0 18px 40px rgba(0, 0, 0, 0.5);
		display: flex;
		flex-direction: column;
		line-height: 1.35;
	}
	.hero-badge strong {
		font-size: 1.15rem;
		color: var(--gold-2);
		font-family: var(--font-display);
		letter-spacing: 0.01em;
	}
	.hero-badge span {
		font-size: 0.82rem;
		color: var(--muted);
	}
	.marquee {
		margin-top: 84px;
		padding: 15px 0;
		overflow: hidden;
		background: var(--gold-grad);
		position: relative;
	}
	.marquee-track span {
		font-weight: 800;
		letter-spacing: 0.16em;
		font-size: 0.88rem;
		color: #241a02;
		white-space: nowrap;
	}
	@media (max-width: 860px) {
		.hero {
			padding-top: 132px;
		}
		.hero-grid {
			grid-template-columns: 1fr;
			gap: 48px;
		}
		.hero-badge {
			left: 10px;
		}
		.marquee {
			margin-top: 64px;
		}
	}
	@media (max-width: 420px) {
		.hero-cta .btn {
			width: 100%;
		}
	}
</style>
