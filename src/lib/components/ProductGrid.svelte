<script>
	import { products } from '$lib/stores/products.js';

	/** @param {string} url */
	function goToProduct(url) {
		window.open(url, '_blank', 'noopener,noreferrer');
	}

	/**
	 * @param {KeyboardEvent} e
	 * @param {string} url
	 */
	function onKeydown(e, url) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			goToProduct(url);
		}
	}
</script>

<section id="products" class="products">
	<div class="products__head">
		<p class="products__eyebrow">Bagong Ani</p>
		<h2 class="products__title">Mga Bagong Likha</h2>
		<p class="products__sub">
			Apat na piraso, sariwa mula sa mga kamay ng aming mga manghahabi. I-tap ang isang piraso
			upang bisitahin ang tindahan kung saan ito ibinebenta.
		</p>
	</div>

	<div class="products__grid">
		{#each $products as product (product.id)}
			<button
				type="button"
				class="card"
				onclick={() => goToProduct(product.url)}
				onkeydown={(e) => onKeydown(e, product.url)}
				aria-label={`View ${product.name} — opens external shop in a new tab`}
			>
				<span class="card__frame">
					<img src={product.image} alt={product.name} loading="lazy" />
				</span>
				<span class="card__body">
					<span class="card__name">{product.name}</span>
					<span class="card__material">{product.material}</span>
					<span class="card__price">{product.price}</span>
				</span>
			</button>
		{/each}
	</div>
</section>

<style>
	.products {
		padding: clamp(3rem, 8vw, 6rem) clamp(1.5rem, 6vw, 5rem);
		background: var(--bg-paper);
	}

	.products__head {
		max-width: 38rem;
		margin: 0 0 2.75rem;
	}

	.products__eyebrow {
		font-family: var(--font-body);
		text-transform: uppercase;
		letter-spacing: 0.16em;
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--clay-dark);
		margin: 0 0 0.6rem;
	}

	.products__title {
		font-size: clamp(1.8rem, 3.4vw, 2.6rem);
		font-weight: 600;
	}

	.products__sub {
		margin: 0.9rem 0 0;
		color: var(--basket-mid);
	}

	.products__grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.5rem;
	}

	@media (max-width: 900px) {
		.products__grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 540px) {
		.products__grid {
			grid-template-columns: 1fr;
		}
	}

	.card {
		all: unset;
		cursor: pointer;
		display: flex;
		flex-direction: column;
		background: var(--bg-paper-alt);
		border: 1px solid var(--line);
		border-radius: 4px 20px 4px 20px;
		overflow: hidden;
		transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
	}

	.card:hover,
	.card:focus-visible {
		transform: translateY(-4px);
		box-shadow: 0 14px 28px -18px rgba(63, 44, 28, 0.5);
		border-color: var(--clay);
	}

	.card__frame {
		display: block;
		aspect-ratio: 1 / 1;
		overflow: hidden;
		background: var(--basket-deep);
	}

	.card__frame img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.4s ease;
	}

	.card:hover .card__frame img {
		transform: scale(1.06);
	}

	.card__body {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		padding: 1rem 1.1rem 1.3rem;
		text-align: left;
	}

	.card__name {
		font-family: var(--font-display);
		font-size: 1.08rem;
		font-weight: 600;
		color: var(--basket-deep);
	}

	.card__material {
		font-size: 0.85rem;
		color: var(--basket-mid);
	}

	.card__price {
		margin-top: 0.35rem;
		font-weight: 600;
		color: var(--clay-dark);
	}
</style>
