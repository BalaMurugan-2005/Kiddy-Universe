import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useStory } from '../state/StoryContext'

export default function CreateStory() {
	const navigate = useNavigate()
	const { generateStory } = useStory()
	const [prompt, setPrompt] = useState('')
	const [loading, setLoading] = useState(false)

	function parsePrompt(input: string) {
		const raw = input.trim()
		if (!raw) return null
		// Split by | ; or newline
		const parts = raw.split(/\||;|\n/).map(s => s.trim()).filter(Boolean)
		const c1 = parts[0] || 'Character One'
		const c2 = parts[1] || 'Character Two'
		const theme = parts[2] || raw
		return {
			characterOne: { name: c1, description: '' },
			characterTwo: { name: c2, description: '' },
			theme,
		}
	}

	async function onGenerate() {
		const payload = parsePrompt(prompt)
		if (!payload) return
		setLoading(true)
		try {
			await generateStory(payload)
			navigate('/story')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="min-h-[70vh] flex items-center justify-center px-4">
			<motion.div className="storybook-panel p-6 w-full max-w-2xl" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
				<h2 className="text-2xl font-bold text-purple-700 text-center">✨ Tell us your idea!</h2>
				<p className="text-gray-700 mb-4 text-center">One prompt about your characters and theme.</p>

				<textarea
					className="w-full rounded-2xl border px-4 py-3 min-h-[160px]"
					value={prompt}
					onChange={e => setPrompt(e.target.value)}
					placeholder={"Example:\nLuna the Brave Rabbit | Milo the Curious Fox | Adventure in the Magical Forest"}
				/>
				<p className="text-xs text-gray-500 mt-2 text-center">Tip: separate parts with | or ; (Character 1 | Character 2 | Theme)</p>

				<div className="flex justify-center">
					<motion.button
						className="mt-4 px-6 py-3 rounded-full bg-purple-600 text-white font-bold disabled:opacity-60"
						disabled={loading || !prompt.trim()}
						whileHover={{ scale: 1.03 }}
						whileTap={{ scale: 0.98 }}
						onClick={onGenerate}
					>
						{loading ? 'Generating...' : 'Generate Story'}
					</motion.button>
				</div>
			</motion.div>
		</div>
	)
}


