import { } from 'react'
import { useStory } from '../state/StoryContext'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export default function StoryView() {
	const { currentStory, regenerateStory, saveCurrentStory, readAloud } = useStory()
	const navigate = useNavigate()

	if (!currentStory) {
		return (
			<div className="max-w-3xl mx-auto px-4 py-12 text-center">
				<p className="mb-4">No story yet. Create one!</p>
				<button className="px-5 py-3 rounded-full bg-pink-500 text-white font-bold" onClick={() => navigate('/create')}>Create Story</button>
			</div>
		)
	}

	return (
		<div className="max-w-4xl mx-auto px-4 py-8">
			<motion.div className="storybook-panel p-6" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
				<h2 className="text-2xl font-extrabold text-purple-700 mb-2">{currentStory.title}</h2>
				<div className="flex gap-4 mb-4">
					<CharacterCard name={currentStory.characterOne.name} desc={currentStory.characterOne.description} emoji="🐰" />
					<CharacterCard name={currentStory.characterTwo.name} desc={currentStory.characterTwo.description} emoji="🦊" />
				</div>
				<article className="prose max-w-none">
					<p className="whitespace-pre-line leading-7 text-gray-800">{currentStory.content}</p>
				</article>
				<div className="flex flex-wrap gap-3 mt-6">
					<button className="px-4 py-2 rounded-full bg-purple-600 text-white font-bold" onClick={() => regenerateStory()}>🎨 Regenerate Story</button>
					<button className="px-4 py-2 rounded-full bg-emerald-600 text-white font-bold" onClick={() => saveCurrentStory()}>💾 Save Story</button>
					<button className="px-4 py-2 rounded-full bg-indigo-600 text-white font-bold" onClick={() => readAloud(currentStory)}>
						📖 Read Aloud
					</button>
					<button className="px-4 py-2 rounded-full bg-black text-white font-bold" onClick={() => navigate('/story/cinema')}>🎬 Movie Mode</button>
					<button className="px-4 py-2 rounded-full bg-pink-500 text-white font-bold" onClick={() => navigate('/story/images')}>🖼️ Images</button>
					<button className="px-4 py-2 rounded-full bg-blue-500 text-white font-bold" onClick={() => navigate('/story/cinema')}>🎞️ Video</button>
					<button className="px-4 py-2 rounded-full bg-violet-500 text-white font-bold" onClick={() => navigate('/story/dialogue')}>💬 Dialogue</button>
					<button className="px-4 py-2 rounded-full bg-gray-200 text-gray-800 font-bold" onClick={() => navigate('/')}>🏠 Go Home</button>
				</div>

				{/* Media moved to dedicated pages */}
			</motion.div>
		</div>
	)
}

function CharacterCard({ name, desc, emoji }: { name: string; desc: string; emoji: string }) {
	return (
		<div className="flex items-center gap-3 p-3 rounded-xl bg-white/70 border">
			<div className="text-3xl">{emoji}</div>
			<div>
				<p className="font-semibold">{name}</p>
				<p className="text-sm text-gray-600">{desc}</p>
			</div>
		</div>
	)
}

function splitIntoDialogue(text: string): { speaker: 'one' | 'two'; text: string }[] {
	const sentences = text
		.split(/(?<=[.!?])\s+/)
		.map(s => s.trim())
		.filter(Boolean)
	return sentences.map((s, idx) => ({ speaker: idx % 2 === 0 ? 'one' : 'two', text: s }))
}


