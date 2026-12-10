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
					<circle cx="24" cy="24" r="22" fill="#e8b923" />
					<path d="M24 34 V16 M24 20 Q12 12 8 20 Q18 22 24 20 M24 20 Q36 12 40 20 Q30 22 24 20" stroke="#0d1f14" stroke-width="2.5" fill="none" stroke-linecap="round" />
					<circle cx="24" cy="36" r="3" fill="#0d1f14" />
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
		background: linear-gradient(180deg, rgba(13, 31, 20, 0.92), rgba(13, 31, 20, 0.55) 70%, transparent);
		transition: background 0.3s ease;
	}
	header.scrolled {
		background: rgba(13, 31, 20, 0.96);
		border-bottom: 1px solid var(--line);
		backdrop-filter: blur(8px);
	}
	.nav-inner {
		display: flex;
		align-items: center;
		gap: 28px;
		padding-top: 16px;
		padding-bottom: 16px;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 12px;
		text-decoration: none;
		margin-right: auto;
	}
	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.2;
	}
	.brand-text strong {
		font-size: 1.05rem;
	}
	.brand-text small {
		color: var(--gold);
		font-size: 0.72rem;
		letter-spacing: 0.08em;
	}
	.desktop-nav {
		display: flex;
		gap: 24px;
	}
	.desktop-nav a {
		text-decoration: none;
		font-weight: 600;
		font-size: 0.95rem;
		color: var(--text);
		transition: color 0.2s ease;
	}
	.desktop-nav a:hover {
		color: var(--gold);
	}
	.nav-cta {
		padding: 10px 20px;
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
	}
	.mobile-nav {
		display: flex;
		flex-direction: column;
		background: rgba(13, 31, 20, 0.98);
		border-top: 1px solid var(--line);
		padding: 8px 4%;
	}
	.mobile-nav a {
		padding: 12px 4px;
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
