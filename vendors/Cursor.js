'use client'

/*
 * Cursor Context
 *
 * Used to create a cursor context for the cursor component.
 * Usage: see below
 *
 */

import { createContext, useContext, useEffect, useState } from 'react'
import MouseFollower from 'mouse-follower'
import gsap from 'gsap'

MouseFollower.registerGSAP(gsap)

const CursorContext = createContext()

export const CursorProvider = ({ children }) => {
	const [cursorInstance, setCursorInstance] = useState(null)

	useEffect(() => {
		if (!cursorInstance && document.body.querySelector('main')) {
			const instance = new MouseFollower({
				container: document.body,
				skewing: 1.4,
				stickDelta: 0.05,
				stateDetection: {},
			})
			setCursorInstance(instance)
		}
	}, [])

	return <CursorContext.Provider value={cursorInstance}>{children}</CursorContext.Provider>
}

export const useCursor = () => useContext(CursorContext)

/*
 ** Instructions:
 ** import { useCursor } from '@/vendors/Cursor'
 ** const cursor = useCursor()
 ** cursor.setStick(element)
 */
