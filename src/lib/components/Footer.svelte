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
		<p class="copyright">
			© {new Date().getFullYear()} PT Sawit Emas Hijau (fiktif) — dibuat dengan satire oleh
			<a href="https://github.com/nyawit-dev" target="_blank" rel="noreferrer">Nyawit Dev</a>.
			Seluruh isi rekaan.
		</p>
	</div>
</footer>

<style>
	footer {
		background: #08130c;
		border-top: 1px solid var(--line);
		padding: 64px 0 32px;
	}
	.footer-grid {
		display: grid;
		grid-template-columns: 1.4fr 1fr 1fr;
		gap: 40px;
	}
	.footer-brand {
		font-size: 1.2rem;
	}
	.footer-grid p {
		color: var(--muted);
		margin-top: 8px;
	}
	.footer-muted {
		font-size: 0.92rem;
	}
	.footer-grid nav {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.footer-grid nav strong {
		margin-bottom: 4px;
		color: var(--gold-2);
	}
	.footer-grid nav a {
		color: var(--muted);
		text-decoration: none;
	}
	.footer-grid nav a:hover {
		color: var(--gold);
	}
	.disclaimer {
		margin-top: 44px;
		background: rgba(232, 185, 35, 0.07);
		border: 1px solid rgba(232, 185, 35, 0.4);
		border-radius: var(--radius);
		padding: 20px 24px;
	}
	.disclaimer strong {
		color: var(--gold-2);
	}
	.disclaimer p {
		margin-top: 8px;
		color: var(--muted);
		font-size: 0.95rem;
	}
	.copyright {
		margin-top: 28px;
		color: var(--muted);
		font-size: 0.88rem;
		text-align: center;
	}
	.copyright a {
		color: var(--gold);
	}
	@media (max-width: 720px) {
		.footer-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
