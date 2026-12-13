import { RouterProvider, createBrowserRouter } from 'react-router'
import Login from './pages/Login'
import Home from './pages/Home'
import Challenges from './pages/Challenges'
import LeaderBoard from './pages/LeaderBoard'
import Learn from './pages/Learn'
import Premium from './pages/Premium'
import Profile from './pages/Profile'
import Register from './pages/Register'
import Settings from './pages/Settings'

function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Home />
    },
    {
      path: '/login',
      element: <Login />
    },
    {
      path: '/challenges',
      element: <Challenges />
    },
    {
      path: '/leaderboard',
      element: <LeaderBoard />
    },
    {
      path: '/login',
      element: <Login />
    },
    {
      path: '/learn',
      element: <Learn />
    },
    {
      path: '/premium',
      element: <Premium />
    },
    {
      path: '/profile',
      element: <Profile />
    },
    {
      path: '/register',
      element: <Register />
    },
    {
      path: '/settings',
      element: <Settings />
    },
  ])
  return (
    <RouterProvider router={router} />
  )
}

export default App
