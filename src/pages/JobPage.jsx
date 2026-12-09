
import { useLoaderData } from 'react-router'

function JobPage() {
  const job = useLoaderData()

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-md p-6">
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

            <p><strong>Empresa:</strong> {job.company.name}</p>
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
      </div>
    </main>
  )
}

export default JobPage
