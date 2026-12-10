
import HomeCards from "../componentes/HomeCards"
import JobListings from "../componentes/JobListings"
import ViewAllJobs from "../componentes/ViewAllJobs"

const HomePage = () => {
  return (
    <>
      <HomeCards />

      <JobListings isHome={true} />

      <ViewAllJobs />
    </>
  )
}

export default HomePage
