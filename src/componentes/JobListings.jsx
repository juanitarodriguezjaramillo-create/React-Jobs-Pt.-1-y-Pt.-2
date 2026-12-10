
import { useEffect, useState } from 'react'
import { getJobs } from '../services/jobsApi'
import JobListing from './JobListing'
import Spinner from './Spinner'

function JobListings({ isHome = false }) {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadJobs() {
      try {
        setLoading(true)
        setError('')

        const data = await getJobs()

        if (active) {
          setJobs(Array.isArray(data) ? data : [])
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Error al cargar los empleos')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadJobs()

    return () => {
      active = false
    }
  }, [])

  if (loading) {
    return <Spinner loading={loading} />
  }

  if (error) {
    return (
      <p className="text-red-600 text-center my-4">
        Error al cargar los empleos: {error}
      </p>
    )
  }

  const displayedJobs = isHome ? jobs.slice(0, 3) : jobs

  return (
    <section>
      {displayedJobs.length === 0 ? (
        <p className="text-center my-4">
          No hay empleos disponibles.
        </p>
      ) : (
        displayedJobs.map((job) => (
          <JobListing key={job.id} job={job} />
        ))
      )}
    </section>
  )
}

export default JobListings
