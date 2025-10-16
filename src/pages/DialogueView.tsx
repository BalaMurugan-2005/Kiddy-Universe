import { useNavigate } from 'react-router-dom'
import { useStory } from '../state/StoryContext'

export default function DialogueView() {
	const navigate = useNavigate()
	const { currentStory } = useStory()

	if (!currentStory) {
		return (
			<div className="max-w-3xl mx-auto px-4 py-12 text-center">
				<p className="mb-4">No story loaded.</p>
				<button className="px-5 py-3 rounded-full bg-pink-500 text-white font-bold" onClick={() => navigate('/create')}>Create Story</button>
			</div>
		)
	}

	return (
		<div className="max-w-4xl mx-auto px-4 py-8">
			<div className="flex items-center justify-between mb-4">
				<h2 className="text-2xl font-extrabold text-purple-700">Dialogue</h2>
				<button className="px-4 py-2 rounded-full bg-gray-200 text-gray-800 font-bold" onClick={() => navigate(-1)}>← Back</button>
			</div>
			<div className="space-y-3">
				{splitIntoDialogue(currentStory.content).map((d, i) => (
					<div key={i} className={`flex ${d.speaker === 'one' ? 'justify-start' : 'justify-end'}`}>
						<div className={`max-w-[80%] px-4 py-3 rounded-2xl ${d.speaker === 'one' ? 'bg-pink-100 text-pink-900' : 'bg-indigo-100 text-indigo-900'}`}>
							<p className="text-xs font-semibold mb-1">{d.speaker === 'one' ? currentStory.characterOne.name : currentStory.characterTwo.name}</p>
							<p className="leading-6">{d.text}</p>
						</div>
					</div>
				))}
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


