type Props = { cx: number; cy: number };

/** 4px city dot with its pulsing ring. Use inside an `<svg>`. */
export default function CityDot({ cx, cy }: Props) {
	return (
		<g className="fill-accent">
			<circle className="map-pulse" cx={cx} cy={cy} r="6" />
			<circle cx={cx} cy={cy} r="4" />
		</g>
	);
}
