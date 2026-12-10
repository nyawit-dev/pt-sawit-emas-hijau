<script lang="ts">
	import Navbar from '$lib/components/Navbar.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import About from '$lib/components/About.svelte';
	import Services from '$lib/components/Services.svelte';
	import Stats from '$lib/components/Stats.svelte';
	import Impact from '$lib/components/Impact.svelte';
	import Gallery from '$lib/components/Gallery.svelte';
	import Testimonials from '$lib/components/Testimonials.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>PT Sawit Emas Hijau — Untung dulu, hutan kemudian | Situs Satire</title>
	<meta
		name="description"
		content="Company profile satire fiktif PT Sawit Emas Hijau: perusahaan sawit yang hanya mementingkan keuntungan. Seluruh isi rekaan."
	/>
</svelte:head>

<Navbar />
<main>
	<Hero />
	<About />
	<Services />
	<Stats />
	<Impact />
	<Gallery />
	<Testimonials />
	<Contact />
</main>
<Footer />
