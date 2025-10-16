import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import AppLayout from './shared/AppLayout'
import Home from './pages/Home'
import CreateStory from './pages/CreateStory'
import StoryView from './pages/StoryView'
import CinemaView from './pages/CinemaView'
import ImagesView from './pages/ImagesView'
import DialogueView from './pages/DialogueView'
import About from './pages/About'
import MyStories from './pages/MyStories'
import { StoryProvider } from './state/StoryContext'

const router = createBrowserRouter([
	{
		path: '/',
		element: <AppLayout />,
		children: [
			{ index: true, element: <Home /> },
			{ path: 'create', element: <CreateStory /> },
			{ path: 'story', element: <StoryView /> },
			{ path: 'story/cinema', element: <CinemaView /> },
			{ path: 'story/images', element: <ImagesView /> },
			{ path: 'story/dialogue', element: <DialogueView /> },
			{ path: 'about', element: <About /> },
			{ path: 'my-stories', element: <MyStories /> },
		],
	},
], {
	future: {
		v7_startTransition: true,
	},
})

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<StoryProvider>
			<RouterProvider router={router} />
		</StoryProvider>
	</React.StrictMode>,
)


