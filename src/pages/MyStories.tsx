import { useStory } from '../state/StoryContext'

export default function MyStories() {
	const { savedStories, loadStory, deleteStory } = useStory()
	return (
		<div className="max-w-5xl mx-auto px-4 py-8">
			<h2 className="text-2xl font-extrabold text-purple-700 mb-4">My Stories</h2>
			{savedStories.length === 0 ? (
				<p>No saved stories yet.</p>
			) : (
				<div className="grid md:grid-cols-2 gap-4">
					{savedStories.map(s => (
						<div key={s.id} className="storybook-panel p-4">
							<h3 className="font-bold text-lg">{s.title}</h3>
							<p className="text-sm text-gray-600">{s.characterOne.name} & {s.characterTwo.name}</p>
							<div className="flex gap-2 mt-3">
								<button className="px-3 py-2 rounded-full bg-indigo-600 text-white" onClick={() => loadStory(s.id)}>Open</button>
								<button className="px-3 py-2 rounded-full bg-red-500 text-white" onClick={() => deleteStory(s.id)}>Delete</button>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	)
}


