
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'

const AddJobPage = ({ addJobSubmit }) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState('Full-Time')
  const [salary, setSalary] = useState('Under $50K')
  const [location, setLocation] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [companyDescription, setCompanyDescription] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const navigate = useNavigate()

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

      await addJobSubmit(jobData)

      toast.success('Empleo agregado correctamente')

      navigate('/')
    } catch (error) {
      console.error('Error al crear empleo:', error)

      toast.error(
        error.message || 'No se pudo agregar el empleo'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="bg-indigo-50">
      <div className="container m-auto max-w-2xl py-24">
        <div className="bg-white px-6 py-8 mb-4 shadow-md rounded-md border m-4 md:m-0">

          <form onSubmit={submitForm}>
            <h2 className="text-3xl text-center font-semibold mb-6">
              Add Job
            </h2>

            <div className="mb-4">
              <label htmlFor="type" className="block text-gray-700 font-bold mb-2">
                Job Type
              </label>

              <select
                id="type"
                className="border rounded w-full py-2 px-3"
                value={type}
                onChange={(e) => setType(e.target.value)}
                required
              >
                <option>Full-Time</option>
                <option>Part-Time</option>
                <option>Remote</option>
                <option>Internship</option>
                <option>Contract</option>
              </select>
            </div>

            <div className="mb-4">
              <label htmlFor="title" className="block text-gray-700 font-bold mb-2">
                Job Listing Name
              </label>

              <input
                type="text"
                id="title"
                className="border rounded w-full py-2 px-3"
                placeholder="Senior React Developer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                minLength={3}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="description" className="block text-gray-700 font-bold mb-2">
                Description
              </label>

              <textarea
                id="description"
                className="border rounded w-full py-2 px-3"
                rows="4"
                placeholder="Job duties, expectations and requirements"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                minLength={10}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="salary" className="block text-gray-700 font-bold mb-2">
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
              <label htmlFor="location" className="block text-gray-700 font-bold mb-2">
                Location
              </label>

              <input
                type="text"
                id="location"
                className="border rounded w-full py-2 px-3"
                placeholder="Company Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            <h3 className="text-2xl mb-5">Company Info</h3>

            <div className="mb-4">
              <label htmlFor="companyName" className="block text-gray-700 font-bold mb-2">
                Company Name
              </label>

              <input
                type="text"
                id="companyName"
                className="border rounded w-full py-2 px-3"
                placeholder="Company Name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="companyDescription" className="block text-gray-700 font-bold mb-2">
                Company Description
              </label>

              <textarea
                id="companyDescription"
                className="border rounded w-full py-2 px-3"
                rows="4"
                placeholder="What does your company do?"
                value={companyDescription}
                onChange={(e) => setCompanyDescription(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="contactEmail" className="block text-gray-700 font-bold mb-2">
                Contact Email
              </label>

              <input
                type="email"
                id="contactEmail"
                className="border rounded w-full py-2 px-3"
                placeholder="Email address"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="contactPhone" className="block text-gray-700 font-bold mb-2">
                Contact Phone
              </label>

              <input
                type="tel"
                id="contactPhone"
                className="border rounded w-full py-2 px-3"
                placeholder="Optional phone"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
              />
            </div>

            <button
              className="bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-full w-full"
              type="submit"
              disabled={submitting}
            >
              {submitting ? 'Guardando...' : 'Add Job'}
            </button>
          </form>

        </div>
      </div>
    </section>
  )
}

export default AddJobPage
