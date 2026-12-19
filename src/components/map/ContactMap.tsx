import CityDot from "./CityDot";

/** Faint graticule with one pulsing dot above the closing line. */
export default function ContactMap() {
	return (
		<div aria-hidden="true" className="absolute inset-0 overflow-hidden text-border">
			<svg
				viewBox="0 0 1280 400"
				preserveAspectRatio="xMidYMid slice"
				className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_50%_70%_at_50%_50%,#000_10%,transparent_75%)]"
			>
				<g fill="none" stroke="currentColor">
					<path d="M0 100Q640 120 1280 100" />
					<path d="M0 200Q640 222 1280 200" />
					<path d="M0 300Q640 322 1280 300" />
					<path d="M320 0Q260 200 320 400" />
					<path d="M960 0Q1020 200 960 400" />
				</g>
			</svg>
			<svg width="48" height="48" className="absolute left-1/2 top-10 -translate-x-1/2 md:top-14">
				<CityDot cx={24} cy={24} />
			</svg>
		</div>
	);
}
