'use client'

/*
 * Scroller
 *
 * Used to create a scroller for the page.
 *
 */

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useTransform, useScroll } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useLenis } from 'lenis/react'

const Scroller = () => {
	const scrollerDistanceRef = useRef(null)
	const viewportIndicatorRef = useRef(null)
	const [documentHeight, setDocumentHeight] = useState(0)
	const [viewportHeight, setViewportHeight] = useState(0)
	const [scrollerHeight, setScrollerHeight] = useState(0)
	const [indicatorHeight, setIndicatorHeight] = useState(0)
	const keypressTimeout = useRef(null)

	const { scrollYProgress } = useScroll()
	const pathname = usePathname()

	const lenis = useLenis()

	// Debounce function for resize event
	const debounce = (func, wait) => {
		let timeout
		return (...args) => {
			clearTimeout(timeout)
			timeout = setTimeout(() => func(...args), wait)
		}
	}

	useEffect(() => {
		const updateHeights = () => {
			setTimeout(() => {
				setDocumentHeight(document.documentElement.scrollHeight)
				setViewportHeight(window.innerHeight)
				if (scrollerDistanceRef.current) {
					setScrollerHeight(scrollerDistanceRef.current.clientHeight)
				}
			}, 200) // Adjust the delay as needed
		}

		const debouncedUpdateHeights = debounce(updateHeights, 100)

		updateHeights()
		window.addEventListener('resize', debouncedUpdateHeights)

		return () => {
			window.removeEventListener('resize', debouncedUpdateHeights)
		}
	}, [pathname]) // Dependency on pathname to handle route changes

	useEffect(() => {
		if (documentHeight && viewportHeight && scrollerHeight) {
			const height = (viewportHeight / documentHeight) * scrollerHeight
			setIndicatorHeight(height)
		}
	}, [documentHeight, viewportHeight, scrollerHeight])

	const y = useTransform(scrollYProgress, [0, 1], [0, scrollerHeight && indicatorHeight ? scrollerHeight - indicatorHeight : 0])

	// Use useCallback for onClickScrollTo
	const onClickScrollTo = useCallback((e) => {
		if (viewportIndicatorRef.current && e.target !== viewportIndicatorRef.current) {
			const viewportHeight = document.documentElement.clientHeight
			const clickPosition = e.clientY

			if (!scrollerDistanceRef.current) return
			const destination = calculateDestination(clickPosition, scrollerDistanceRef.current, viewportHeight)

			lenis.scrollTo(destination, {
				duration: 2,
				easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
				immediate: false,
			})
		}
	}, [lenis])

	const calculateDestination = (clickPosition, scrollDistance, viewportHeight) => {
		const documentHeight = document.documentElement.scrollHeight
		const rect = scrollDistance.getBoundingClientRect()
		const ratio = (clickPosition - rect.top) / rect.height
		return ratio * (documentHeight - viewportHeight)
	}

	// Use useCallback for onKeyPressed
	const onKeyPressed = useCallback((e) => {
		if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
			if (scrollerDistanceRef.current) {
				scrollerDistanceRef.current.classList.add('is-key-press')
				clearTimeout(keypressTimeout.current)
				keypressTimeout.current = setTimeout(() => {
					if (scrollerDistanceRef.current) {
						scrollerDistanceRef.current.classList.remove('is-key-press')
					}
				}, 1000)
			}
		}
	}, [])

	useEffect(() => {
		window.addEventListener('keyup', onKeyPressed)

		return () => {
			window.removeEventListener('keyup', onKeyPressed)
		}
	}, [onKeyPressed])

	// Check if the pathname starts with /admin
	if (pathname.startsWith('/admin')) {
		return null
	}

	return (
		<div className="scroller">
			<div className="scroller_distance" ref={scrollerDistanceRef} onClick={onClickScrollTo}>
				<motion.div className="scroller_indicator" ref={viewportIndicatorRef} style={{ height: indicatorHeight, y }}></motion.div>
			</div>
		</div>
	)
}

export default Scroller
