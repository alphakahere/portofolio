/**
 * Line drawing for the hero: two stacked documents, the front one with form-like
 * rows, a signature and a folded corner. Decorative; strokes follow `currentColor`.
 */
export default function HeroSketch({ className = "" }: { className?: string }) {
	const rows = [0, 1, 2, 3];

	return (
		<svg
			viewBox="0 0 400 440"
			fill="none"
			aria-hidden="true"
			focusable="false"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
		>
			{/* Back sheet */}
			<g transform="rotate(7 220 200)" opacity="0.4">
				<rect x="120" y="40" width="220" height="300" rx="24" stroke="currentColor" strokeWidth="1.25" />
				<circle cx="312" cy="68" r="3" fill="currentColor" />
			</g>

			{/* Front sheet */}
			<g transform="rotate(-5 190 220)">
				<path
					d="M104 70 h172 a24 24 0 0 1 24 24 v226 l-50 50 h-146 a24 24 0 0 1 -24 -24 v-252 a24 24 0 0 1 24 -24 z"
					className="fill-background"
					stroke="currentColor"
					strokeWidth="1.5"
				/>
				{/* Folded corner */}
				<path d="M300 320 h-32 a18 18 0 0 0 -18 18 v32" stroke="currentColor" strokeWidth="1.5" />

				{/* Header line and status dot */}
				<rect x="104" y="96" width="112" height="12" rx="6" stroke="currentColor" strokeWidth="1.25" opacity="0.7" />
				<circle cx="272" cy="102" r="3.5" fill="currentColor" />

				{/* Form rows */}
				{rows.map((i) => {
					const y = 130 + i * 38;
					return (
						<g key={i} opacity={0.9 - i * 0.12}>
							<rect x="104" y={y} width="172" height="26" rx="13" stroke="currentColor" strokeWidth="1.25" />
							<line x1="120" y1={y + 13} x2={120 + 96 - i * 14} y2={y + 13} stroke="currentColor" strokeWidth="1.25" opacity="0.6" />
							<circle cx="258" cy={y + 13} r="3" stroke="currentColor" strokeWidth="1.25" />
						</g>
					);
				})}

				{/* Signature */}
				<path
					d="M112 318 c8 -22 18 -30 20 -14 c2 14 -10 26 -4 20 c8 -10 14 -26 20 -18 c4 6 -2 18 4 16 c6 -2 10 -14 16 -10 c4 3 4 10 12 8 c8 -2 12 -8 20 -8"
					stroke="currentColor"
					strokeWidth="1.5"
				/>
				<line x1="104" y1="342" x2="220" y2="342" stroke="currentColor" strokeWidth="1" opacity="0.5" />
			</g>
		</svg>
	);
}
