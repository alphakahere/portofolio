import CityDot from "./CityDot";
import Graticule from "./Graticule";

/** Faint graticule with one pulsing dot above the closing line. */
export default function ContactMap() {
	return (
		<div aria-hidden="true" className="absolute inset-0 overflow-hidden text-border">
			<svg
				viewBox="0 0 1280 700"
				preserveAspectRatio="xMidYMid slice"
				className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_50%_70%_at_50%_50%,#000_10%,transparent_75%)]"
			>
				<Graticule />
			</svg>
			<svg width="64" height="64" className="absolute left-1/2 top-8 -translate-x-1/2 md:top-12">
				<CityDot cx={32} cy={32} />
			</svg>
		</div>
	);
}
