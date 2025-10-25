import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useStory } from '../state/StoryContext' // ✅ Keep this import as is

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function CreateStory() {
  const navigate = useNavigate()
  const { generateStory, currentStory, loading } = useStory()
  const [prompt, setPrompt] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Add welcome message on component mount
  useEffect(() => {
    setMessages([{
      id: '1',
      type: 'assistant',
      content: "Hello! I'm your Magic Story Maker! 🧚✨ Tell me your story idea and I'll create a magical story for you! Examples: 'A magical gorilla attacks the castle' or 'Dragon and unicorn friendship adventure' - I'll understand the characters and setting automatically!",
      timestamp: new Date()
    }])
  }, [])

  // Intelligent parsePrompt function that extracts characters and setting from natural language
  function parsePrompt(input: string) {
    const raw = input.trim()
    if (!raw) return null
    
    // Extract main characters using common patterns
    const characterPatterns = [
      /(?:a|an|the)\s+([a-zA-Z]+\s+[a-zA-Z]+)(?:\s+and\s+(?:a|an|the)\s+([a-zA-Z]+\s+[a-zA-Z]+))?/i,
      /(?:story|adventure|tale)\s+about\s+(?:a|an|the)\s+([a-zA-Z]+\s+[a-zA-Z]+)(?:\s+and\s+(?:a|an|the)\s+([a-zA-Z]+\s+[a-zA-Z]+))?/i,
      /([a-zA-Z]+\s+[a-zA-Z]+)(?:\s+and\s+([a-zA-Z]+\s+[a-zA-Z]+))?\s+(?:in|at|on)\s+/i,
    ]

    let characterOne = "Adventure Hero"
    let characterTwo = "Loyal Friend"
    
    for (const pattern of characterPatterns) {
      const match = input.match(pattern)
      if (match) {
        if (match[1]) characterOne = match[1]
        if (match[2]) characterTwo = match[2]
        break
      }
    }

    // Extract location/setting
    const locationPatterns = [
      /(?:in|at|on)\s+(?:the\s+)?([a-zA-Z]+\s+[a-zA-Z]+(?:\s+[a-zA-Z]+)?)/i,
      /(?:castle|forest|mountain|kingdom|palace|ocean|space|village|city)/i,
    ]

    let theme = "Magical Land"
    for (const pattern of locationPatterns) {
      const match = input.match(pattern)
      if (match) {
        theme = match[1] || match[0]
        // Capitalize and make it sound like a location
        theme = theme.split(' ').map(word => 
          word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ')
        break
      }
    }

    // If no specific location found, use a generic magical one
    if (theme === "Magical Land") {
      const magicalLocations = [
        "Enchanted Forest", "Crystal Castle", "Cloud Kingdom", 
        "Ocean Palace", "Space Station", "Dragon Mountain",
        "Magic Valley", "Starlight Meadow", "Rainbow Falls"
      ]
      theme = magicalLocations[Math.floor(Math.random() * magicalLocations.length)]
    }

    // Ensure we have at least two distinct characters
    if (characterOne === characterTwo) {
      const companionNames = ["Brave Companion", "Magic Friend", "Adventure Partner", "Loyal Sidekick"]
      characterTwo = companionNames[Math.floor(Math.random() * companionNames.length)]
    }

    return {
      characterOne: { 
        name: characterOne, 
        description: characterOne.toLowerCase().includes('magic') ? 'magical being' : 
                    characterOne.toLowerCase().includes('dragon') ? 'mystical dragon' :
                    characterOne.toLowerCase().includes('unicorn') ? 'magical unicorn' :
                    characterOne.toLowerCase().includes('gorilla') ? 'powerful gorilla' :
                    characterOne.toLowerCase().includes('lion') ? 'brave lion' :
                    characterOne.toLowerCase().includes('fox') ? 'clever fox' :
                    'brave adventurer'
      },
      characterTwo: { 
        name: characterTwo, 
        description: characterTwo.toLowerCase().includes('magic') ? 'magical being' : 
                    characterTwo.toLowerCase().includes('dragon') ? 'mystical dragon' :
                    characterTwo.toLowerCase().includes('unicorn') ? 'magical unicorn' :
                    characterTwo.toLowerCase().includes('gorilla') ? 'powerful gorilla' :
                    characterTwo.toLowerCase().includes('lion') ? 'brave lion' :
                    characterTwo.toLowerCase().includes('fox') ? 'clever fox' :
                    'wonderful friend'
      },
      theme,
    }
  }

  // Enhanced onGenerate function
  async function onGenerate() {
    if (!prompt.trim()) {
      const warningMessage: Message = {
        id: Date.now().toString(),
        type: 'assistant',
        content: "Please tell me your story idea first! What kind of magical adventure would you like? ✨",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, warningMessage])
      return
    }

    const payload = parsePrompt(prompt)
    if (!payload) return

    // Add user message to chat
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: prompt,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])

    // Show what characters and setting were detected
    const detectionMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'assistant',
      content: `I'll create a story about **${payload.characterOne.name}** and **${payload.characterTwo.name}** in **${payload.theme}**! Creating your magical story... ✨📖`,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, detectionMessage])

    try {
      await generateStory(payload)
      
      // Add assistant message with the generated story
      if (currentStory) {
        const assistantMessage: Message = {
          id: (Date.now() + 2).toString(),
          type: 'assistant',
          content: currentStory.content,
          timestamp: new Date()
        }
        setMessages(prev => [...prev, assistantMessage])
      }
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: "I encountered a problem but created a special story for you anyway! Check it out below. 🎉",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
      
      // The fallback story will still be set in the context
      if (currentStory) {
        const fallbackMessage: Message = {
          id: (Date.now() + 2).toString(),
          type: 'assistant',
          content: currentStory.content,
          timestamp: new Date()
        }
        setMessages(prev => [...prev, fallbackMessage])
      }
    } finally {
      setPrompt('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onGenerate()
    }
  }

  const handleExamplePrompt = (example: string) => {
    setPrompt(example)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex flex-col">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 text-4xl"
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          🌟
        </motion.div>
        <motion.div
          className="absolute top-40 right-20 text-3xl"
          animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        >
          🎈
        </motion.div>
        <motion.div
          className="absolute bottom-40 left-20 text-2xl"
          animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 2 }}
        >
          ✨
        </motion.div>
      </div>

      {/* Header */}
      <motion.header 
        className="bg-white/80 backdrop-blur-sm border-b border-purple-200 px-4 py-4 shadow-sm"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl">
              📚
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Magic Story Maker
              </h1>
              <p className="text-sm text-gray-600">Tell me your story idea - I'll understand everything! ✨</p>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Example Prompts */}
      <motion.div 
        className="max-w-6xl mx-auto w-full px-4 py-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-purple-200">
          <h3 className="text-sm font-semibold text-purple-600 mb-2">Try these examples:</h3>
          <div className="flex flex-wrap gap-2">
            {[
              "A magical gorilla attacks the castle with his monkey army",
              "Dragon and unicorn friendship adventure in the enchanted forest",
              "Space adventure with robot and alien on Mars",
              "Mermaid and dolphin save the ocean kingdom",
              "Wizard and fairy solve the mystery in the magic school"
            ].map((example, index) => (
              <motion.button
                key={index}
                className="px-3 py-2 text-xs bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleExamplePrompt(example)}
              >
                {example}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Main Content - ChatGPT Style */}
      <div className="flex-1 flex flex-col max-w-6xl mx-auto w-full p-4 relative z-10">
        {/* Chat Container */}
        <div className="flex-1 flex flex-col bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-4 ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-br-none'
                      : 'bg-gray-100 text-gray-800 rounded-bl-none border border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                      message.type === 'user' ? 'bg-white/20' : 'bg-purple-100'
                    }`}>
                      {message.type === 'user' ? '👤' : '🧚'}
                    </div>
                    <span className={`text-xs font-semibold ${
                      message.type === 'user' ? 'text-white/90' : 'text-purple-600'
                    }`}>
                      {message.type === 'user' ? 'You' : 'Magic Story Maker'}
                    </span>
                  </div>
                  <div className="whitespace-pre-wrap leading-relaxed">
                    {message.content}
                  </div>
                  <div className={`text-xs mt-2 ${
                    message.type === 'user' ? 'text-white/70' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {/* Loading Indicator */}
            {loading && (
              <motion.div
                className="flex justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="max-w-[80%] rounded-2xl rounded-bl-none bg-gray-100 border border-gray-200 p-4">
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full"
                    />
                    <span className="text-purple-600 font-semibold">Creating your magical story... ✨</span>
                  </div>
                </div>
              </motion.div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4 bg-white/80">
            <div className="flex gap-3">
              <div className="flex-1">
                <textarea
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 pr-12 resize-none focus:outline-none focus:border-purple-400 text-gray-800 placeholder-gray-400 text-lg min-h-[60px] max-h-[120px]"
                  value={prompt}
                  onChange={e => setPrompt(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Tell me your story idea... (Press Enter to send) Examples: 'A magical gorilla attacks the castle' or 'Dragon and unicorn friendship adventure'"
                  rows={1}
                />
              </div>
              <motion.button
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                disabled={loading || !prompt.trim()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onGenerate}
              >
                {loading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  <span className="text-lg">✨</span>
                )}
                Send
              </motion.button>
            </div>
            <div className="text-xs text-gray-500 text-center mt-2">
              I'll automatically understand characters, settings, and plot from your story idea! 🎭🏰
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}