const steps = (from: number, to: number, step: number) =>
	Array.from({ length: (to - from) / step + 1 }, (_, i) => from + i * step);

const latitudes = steps(50, 650, 50);
const longitudes = steps(80, 1200, 80);

/**
 * Faint lat/long lines for a 1280×700 viewBox. Longitudes bow outward from the center
 * meridian. Strokes follow `currentColor` at reduced opacity, so the grid stays in the back.
 */
export default function Graticule() {
	return (
		<g fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55">
			{latitudes.map((y) => (
				<path key={y} d={`M0 ${y}Q640 ${y + 34} 1280 ${y}`} />
			))}
			{longitudes.map((x) => (
				<path key={x} d={`M${x} 0Q${x + (x - 640) * 0.2} 350 ${x} 700`} />
			))}
		</g>
	);
}
