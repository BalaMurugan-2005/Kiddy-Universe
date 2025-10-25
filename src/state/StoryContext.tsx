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
	loading: boolean
	error: string | null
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
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	function persist(stories: Story[]) {
		setSavedStories(stories)
		localStorage.setItem(STORAGE_KEY, JSON.stringify(stories))
	}

	async function generateStory(payload: CreatePayload) {
		setLoading(true)
		setError(null)
		
		try {
			console.log('[Kiddy Universe] Generating story with:', payload)

			const response = await fetch('http://localhost:3001/api/generate-story', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(payload),
			})

			const data = await response.json()

			if (!response.ok) {
				throw new Error(data.error || `HTTP error! status: ${response.status}`)
			}

			if (data.success) {
				const title = `The Adventure of ${payload.characterOne.name} and ${payload.characterTwo.name} in ${payload.theme}`
				const story: Story = {
					id: crypto.randomUUID(),
					title,
					content: data.content,
					characterOne: payload.characterOne,
					characterTwo: payload.characterTwo,
					theme: payload.theme,
				}
				console.log('[Kiddy Universe] Generated story:', story)
				setCurrentStory(story)
			} else {
				throw new Error(data.error || 'Failed to generate story')
			}
		} catch (err) {
			console.error('[Kiddy Universe] Error generating story:', err)
			const errorMessage = err instanceof Error ? err.message : 'Failed to generate story. Please try again.'
			setError(errorMessage)
			
			// Fallback to placeholder story if API fails
			const fallbackTitle = `${payload.characterOne.name} & ${payload.characterTwo.name} — ${payload.theme}`
			const fallbackContent = `Once upon a time, in the magical land of ${payload.theme}, ${payload.characterOne.name} and ${payload.characterTwo.name} became the best of friends. 

${payload.characterOne.name} was known for being ${payload.characterOne.description || 'brave and curious'}, while ${payload.characterTwo.name} was ${payload.characterTwo.description || 'kind and clever'}.

One sunny morning, they discovered a mysterious map that would lead them on the greatest adventure of their lives! Together, they faced challenges, made new friends, and learned that teamwork and friendship can overcome any obstacle.

In the end, they realized that the real treasure was the wonderful memories they created together. And they lived happily ever after, always ready for their next magical adventure!`

			const fallbackStory: Story = {
				id: crypto.randomUUID(),
				title: fallbackTitle,
				content: fallbackContent,
				characterOne: payload.characterOne,
				characterTwo: payload.characterTwo,
				theme: payload.theme,
			}
			setCurrentStory(fallbackStory)
		} finally {
			setLoading(false)
		}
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
		// Check if story already exists to avoid duplicates
		const existingIndex = savedStories.findIndex(s => s.id === currentStory.id)
		if (existingIndex === -1) {
			persist([currentStory, ...savedStories])
		} else {
			// Update existing story
			const updatedStories = [...savedStories]
			updatedStories[existingIndex] = currentStory
			persist(updatedStories)
		}
	}

	function loadStory(id: string) {
		const found = savedStories.find(s => s.id === id) || null
		setCurrentStory(found)
	}

	function deleteStory(id: string) {
		persist(savedStories.filter(s => s.id !== id))
		// If we're deleting the current story, clear it
		if (currentStory?.id === id) {
			setCurrentStory(null)
		}
	}

	function readAloud(story: Story) {
		try {
			const utter = new SpeechSynthesisUtterance(`${story.title}. ${story.content}`)
			utter.rate = 0.9 // Slightly slower for children
			utter.pitch = 1.2 // Slightly higher for fun tone
			speechSynthesis.cancel()
			speechSynthesis.speak(utter)
		} catch {
			// ignore if not supported
			console.log('Speech synthesis not supported')
		}
	}

	const value = useMemo<StoryContextShape>(
		() => ({ 
			currentStory, 
			savedStories, 
			generateStory, 
			regenerateStory, 
			saveCurrentStory, 
			loadStory, 
			deleteStory, 
			readAloud,
			loading,
			error
		}),
		[currentStory, savedStories, loading, error],
	)

	return <StoryContext.Provider value={value}>{children}</StoryContext.Provider>
}

export function useStory() {
	const ctx = useContext(StoryContext)
	if (!ctx) throw new Error('useStory must be used within StoryProvider')
	return ctx
}