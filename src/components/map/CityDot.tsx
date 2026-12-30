type Props = { cx: number; cy: number };

/** 6px-radius city dot with its pulsing ring. Use inside an `<svg>`. */
export default function CityDot({ cx, cy }: Props) {
	return (
		<g className="fill-accent">
			<circle className="map-pulse" cx={cx} cy={cy} r="8" />
			<circle cx={cx} cy={cy} r="6" />
		</g>
	);
}
