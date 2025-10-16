import { createContext, useContext, useMemo, useState } from 'react'

type Character = { name: string; description: string }
export type Story = {
	id: string
	title: string
	content: string
	characterOne: Character
	characterTwo: Character
	theme: string
}

type CreatePayload = {
	characterOne: Character
	characterTwo: Character
	theme: string
}

type StoryContextShape = {
	currentStory: Story | null
	savedStories: Story[]
	generateStory: (payload: CreatePayload) => Promise<void>
	regenerateStory: () => Promise<void>
	saveCurrentStory: () => void
	loadStory: (id: string) => void
	deleteStory: (id: string) => void
	readAloud: (story: Story) => void
}

const StoryContext = createContext<StoryContextShape | undefined>(undefined)

const STORAGE_KEY = 'kiddy-universe-stories'

export function StoryProvider({ children }: { children: React.ReactNode }) {
	const [currentStory, setCurrentStory] = useState<Story | null>(null)
	const [savedStories, setSavedStories] = useState<Story[]>(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY)
			return raw ? (JSON.parse(raw) as Story[]) : []
		} catch {
			return []
		}
	})

	function persist(stories: Story[]) {
		setSavedStories(stories)
		localStorage.setItem(STORAGE_KEY, JSON.stringify(stories))
	}

	async function generateStory(payload: CreatePayload) {
		// Placeholder generation logic; replace with API call later
		const title = `${payload.characterOne.name} & ${payload.characterTwo.name} — ${payload.theme}`
		const content = `Once upon a time, ${payload.characterOne.name} (${payload.characterOne.description}) and ${payload.characterTwo.name} (${payload.characterTwo.description}) began an adventure about ${payload.theme.toLowerCase()}. Together, they learned the power of friendship, bravery, and curiosity.`
		const story: Story = {
			id: crypto.randomUUID(),
			title,
			content,
			characterOne: payload.characterOne,
			characterTwo: payload.characterTwo,
			theme: payload.theme,
		}
		console.log('[Kiddy Universe] Generated story:', story)
		setCurrentStory(story)
	}

	async function regenerateStory() {
		if (!currentStory) return
		await generateStory({
			characterOne: currentStory.characterOne,
			characterTwo: currentStory.characterTwo,
			theme: currentStory.theme,
		})
	}

	function saveCurrentStory() {
		if (!currentStory) return
		persist([currentStory, ...savedStories])
	}

	function loadStory(id: string) {
		const found = savedStories.find(s => s.id === id) || null
		setCurrentStory(found)
	}

	function deleteStory(id: string) {
		persist(savedStories.filter(s => s.id !== id))
	}

	function readAloud(story: Story) {
		try {
			const utter = new SpeechSynthesisUtterance(`${story.title}. ${story.content}`)
			speechSynthesis.cancel()
			speechSynthesis.speak(utter)
		} catch {
			// ignore if not supported
		}
	}

	const value = useMemo<StoryContextShape>(
		() => ({ currentStory, savedStories, generateStory, regenerateStory, saveCurrentStory, loadStory, deleteStory, readAloud }),
		[currentStory, savedStories],
	)

	return <StoryContext.Provider value={value}>{children}</StoryContext.Provider>
}

export function useStory() {
	const ctx = useContext(StoryContext)
	if (!ctx) throw new Error('useStory must be used within StoryProvider')
	return ctx
}


