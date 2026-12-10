<script lang="ts">
	import { reveal } from '$lib/actions/reveal';

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let sent = $state(false);

	function submit(event: SubmitEvent) {
		event.preventDefault();
		// Situs statis fiktif: tidak ada backend. Simulasikan pengiriman.
		sent = true;
	}
</script>

<section id="kontak">
	<div class="container contact-grid">
		<div use:reveal>
			<p class="eyebrow">Kontak</p>
			<h2 class="section-title">Hubungi kami — kalau berani.</h2>
			<p class="section-sub">
				Kantor kami terbuka untuk investor, pemasok, dan siapa pun yang tidak menanyakan
				soal hutan. Pertanyaan soal hutan akan kami teruskan ke divisi yang tidak ada.
			</p>
			<ul class="contact-list">
				<li>
					<strong>Kantor Pusat (fiktif)</strong>
					<span>Jl. Lahan Gambut No. 404, Kalimantan Fiktif, Indonesia</span>
				</li>
				<li>
					<strong>Telepon</strong>
					<span>+62 800-000-404 (tidak pernah diangkat aktivis)</span>
				</li>
				<li>
					<strong>Email</strong>
					<span>halo@sawitemashijau.fiktif</span>
				</li>
				<li>
					<strong>Jam kerja</strong>
					<span>Senin–Sabtu, 08.00–17.00. Hutan bekerja 24 jam untuk kami.</span>
				</li>
			</ul>
		</div>
		<form class="card contact-form" use:reveal={150} onsubmit={submit}>
			{#if sent}
				<div class="sent-box">
					<span class="sent-icon" aria-hidden="true">✓</span>
					<h3>Pesan terkirim!*</h3>
					<p>
						*Ke kotak masuk fiktif kami. Tidak ada yang akan membalas, karena kami tidak
						benar-benar ada.
					</p>
					<button
						type="button"
						class="btn btn-ghost"
						onclick={() => {
							sent = false;
							name = '';
							email = '';
							message = '';
						}}>Kirim pesan lain</button
					>
				</div>
			{:else}
				<label>
					Nama
					<input type="text" bind:value={name} required placeholder="Nama Anda" />
				</label>
				<label>
					Email
					<input type="email" bind:value={email} required placeholder="email@contoh.id" />
				</label>
				<label>
					Pesan
					<textarea
						bind:value={message}
						required
						rows="4"
						placeholder="Tulis pesan Anda… (mis. “Tolong jangan tebang hutan saya”)"
					></textarea>
				</label>
				<button type="submit" class="btn btn-gold">Kirim Pesan</button>
				<p class="form-note">Formulir ini fiktif dan tidak mengirim data ke mana pun.</p>
			{/if}
		</form>
	</div>
</section>

<style>
	.contact-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 64px;
		align-items: start;
	}
	.contact-list {
		list-style: none;
		margin: 34px 0 0;
		padding: 0;
		display: grid;
		gap: 20px;
	}
	.contact-list li {
		display: flex;
		flex-direction: column;
		gap: 3px;
		border-left: 3px solid var(--gold);
		padding-left: 18px;
	}
	.contact-list strong {
		font-size: 1rem;
	}
	.contact-list span {
		color: var(--muted);
		line-height: 1.7;
	}
	.contact-form {
		display: grid;
		gap: 18px;
		padding: 34px;
	}
	.contact-form label {
		display: grid;
		gap: 7px;
		font-weight: 600;
		font-size: 0.95rem;
	}
	.contact-form input,
	.contact-form textarea {
		background: rgba(255, 255, 255, 0.04);
		border: 1px solid var(--line-strong);
		border-radius: 12px;
		padding: 13px 16px;
		color: var(--text);
		font: inherit;
		font-weight: 400;
		resize: vertical;
		transition:
			border-color 0.3s ease,
			box-shadow 0.3s ease,
			background 0.3s ease;
	}
	.contact-form input::placeholder,
	.contact-form textarea::placeholder {
		color: rgba(169, 187, 174, 0.65);
	}
	.contact-form input:focus,
	.contact-form textarea:focus {
		outline: none;
		border-color: var(--gold);
		background: rgba(232, 185, 35, 0.05);
		box-shadow: 0 0 0 4px rgba(232, 185, 35, 0.16);
	}
	.form-note {
		font-size: 0.85rem;
		color: var(--muted);
		font-style: italic;
	}
	.sent-box {
		display: grid;
		gap: 12px;
		justify-items: start;
		padding: 16px 0;
	}
	.sent-box h3 {
		font-family: var(--font-display);
		font-size: 1.5rem;
	}
	.sent-box p {
		color: var(--muted);
		line-height: 1.75;
	}
	.sent-icon {
		width: 56px;
		height: 56px;
		border-radius: 50%;
		background: var(--gold-grad);
		color: #241a02;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-size: 1.7rem;
		font-weight: 800;
		box-shadow: 0 10px 24px rgba(217, 165, 20, 0.4);
	}
	@media (max-width: 860px) {
		.contact-grid {
			grid-template-columns: 1fr;
			gap: 48px;
		}
	}
</style>
