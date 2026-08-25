<script>
	// Drop your own footage at static/hero-weaving.mp4 and a still frame at
	// static/hero-poster.jpg — the <video> below points to those paths.
</script>

<section class="hero">
	<video class="hero__video" autoplay muted loop playsinline poster="/hero-poster.jpg">
		<source src="/handi.mp4" type="video/mp4" />
	</video>
	<div class="hero__scrim"></div>

	<svg class="hero__weave" viewBox="0 0 1200 24" preserveAspectRatio="none" aria-hidden="true">
		<pattern id="weave" width="48" height="24" patternUnits="userSpaceOnUse">
			<path d="M0 12 Q12 0 24 12 T48 12" stroke="var(--bg-paper)" stroke-width="3" fill="none" />
		</pattern>
		<rect width="1200" height="24" fill="url(#weave)" />
	</svg>

	<div class="hero__content">
		<p class="hero__eyebrow">Isang buslo, maraming pangarap</p>
		<h1 class="hero__title">Buslo ng Pagasa Handicrafts</h1>
		<p class="hero__desc">
			Buslo ng Pag-asa is inspired by the "buslo," a traditional fruit-picking basket symbolizing
			resourcefulness, resilience, and hope.
		</p>
		<a class="hero__cta" href="#products">Tingnan ang mga bagong likha ↓</a>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: 100svh;
		display: grid;
		place-items: end start;
		overflow: hidden;
		background: var(--basket-deep);
	}

	.hero__video {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: saturate(0.9) contrast(1.02);
	}

	.hero__scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			180deg,
			rgba(63, 44, 28, 0.55) 0%,
			rgba(63, 44, 28, 0.35) 35%,
			rgba(63, 44, 28, 0.85) 100%
		);
	}

	.hero__weave {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 24px;
		width: 100%;
		z-index: 2;
	}

	.hero__content {
		position: relative;
		z-index: 1;
		color: var(--bg-paper);
		padding: 3rem clamp(1.5rem, 6vw, 5rem) 5rem;
		max-width: 46rem;
	}

	.hero__eyebrow {
		font-family: var(--font-body);
		text-transform: uppercase;
		letter-spacing: 0.16em;
		font-size: 0.78rem;
		font-weight: 600;
		color: #e4c9a0;
		margin: 0 0 1rem;
	}

	.hero__title {
		font-size: clamp(2.4rem, 6vw, 4.6rem);
		font-weight: 600;
		font-optical-sizing: auto;
		letter-spacing: -0.01em;
	}

	.hero__desc {
		margin: 1.5rem 0 0;
		font-size: clamp(1rem, 1.6vw, 1.15rem);
		max-width: 34rem;
		color: #f1e8d8;
	}

	.hero__cta {
		display: inline-block;
		margin-top: 2.25rem;
		text-decoration: none;
		font-weight: 600;
		font-size: 0.95rem;
		color: var(--basket-deep);
		background: var(--bg-paper);
		padding: 0.75rem 1.5rem;
		border-radius: 2px 12px 2px 12px;
		transition: transform 0.2s ease, background 0.2s ease;
	}

	.hero__cta:hover {
		background: var(--clay);
		color: var(--bg-paper);
		transform: translateY(-2px);
	}
</style>
