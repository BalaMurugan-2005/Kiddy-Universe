import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function AppLayout() {
	const navigate = useNavigate()
	return (
		<div className="min-h-screen flex flex-col">
			<header className="sticky top-0 z-30 bg-white/70 backdrop-blur-md border-b border-white/60">
				<div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
					<button
						className="text-2xl font-extrabold text-pink-600"
						onClick={() => navigate('/')}
					>
						Kiddy Universe
					</button>
					<nav className="flex items-center gap-4">
						<NavLink to="/" className={({isActive}) => `px-3 py-1 rounded-full ${isActive ? 'bg-pink-100 text-pink-700' : 'text-gray-700 hover:text-pink-700'}`}>Home</NavLink>
						<NavLink to="/about" className={({isActive}) => `px-3 py-1 rounded-full ${isActive ? 'bg-pink-100 text-pink-700' : 'text-gray-700 hover:text-pink-700'}`}>About</NavLink>
						<NavLink to="/create" className={({isActive}) => `px-3 py-1 rounded-full ${isActive ? 'bg-pink-100 text-pink-700' : 'text-gray-700 hover:text-pink-700'}`}>Create Story</NavLink>
						<NavLink to="/my-stories" className={({isActive}) => `px-3 py-1 rounded-full ${isActive ? 'bg-pink-100 text-pink-700' : 'text-gray-700 hover:text-pink-700'}`}>My Stories</NavLink>
					</nav>
				</div>
			</header>

			<motion.main
				className="flex-1"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.3 }}
			>
				<Outlet />
			</motion.main>

			<footer className="mt-8 py-6 text-center text-sm text-gray-500">
				Made with ❤️ for kids' creativity
			</footer>
		</div>
	)
}


