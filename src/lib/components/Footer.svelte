<footer>
	<div class="container">
		<div class="footer-grid">
			<div>
				<strong class="footer-brand">PT Sawit Emas Hijau</strong>
				<p>Untung dulu, hutan kemudian.</p>
				<p class="footer-muted">
					Perusahaan sawit fiktif. Tidak terdaftar, tidak beroperasi, dan — syukurlah —
					tidak menebang apa pun.
				</p>
			</div>
			<nav aria-label="Tautan footer">
				<strong>Navigasi</strong>
				<a href="#tentang">Tentang</a>
				<a href="#layanan">Layanan</a>
				<a href="#dampak">Keberlanjutan</a>
				<a href="#galeri">Galeri</a>
			</nav>
			<nav aria-label="Tautan fiktif">
				<strong>Lainnya</strong>
				<a href="#kontak">Kontak</a>
				<a href="#statistik">Angka Kami</a>
				<a href="#testimoni">Testimoni</a>
				<a href="#beranda">Kembali ke Atas</a>
			</nav>
		</div>
		<div class="disclaimer">
			<strong>⚠️ DISCLAIMER SATIRE — BACALAH INI:</strong>
			<p>
				Situs ini adalah karya satire fiktif dari Nyawit Dev. PT Sawit Emas Hijau bukan
				perusahaan sungguhan; seluruh nama, angka, alamat, testimoni, dan klaim di situs ini
				adalah rekaan untuk tujuan kritik sosial dan edukasi tentang kerusakan hutan akibat
				ekspansi sawit. Segala kemiripan dengan perusahaan, orang, atau peristiwa nyata
				adalah kebetulan — atau cerminan yang tidak disengaja. Hutan sungguhan tidak dirugikan
				dalam pembuatan situs ini.
			</p>
		</div>
		<p class="photo-credits">
			Foto: Pok Rie, Dedy Eko, Udaya Jayasiri Gunawardhana, Paolo Rossa & Alisa
			Skripina — via Pexels (lisensi gratis, bebas pakai).
		</p>
		<p class="copyright">
			© {new Date().getFullYear()} PT Sawit Emas Hijau (fiktif) — dibuat dengan satire oleh
			<a href="https://github.com/nyawit-dev" target="_blank" rel="noreferrer">Nyawit Dev</a>.
			Seluruh isi rekaan.
		</p>
	</div>
</footer>

<style>
	footer {
		background: #06130b;
		border-top: 1px solid rgba(233, 224, 186, 0.1);
		padding: 76px 0 36px;
	}
	.footer-grid {
		display: grid;
		grid-template-columns: 1.5fr 1fr 1fr;
		gap: 48px;
	}
	.footer-brand {
		font-size: 1.3rem;
		font-family: var(--font-display);
		letter-spacing: 0.01em;
	}
	.footer-grid p {
		color: var(--muted);
		margin-top: 10px;
		line-height: 1.75;
	}
	.footer-muted {
		font-size: 0.92rem;
	}
	.footer-grid nav {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.footer-grid nav strong {
		margin-bottom: 6px;
		color: var(--gold-2);
		font-size: 0.82rem;
		letter-spacing: 0.16em;
		text-transform: uppercase;
	}
	.footer-grid nav a {
		color: var(--muted);
		text-decoration: none;
		transition: color 0.25s ease, transform 0.25s var(--ease-out);
	}
	.footer-grid nav a:hover {
		color: var(--gold-2);
		transform: translateX(3px);
	}
	.disclaimer {
		margin-top: 52px;
		background: rgba(217, 180, 92, 0.06);
		border: 1px solid rgba(217, 180, 92, 0.38);
		border-radius: var(--radius);
		padding: 24px 28px;
	}
	.disclaimer strong {
		color: var(--gold-2);
		letter-spacing: 0.04em;
	}
	.disclaimer p {
		margin-top: 10px;
		color: var(--muted);
		font-size: 0.95rem;
		line-height: 1.8;
	}
	.copyright {
		margin-top: 32px;
		padding-top: 24px;
		border-top: 1px solid rgba(233, 224, 186, 0.1);
		color: var(--muted);
		font-size: 0.88rem;
		text-align: center;
	}
	.photo-credits {
		margin-top: 20px;
		color: var(--muted);
		font-size: 0.82rem;
		text-align: center;
	}
	.copyright a {
		color: var(--gold);
		text-decoration: none;
	}
	.copyright a:hover {
		color: var(--gold-2);
	}
	@media (max-width: 720px) {
		.footer-grid {
			grid-template-columns: 1fr;
			gap: 36px;
		}
	}
</style>
