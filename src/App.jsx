
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router'

import HomePage from './pages/HomePage'
import JobPage from './pages/JobPage'
import { getJob } from './services/jobsApi'

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/jobs/:id',
    element: <JobPage />,
    loader: ({ params }) => getJob(params.id),
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
