
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router'

import { ToastContainer } from 'react-toastify'

import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import JobPage from './pages/JobPage'
import AddJobPage from './pages/AddJobPage'
import EditJobPage from './pages/EditJobPage'
import JobListings from './componentes/JobListings'

import {
  getJob,
  createJob,
  updateJob,
} from './services/jobsApi'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'jobs',
        element: <JobListings />,
      },
      {
        path: 'add-job',
        element: <AddJobPage addJobSubmit={createJob} />,
      },
      {
        path: 'jobs/edit/:id',
        element: <EditJobPage updateJobSubmit={updateJob} />,
        loader: ({ params }) => getJob(params.id),
      },
      {
        path: 'jobs/:id',
        element: <JobPage />,
        loader: ({ params }) => getJob(params.id),
      },
      {
        path: '*',
        element: (
          <h1 className="text-center text-3xl mt-20">
            404 - Página no encontrada
          </h1>
        ),
      },
    ],
  },
])

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer />
    </>
  )
}

export default App
