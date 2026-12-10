
import { useState } from 'react'
import { useLoaderData, useNavigate, Link } from 'react-router'
import { toast } from 'react-toastify'

const EditJobPage = ({ updateJobSubmit }) => {
  const job = useLoaderData()
  const navigate = useNavigate()

  const [title, setTitle] = useState(job.title || '')
  const [description, setDescription] = useState(job.description || '')
  const [type, setType] = useState(job.type || 'Full-Time')
  const [salary, setSalary] = useState(job.salary || 'Under $50K')
  const [location, setLocation] = useState(job.location || '')

  const [companyName, setCompanyName] = useState(
    job.company?.name || ''
  )
  const [companyDescription, setCompanyDescription] = useState(
    job.company?.description || ''
  )
  const [contactEmail, setContactEmail] = useState(
    job.company?.contactEmail || ''
  )
  const [contactPhone, setContactPhone] = useState(
    job.company?.contactPhone || ''
  )

  const [submitting, setSubmitting] = useState(false)

  const submitForm = async (event) => {
    event.preventDefault()

    if (submitting) return

    const jobData = {
      title: title.trim(),
      type,
      location: location.trim(),
      description: description.trim(),
      salary,
      company: {
        name: companyName.trim(),
        description: companyDescription.trim(),
        contactEmail: contactEmail.trim(),
        contactPhone: contactPhone.trim(),
      },
    }

    try {
      setSubmitting(true)

      await updateJobSubmit(job.id, jobData)

      toast.success('Empleo actualizado correctamente')

      navigate(`/jobs/${job.id}`)
    } catch (error) {
      console.error('Error al actualizar empleo:', error)
      toast.error(error.message || 'No se pudo actualizar el empleo')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="bg-indigo-50">
      <div className="container m-auto max-w-2xl py-12 px-4">
        <div className="bg-white px-6 py-8 shadow-md rounded-md border">

          <Link
            to={`/jobs/${job.id}`}
            className="text-indigo-600 hover:text-indigo-800 font-semibold"
          >
            ← Back to Job Details
          </Link>

          <form onSubmit={submitForm}>
            <h2 className="text-3xl text-center font-semibold my-6">
              Edit Job
            </h2>

            <div className="mb-4">
              <label htmlFor="type" className="block font-bold mb-2">
                Job Type
              </label>
              <select
                id="type"
                className="border rounded w-full py-2 px-3"
                value={type}
                onChange={(e) => setType(e.target.value)}
                required
              >
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Remote">Remote</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <div className="mb-4">
              <label htmlFor="title" className="block font-bold mb-2">
                Job Listing Name
              </label>
              <input
                id="title"
                type="text"
                className="border rounded w-full py-2 px-3"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                minLength={3}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="description" className="block font-bold mb-2">
                Description
              </label>
              <textarea
                id="description"
                className="border rounded w-full py-2 px-3"
                rows="4"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                minLength={10}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="salary" className="block font-bold mb-2">
                Salary
              </label>
              <select
                id="salary"
                className="border rounded w-full py-2 px-3"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                required
              >
                <option>Under $50K</option>
                <option>$50K - $60K</option>
                <option>$60K - $70K</option>
                <option>$70K - $80K</option>
                <option>$80K - $90K</option>
                <option>$90K - $100K</option>
                <option>$100K - $110K</option>
                <option>$110K - $120K</option>
                <option>$120K - $130K</option>
                <option>$130K - $140K</option>
                <option>$140K - $160K</option>
                <option>$100K - $125K</option>
                <option>$125K - $150K</option>
                <option>$150K - $175K</option>
                <option>$175K - $200K</option>
                <option>Over $200K</option>
              </select>
            </div>

            <div className="mb-4">
              <label htmlFor="location" className="block font-bold mb-2">
                Location
              </label>
              <input
                id="location"
                type="text"
                className="border rounded w-full py-2 px-3"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            <h3 className="text-2xl mb-5">Company Info</h3>

            <div className="mb-4">
              <label htmlFor="companyName" className="block font-bold mb-2">
                Company Name
              </label>
              <input
                id="companyName"
                type="text"
                className="border rounded w-full py-2 px-3"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="companyDescription" className="block font-bold mb-2">
                Company Description
              </label>
              <textarea
                id="companyDescription"
                className="border rounded w-full py-2 px-3"
                rows="4"
                value={companyDescription}
                onChange={(e) => setCompanyDescription(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="contactEmail" className="block font-bold mb-2">
                Contact Email
              </label>
              <input
                id="contactEmail"
                type="email"
                className="border rounded w-full py-2 px-3"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="contactPhone" className="block font-bold mb-2">
                Contact Phone
              </label>
              <input
                id="contactPhone"
                type="tel"
                className="border rounded w-full py-2 px-3"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-full w-full"
            >
              {submitting ? 'Saving...' : 'Update Job'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default EditJobPage
