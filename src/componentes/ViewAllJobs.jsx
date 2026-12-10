
import { Link } from 'react-router'

const ViewAllJobs = () => {
  return (
    <section className="my-8 text-center">
      <Link
        to="/jobs"
        className="inline-block bg-black text-white rounded-xl px-4 py-2 hover:bg-gray-700"
      >
        Browse Jobs
      </Link>
    </section>
  )
}

export default ViewAllJobs
