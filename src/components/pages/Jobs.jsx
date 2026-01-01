import React from 'react'
import NavBar from '../shared/NavBar'
import FilterdCard from '../FilterdCard'
import Job from '../Job'
import Footer from '../Footer'
import { useSelector } from 'react-redux'
import { all } from 'axios'
import JobDetails from '../JobDetails'
import GetAllJobs from '../Hooks/GetAllJobs'

// let jobArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]

// (Jobs) page jobs -
const Jobs = () => {
    GetAllJobs();
    let { alljobs } = useSelector((state) => state.job);
    return (
        <>
            <NavBar />

            <div className="flex mx-25 gap-3 mt-6">

                <div className="w-54 h-[80vh] rounded-md sticky top-22">
                    <FilterdCard />
                </div>

                <div className="flex-1 border-none">
                    {alljobs.length <= 0 ? (
                        <span className="text-gray-500 text-lg font-medium">Job not found</span>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                            {alljobs.map((job) => (
                                <div key={job._id}>
                                    <Job job={job} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </>
    )
}

export default Jobs
