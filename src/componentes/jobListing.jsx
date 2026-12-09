
import { useState } from 'react'
import { HiLocationMarker } from 'react-icons/hi'
import { Link } from 'react-router'

const JobListing = ({ job }) => {
  const [showFullDescription, setFullDescription] = useState(false)

  // Evita errores si la descripción llega vacía o como null.
  const fullDescription = job.description || ''

  // Muestra solamente los primeros 90 caracteres.
  const description = showFullDescription
    ? fullDescription
    : fullDescription.substring(0, 90) +
      (fullDescription.length > 90 ? '...' : '')

  return (
    <div className="bg-white rounded-xl shadow-md relative">
      <div className="p-4">
        <div className="mb-6">
          <div className="text-gray-600 my-2">{job.type}</div>
          <h3 className="text-xl font-bold">{job.title}</h3>
        </div>

        <div className="mb-5">{description}</div>

        {fullDescription.length > 90 && (
          <button
            type="button"
            onClick={() => setFullDescription((prevState) => !prevState)}
            className="text-indigo-500 mb-5 hover:text-indigo-600"
          >
            {showFullDescription ? 'Leer menos' : 'Leer más'}
          </button>
        )}

        <h3 className="text-indigo-500 mb-2">{job.salary}</h3>

        <div className="border border-gray-100 mb-5"></div>

        <div className="flex flex-col lg:flex-row justify-between mb-4">
          <div className="text-orange-700 mb-3">
            <HiLocationMarker className="inline mb-1 mr-1" />
            {job.location}
          </div>

          <Link
            to={`/jobs/${job.id}`}
            className="h-[36px] bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-center text-sm"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  )
}

export default JobListing
