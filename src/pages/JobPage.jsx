
import {useLoaderData,Link,useNavigate,} from 'react-router'

import { deleteJob } from '../services/jobsApi'
import { toast } from 'react-toastify'

function JobPage() {
  const job = useLoaderData()
  const navigate = useNavigate()

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      '¿Estás segur@ de que deseas eliminar este empleo?'
    )

    if (!confirmDelete) return

    try {
      await deleteJob(job.id)

      toast.success('Empleo eliminado correctamente')

      navigate('/jobs')
    } catch (error) {
      console.error('Error al eliminar el empleo:', error)

      toast.error(
        error.message || 'No se pudo eliminar el empleo'
      )
    }
  }

  return (
    <main className="container mx-auto px-4 py-8">

      <Link
        to="/jobs"
        className="text-indigo-600 hover:text-indigo-800 font-semibold"
      >
        ← Back to Job Listings
      </Link>

      <div className="bg-white rounded-xl shadow-md p-6 mt-4">

        <h1 className="text-3xl font-bold mb-4">
          {job.title}
        </h1>

        <div className="space-y-3">
          <p>
            <strong>Tipo de empleo:</strong> {job.type}
          </p>

          <p>
            <strong>Ubicación:</strong> {job.location}
          </p>

          <p>
            <strong>Descripción:</strong>{' '}
            {job.description || 'Sin descripción disponible'}
          </p>

          <p>
            <strong>Salario:</strong> {job.salary}
          </p>
        </div>

        {job.company && (
          <div className="border-t mt-6 pt-5">

            <h2 className="text-xl font-bold mb-3">
              Información de la empresa
            </h2>

            <p>
              <strong>Empresa:</strong> {job.company.name}
            </p>

            <p>
              <strong>Descripción:</strong>{' '}
              {job.company.description || 'Sin descripción disponible'}
            </p>

            <p>
              <strong>Correo:</strong> {job.company.contactEmail}
            </p>

            <p>
              <strong>Teléfono:</strong>{' '}
              {job.company.contactPhone || 'No disponible'}
            </p>

          </div>
        )}

        <div className="border-t mt-6 pt-5 flex flex-wrap gap-3">

          <Link
            to={`/jobs/edit/${job.id}`}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2 rounded-md"
          >
            Edit Job
          </Link>

          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-md"
          >
            Delete Job
          </button>

        </div>
      </div>
    </main>
  )
}

export default JobPage
