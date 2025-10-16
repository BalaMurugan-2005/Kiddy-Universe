import { useNavigate } from 'react-router-dom'
import { useStory } from '../state/StoryContext'

export default function ImagesView() {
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
				<h2 className="text-2xl font-extrabold text-purple-700">Images</h2>
				<button className="px-4 py-2 rounded-full bg-gray-200 text-gray-800 font-bold" onClick={() => navigate(-1)}>← Back</button>
			</div>
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
				<div className="overflow-hidden rounded-2xl border bg-white/60">
					<img src="/assets/characters/one.png" alt={currentStory.characterOne.name} className="w-full h-80 object-cover" />
					<div className="px-4 py-2 text-sm text-gray-700">{currentStory.characterOne.name}</div>
				</div>
				<div className="overflow-hidden rounded-2xl border bg-white/60">
					<img src="/assets/characters/two.png" alt={currentStory.characterTwo.name} className="w-full h-80 object-cover" />
					<div className="px-4 py-2 text-sm text-gray-700">{currentStory.characterTwo.name}</div>
				</div>
			</div>
		</div>
	)
}


