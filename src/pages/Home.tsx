import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

// Dummy data for story cards
const storyCards = [
    { title: "The Cosmic Adventure", emoji: "🚀" },
    { title: "A Dragon's Tale", emoji: "🐉" },
    { title: "The Magical Forest", emoji: "🌳" },
    { title: "Underwater Kingdom", emoji: "🧜‍♀️" },
    { title: "The Robot's Dream", emoji: "🤖" },
    { title: "Starry Night Voyage", emoji: "🌌" },
];

export default function Home() {
    const navigate = useNavigate();

	return (
		<div className="relative max-w-7xl mx-auto px-4 py-16">
			{/* Decorative massive images from /assets */}
			<img src="/assets/stars.png" alt="stars" className="pointer-events-none select-none absolute -z-10 opacity-40 left-1/2 -translate-x-1/2 -top-16 w-[1000px] max-w-none" />
			<img src="/assets/planet.png" alt="planet" className="pointer-events-none select-none absolute -z-10 opacity-70 right-[-140px] top-[-60px] rotate-12 w-[460px]" />
            <div className="text-center mb-12">
                <motion.h1
                    className="text-5xl md:text-6xl font-extrabold text-purple-700 leading-tight"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    Welcome to Kiddy Universe!
                </motion.h1>
                <motion.p
                    className="mt-4 text-xl text-gray-700 max-w-2xl mx-auto"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                >
                    Where your imagination takes flight across the Multiverse.
                </motion.p>
                <motion.button
                    className="mt-8 px-8 py-4 rounded-full bg-pink-500 text-white font-bold text-lg shadow-xl hover:bg-pink-600 transition-colors duration-300"
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/create')}
                >
                    Create Your Own Story ✨
                </motion.button>
            </div>

            <hr className="my-12 border-gray-300" />

            <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-purple-600 mb-6">
                    🌌 Explore the Stories Multiverse 🌌
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {storyCards.map((card, idx) => (
                        <motion.div
                            key={idx}
                            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center cursor-pointer transform hover:scale-105 transition-transform duration-300 ease-in-out"
                            initial={{ opacity: 0, y: 50, rotate: -5 }}
                            animate={{ opacity: 1, y: 0, rotate: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 * idx }}
                            whileHover={{
                                scale: 1.05,
                                rotate: 0, // Reset rotation on hover
                                boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                            }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <div className="text-6xl mb-4 p-4 rounded-full bg-yellow-100">{card.emoji}</div>
                            <h3 className="text-xl font-semibold text-gray-800">{card.title}</h3>
                            <p className="text-sm text-gray-500 mt-2">Discover a new adventure!</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}