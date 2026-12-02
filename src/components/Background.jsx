import React, { useEffect, useRef } from "react"

// Blobs: radial gradients instead of `filter: blur(128px)`, which forced the
// browser to re-rasterize huge blurred layers on every frame.
const BLOBS = [
	{ x: -4, y: 0, className: "top-0 -left-4 w-72 h-72 md:w-96 md:h-96", color: "168,85,247", opacity: "opacity-60 md:opacity-40" },
	{ x: -4, y: 0, className: "top-0 -right-4 w-96 h-96 hidden sm:block", color: "6,182,212", opacity: "opacity-60 md:opacity-40" },
	{ x: 20, y: -8, className: "-bottom-8 left-[-40%] md:left-20 w-96 h-96", color: "59,130,246", opacity: "opacity-60 md:opacity-40" },
	{ x: 20, y: -8, className: "-bottom-10 right-20 w-96 h-96 hidden sm:block", color: "59,130,246", opacity: "opacity-40 md:opacity-20" },
]

const AnimatedBackground = () => {
	const blobRefs = useRef([])

	useEffect(() => {
		const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
		if (reduceMotion) return

		let ticking = false

		const update = () => {
			ticking = false
			const scroll = window.scrollY
			blobRefs.current.forEach((blob, index) => {
				if (!blob) return
				const x = BLOBS[index].x + Math.sin(scroll / 100 + index * 0.5) * 340
				const y = BLOBS[index].y + Math.cos(scroll / 100 + index * 0.5) * 40
				blob.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.6)`
			})
		}

		// At most one update per frame, and no work at all while the page is still.
		const onScroll = () => {
			if (!ticking) {
				ticking = true
				requestAnimationFrame(update)
			}
		}

		window.addEventListener("scroll", onScroll, { passive: true })
		return () => window.removeEventListener("scroll", onScroll)
	}, [])

	return (
		<div className="fixed inset-0 pointer-events-none" aria-hidden="true">
			<div className="absolute inset-0 overflow-hidden">
				{BLOBS.map((blob, i) => (
					<div
						key={i}
						ref={(ref) => (blobRefs.current[i] = ref)}
						className={`absolute rounded-full ${blob.className} ${blob.opacity}`}
						style={{
							background: `radial-gradient(circle, rgba(${blob.color},0.55) 0%, rgba(${blob.color},0.18) 40%, rgba(${blob.color},0) 70%)`,
							transform: `translate3d(${blob.x}px, ${blob.y}px, 0) scale(1.6)`,
							transition: "transform 1.4s ease-out",
							willChange: "transform",
						}}
					/>
				))}
			</div>
			<div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f10_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f10_1px,transparent_1px)] bg-[size:24px_24px]"></div>
		</div>
	)
}

export default AnimatedBackground
