import CityDot from "./CityDot";

const latitudes = [100, 200, 300, 400, 500, 600];
// [x at the edges, x of the curve control point]: lines bow outward from the center meridian
const longitudes = [
	[160, 60],
	[320, 250],
	[480, 440],
	[640, 640],
	[800, 840],
	[960, 1030],
	[1120, 1220],
];

function Graticule() {
	return (
		<g fill="none" stroke="currentColor" strokeWidth="1">
			{latitudes.map((y) => (
				<path key={y} d={`M0 ${y}Q640 ${y + 34} 1280 ${y}`} />
			))}
			{longitudes.map(([x, bow]) => (
				<path key={x} d={`M${x} 0Q${bow} 350 ${x} 700`} />
			))}
		</g>
	);
}

function DakarConakry() {
	return (
		<>
			<path
				d="M960 250Q940 340 1070 360"
				fill="none"
				strokeWidth="1.2"
				strokeDasharray="4 5"
				className="stroke-accent"
			/>
			<CityDot cx={960} cy={250} />
			<CityDot cx={1070} cy={360} />
			<g className="fill-foreground-muted font-mono text-xs">
				<text x="976" y="254">
					Dakar 14.69°N 17.44°W
				</text>
				<text x="1070" y="390" textAnchor="middle">
					Conakry 9.64°N 13.58°W
				</text>
			</g>
		</>
	);
}

/** Desktop: behind the hero text. Dots and labels keep their size and stay clear of the headline. */
export function HeroMapBackground() {
	return (
		<div aria-hidden="true" className="absolute inset-0 hidden overflow-hidden text-border lg:block">
			<svg
				viewBox="0 0 1280 700"
				preserveAspectRatio="xMidYMid slice"
				className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_60%_70%_at_62%_45%,#000_20%,transparent_78%)]"
			>
				<Graticule />
			</svg>
			<svg
				width="1280"
				height="700"
				viewBox="0 0 1280 700"
				className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
			>
				<DakarConakry />
			</svg>
		</div>
	);
}

/** Mobile and tablet: the same map cropped around the two cities, below the text. */
export function HeroMapInline() {
	return (
		<div aria-hidden="true" className="relative mt-12 h-[220px] overflow-hidden text-border lg:hidden">
			<svg
				width="1280"
				height="700"
				viewBox="0 0 1280 700"
				className="absolute left-1/2 top-1/2 max-w-none -translate-x-[1040px] -translate-y-[315px] [mask-image:radial-gradient(260px_130px_at_1040px_315px,#000_30%,transparent)]"
			>
				<Graticule />
			</svg>
			<svg
				width="1280"
				height="700"
				viewBox="0 0 1280 700"
				className="absolute left-1/2 top-1/2 max-w-none -translate-x-[1040px] -translate-y-[315px]"
			>
				<DakarConakry />
			</svg>
		</div>
	);
}
