/**
 * Action `reveal`: animasi masuk saat elemen terlihat di viewport.
 * Menggunakan IntersectionObserver; elemen mendapat class `visible`
 * sekali saja, lalu observer dilepas. Aman untuk SSR/prerender karena
 * hanya berjalan di browser (onMount tidak diperlukan: action hanya
 * dipanggil di client).
 */
export function reveal(node: HTMLElement, delay = 0) {
	node.classList.add('reveal');
	if (delay > 0) {
		node.style.transitionDelay = `${delay}ms`;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.classList.add('visible');
					observer.disconnect();
				}
			}
		},
		{ threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
