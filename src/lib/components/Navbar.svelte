<script lang="ts">
	import { onMount } from 'svelte';

	let scrolled = $state(false);
	let menuOpen = $state(false);

	onMount(() => {
		const onScroll = () => (scrolled = window.scrollY > 24);
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	const links = [
		{ href: '#tentang', label: 'Tentang' },
		{ href: '#layanan', label: 'Layanan' },
		{ href: '#dampak', label: 'Keberlanjutan' },
		{ href: '#galeri', label: 'Galeri' },
		{ href: '#testimoni', label: 'Testimoni' },
		{ href: '#kontak', label: 'Kontak' }
	];
</script>

<header class:scrolled>
	<div class="container nav-inner">
		<a href="#beranda" class="brand" aria-label="PT Sawit Emas Hijau — beranda">
			<span class="brand-mark" aria-hidden="true">
				<svg viewBox="0 0 48 48" width="34" height="34">
					<circle cx="24" cy="24" r="22" fill="#d9b45c" />
					<path d="M24 34 V16 M24 20 Q12 12 8 20 Q18 22 24 20 M24 20 Q36 12 40 20 Q30 22 24 20" stroke="#14301f" stroke-width="2.5" fill="none" stroke-linecap="round" />
					<circle cx="24" cy="36" r="3" fill="#14301f" />
				</svg>
			</span>
			<span class="brand-text">
				<strong>PT Sawit Emas Hijau</strong>
				<small>Untung dulu, hutan kemudian</small>
			</span>
		</a>

		<nav class="desktop-nav" aria-label="Navigasi utama">
			{#each links as link}
				<a href={link.href}>{link.label}</a>
			{/each}
		</nav>

		<a href="#kontak" class="btn btn-gold nav-cta">Hubungi Kami</a>

		<button
			class="menu-btn"
			aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
			aria-expanded={menuOpen}
			onclick={() => (menuOpen = !menuOpen)}
		>
			<span></span><span></span><span></span>
		</button>
	</div>

	{#if menuOpen}
		<nav class="mobile-nav" aria-label="Navigasi seluler">
			{#each links as link}
				<a href={link.href} onclick={() => (menuOpen = false)}>{link.label}</a>
			{/each}
		</nav>
	{/if}
</header>

<style>
	header {
		position: fixed;
		inset: 0 0 auto 0;
		z-index: 50;
		background: linear-gradient(180deg, rgba(15, 42, 28, 0.85), rgba(15, 42, 28, 0.45) 70%, transparent);
		transition:
			background 0.4s var(--ease-out),
			box-shadow 0.4s var(--ease-out),
			border-color 0.4s var(--ease-out);
		border-bottom: 1px solid transparent;
	}
	header.scrolled {
		background: rgba(12, 36, 24, 0.82);
		border-bottom-color: rgba(233, 224, 186, 0.12);
		backdrop-filter: blur(16px) saturate(1.4);
		-webkit-backdrop-filter: blur(16px) saturate(1.4);
		box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
	}
	.nav-inner {
		display: flex;
		align-items: center;
		gap: 28px;
		padding-top: 15px;
		padding-bottom: 15px;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 12px;
		text-decoration: none;
		margin-right: auto;
	}
	.brand-mark {
		display: inline-flex;
		filter: drop-shadow(0 4px 10px rgba(217, 180, 92, 0.35));
	}
	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.2;
	}
	.brand-text strong {
		font-size: 1.05rem;
		font-family: var(--font-display);
		letter-spacing: 0.01em;
	}
	.brand-text small {
		color: var(--gold);
		font-size: 0.72rem;
		letter-spacing: 0.1em;
	}
	.desktop-nav {
		display: flex;
		gap: 26px;
	}
	.desktop-nav a {
		position: relative;
		text-decoration: none;
		font-weight: 600;
		font-size: 0.95rem;
		color: var(--text);
		padding: 4px 0;
		transition: color 0.25s ease;
	}
	.desktop-nav a::after {
		content: '';
		position: absolute;
		left: 0;
		bottom: -2px;
		width: 100%;
		height: 2px;
		border-radius: 2px;
		background: var(--gold);
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.35s var(--ease-out);
	}
	.desktop-nav a:hover {
		color: var(--gold-2);
	}
	.desktop-nav a:hover::after {
		transform: scaleX(1);
	}
	.nav-cta {
		padding: 11px 22px;
		font-size: 0.92rem;
	}
	.menu-btn {
		display: none;
		flex-direction: column;
		gap: 5px;
		background: none;
		border: none;
		cursor: pointer;
		padding: 8px;
	}
	.menu-btn span {
		width: 24px;
		height: 2px;
		background: var(--text);
		display: block;
		border-radius: 2px;
	}
	.mobile-nav {
		display: flex;
		flex-direction: column;
		background: rgba(12, 36, 24, 0.97);
		backdrop-filter: blur(16px);
		border-top: 1px solid var(--line);
		padding: 8px 4%;
	}
	.mobile-nav a {
		padding: 13px 4px;
		text-decoration: none;
		font-weight: 600;
		border-bottom: 1px solid var(--line);
	}
	@media (max-width: 860px) {
		.desktop-nav,
		.nav-cta {
			display: none;
		}
		.menu-btn {
			display: flex;
		}
	}
</style>
