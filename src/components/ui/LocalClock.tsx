"use client";
import { useEffect, useState } from "react";

/** Dakar time. Senegal is on GMT all year, so UTC is the local time. */
export default function LocalClock({ className = "" }: { className?: string }) {
	const [time, setTime] = useState("--:--");

	useEffect(() => {
		const update = () => setTime(new Date().toISOString().slice(11, 16));
		update();
		const id = setInterval(update, 1000);
		return () => clearInterval(id);
	}, []);

	return (
		<span className={`whitespace-nowrap font-mono text-xs text-foreground-muted ${className}`}>
			Dakar · {time} GMT
		</span>
	);
}
