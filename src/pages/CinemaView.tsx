import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStory } from '../state/StoryContext'

export default function CinemaView() {
	const navigate = useNavigate()
	const { currentStory } = useStory()
	const [speaking, setSpeaking] = useState(false)
	const utterRef = useRef<SpeechSynthesisUtterance | null>(null)

	useEffect(() => {
		return () => {
			speechSynthesis.cancel()
			setSpeaking(false)
		}
	}, [])

	if (!currentStory) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-black text-white">
				<div className="text-center">
					<p className="mb-6">No story loaded.</p>
					<button className="px-5 py-3 rounded-full bg-white text-black font-bold" onClick={() => navigate('/create')}>Create Story</button>
				</div>
			</div>
		)
	}

	function onPlay() {
		try {
			speechSynthesis.cancel()
			const u = new SpeechSynthesisUtterance(`${currentStory.title}. ${currentStory.content}`)
			utterRef.current = u
			u.onend = () => setSpeaking(false)
			speechSynthesis.speak(u)
			setSpeaking(true)
		} catch {
			// ignore
		}
	}

	function onPause() {
		try {
			speechSynthesis.cancel()
			setSpeaking(false)
		} catch {
			// ignore
		}
	}

	return (
		<div className="min-h-screen bg-black text-white">
			<div className="max-w-5xl mx-auto px-6 py-8">
				<div className="flex items-center justify-between mb-6">
					<button className="px-4 py-2 rounded-full bg-white text-black font-bold" onClick={() => navigate(-1)}>← Back</button>
					<div className="flex gap-2">
						{speaking ? (
							<button className="px-4 py-2 rounded-full bg-red-500 text-white font-bold" onClick={onPause}>Pause</button>
						) : (
							<button className="px-4 py-2 rounded-full bg-emerald-500 text-white font-bold" onClick={onPlay}>Play</button>
						)}
					</div>
				</div>

				<h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-center">
					{currentStory.title}
				</h1>
				<div className="text-lg md:text-2xl leading-relaxed whitespace-pre-line bg-white/5 rounded-3xl p-6 md:p-10 border border-white/10">
					{currentStory.content}
				</div>
			</div>
		</div>
	)
}


