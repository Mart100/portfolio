<script lang="ts">
	const blogUrl = 'https://pathtoairesearcher.pages.dev/';
	const experimentUrl = `${blogUrl}mork3.1/`;

	// Curated highlights from the research blog. Keep these in newest-first order.
	const articles = [
		{
			title: 'Mork-3.1',
			date: '2026-12-21',
			dateLabel: 'Dec 21, 2026',
			description: 'Controlled ablations, Muon and reinforcement learning.',
			url: experimentUrl
		},
		{
			title: 'Mork-3',
			date: '2026-10-29',
			dateLabel: 'Oct 29, 2026',
			description: 'Scaling up to 219M parameters.',
			url: `${blogUrl}mork3/`
		},
		{
			title: 'Mork-2',
			date: '2026-10-20',
			dateLabel: 'Oct 20, 2026',
			description: 'Learning Python and building a larger model.',
			url: `${blogUrl}mork2/`
		}
	];

	// Published Mork-3.1 sandbox progression (33M parameters, 5,000 steps per experiment).
	// These are successive experiment results, not points on a single training run.
	const experiments = [
		{ label: 'AdamW', value: 3.017 },
		{ label: 'LR 1.2e-3', value: 3.0008 },
		{ label: 'Beta2 0.99', value: 2.9876 },
		{ label: 'Muon', value: 2.9021 },
		{ label: 'Embed LR', value: 2.8942 }
	];
	const ticks = [3.025, 3.0, 2.975, 2.95, 2.925, 2.9, 2.875];
	const x = (index: number) => 72 + (index * 432) / (experiments.length - 1);
	const y = (value: number) => 27 + ((3.025 - value) / 0.15) * 150;
	const points = experiments.map(({ value }, index) => `${x(index)},${y(value)}`).join(' ');
</script>

<section id="research" class="border-t border-white/5 px-6 py-16 md:py-32">
	<div class="mx-auto max-w-7xl">
		<div class="mb-10 space-y-6 md:mb-16">
			<div class="flex items-center gap-3">
				<div class="h-px w-8 bg-emerald-400/50"></div>
				<span class="text-[10px] font-bold tracking-[0.3em] text-emerald-400 uppercase">
					Independent Research
				</span>
			</div>
			<h2 class="text-4xl font-medium tracking-tight text-white md:text-5xl">
				AI <span class="text-gray-500 italic">Research.</span>
			</h2>
		</div>

		<div
			class="grid items-center gap-6 rounded-[32px] border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm md:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 lg:p-10"
		>
			<div class="min-w-0 space-y-5">
				<p class="text-[10px] font-bold tracking-[0.25em] text-emerald-400 uppercase">
					Path to AI Researcher
				</p>
				<h3 class="text-2xl font-medium tracking-tight text-white md:text-4xl">
					Building language models from scratch.
				</h3>
				<p class="max-w-lg text-base leading-relaxed text-gray-400 md:text-lg">
					Exploring how AI learns through controlled experiments, building small models, and
					documenting the journey.
				</p>
				<a
					href={blogUrl}
					target="_blank"
					rel="external noopener noreferrer"
					class="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-[10px] font-bold tracking-[0.2em] text-black uppercase transition-all hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 active:scale-95"
				>
					Read the blog
					<span aria-hidden="true" class="transition-transform group-hover:translate-x-1">↗</span>
				</a>
			</div>

			<a
				href={experimentUrl}
				target="_blank"
				rel="external noopener noreferrer"
				aria-label="Read the Mork-3.1 experiment results"
				class="group block min-w-0 rounded-3xl border border-emerald-400/15 bg-black/40 p-4 transition-colors hover:border-emerald-400/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 sm:p-5"
			>
				<div class="flex flex-wrap items-center justify-between gap-2">
					<span class="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase"
						>Mork-3.1</span
					>
					<span
						class="flex items-center gap-2 text-[9px] font-bold tracking-widest text-emerald-400 uppercase"
					>
						<span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
						33M Sandbox
					</span>
				</div>
				<svg
					viewBox="0 0 560 216"
					class="my-2 w-full"
					role="img"
					aria-labelledby="research-chart-title research-chart-desc"
				>
					<title id="research-chart-title">Mork-3.1 sandbox validation loss</title>
					<desc id="research-chart-desc">
						Successive experiment results after 5,000 steps each: AdamW 3.0170, learning rate
						3.0008, beta2 2.9876, Muon 2.9021, embedding learning rate 2.8942.
					</desc>
					{#each ticks as tick (tick)}
						<line
							x1="57"
							x2="540"
							y1={y(tick)}
							y2={y(tick)}
							stroke="#263a30"
							stroke-dasharray="3 5"
						/>
						<text x="8" y={y(tick) + 4} fill="#9ca3af" font-size="11">{tick.toFixed(3)}</text>
					{/each}
					<polyline
						{points}
						fill="none"
						stroke="#10b981"
						stroke-width="2.5"
						stroke-linejoin="round"
					/>
					{#each experiments as experiment, index (experiment.label)}
						<circle cx={x(index)} cy={y(experiment.value)} r="4.5" fill="#10b981" />
						<text
							x={x(index)}
							y={y(experiment.value) - 12}
							fill="#d1fae5"
							font-size="12"
							text-anchor="middle">{experiment.value.toFixed(4)}</text
						>
						<text x={x(index)} y="201" fill="#9ca3af" font-size="11" text-anchor="middle">
							{experiment.label}
						</text>
					{/each}
				</svg>
				<p class="mb-2 text-sm text-gray-300 sm:hidden">
					3.0170 <span aria-hidden="true">→</span> 2.8942
				</p>
				<p class="text-[9px] font-bold tracking-[0.15em] text-gray-400 uppercase">
					Validation loss · 5K steps per experiment
				</p>
			</a>
		</div>

		<div class="mt-9 flex items-center justify-between gap-4 md:mt-12">
			<h3 class="text-[10px] font-bold tracking-[0.25em] text-gray-400 uppercase">
				Latest Research
			</h3>
			<a
				href={blogUrl}
				target="_blank"
				rel="external noopener noreferrer"
				class="text-[10px] font-bold tracking-[0.15em] text-gray-400 uppercase transition-colors hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
			>
				All articles <span aria-hidden="true">↗</span>
			</a>
		</div>
		<div class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
			{#each articles as article (article.url)}
				<a
					href={article.url}
					target="_blank"
					rel="external noopener noreferrer"
					class="group flex flex-col gap-3 rounded-[24px] border border-white/10 bg-white/[0.02] p-5 backdrop-blur-sm transition-all hover:border-emerald-400/30 hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 active:scale-[0.99] md:p-6"
				>
					<time
						datetime={article.date}
						class="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase"
					>
						{article.dateLabel}
					</time>
					<div class="flex items-center justify-between gap-2">
						<h4
							class="text-xl font-medium tracking-tight text-white transition-colors group-hover:text-emerald-400"
						>
							{article.title}
						</h4>
						<span
							class="text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
							aria-hidden="true">↗</span
						>
					</div>
					<p class="text-sm leading-relaxed text-gray-400">{article.description}</p>
				</a>
			{/each}
		</div>
	</div>
</section>
