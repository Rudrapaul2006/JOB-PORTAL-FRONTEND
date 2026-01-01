import { Bookmark } from 'lucide-react'
import React from 'react'
import { Button } from './ui/button'
import { useNavigate } from 'react-router-dom'
import JobDetails from './JobDetails'
import { useSelector } from 'react-redux'

// Job card for jobs page - [link with jobs]
const Job = ({ job }) => {
    let naviget = useNavigate();
    let { singleJob } = useSelector((state) => state.job)


    let daysAgoFunC = (date) => {
        let jobDate = new Date(date);
        let currentDate = new Date();
        let timeDiff = currentDate - jobDate;
        let daysAgo = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        return daysAgo;
    }

    return (
        <>
            <div className='flex flex-col border border-gray-100 rounded-md shadow-lg px-4 py-1  cursor-pointer hover:shadow-xl hover:scale-102 duration-400  hover:text-[black]/80 hover:border-gray-200 mb-5'>

                {/* Realese date and BookMark - */}
                <div>
                    <div className='flex justify-between mt-1'>
                        {/* <div className='text-gray-600'>Posted {daysAgoFunC(job?.createdAt) === 0 ? "Today" : daysAgoFunC(job?.createdAt)} days ago</div> */}
                        <div className='text-gray-600'>Posted_At - [ {job.createdAt.split("T")[0]} ]</div>
                        <div className='border border-gray-100 rounded-full bg-gray-200 p-1 hover:bg-gray-300 duration-400'>
                            <Bookmark size={22} className='cursor-pointer rounded-full text-[black]/80' />
                        </div>
                    </div>
                </div>

                {/* company and company logo */}
                <div className='flex items-center gap-6 mt-3'>
                    <div className='flex items-center'>
                        <img src={job?.company?.logo} alt="" className=" w-16 h-16 object-contain
                                                                        rounded-xl bg-white border shadow-sm p-2
                                                                        duration-300"/>
                    </div>
                    <div>
                        <span className='text-lg font-semibold'>{job?.companyName}</span> <br />
                        {console.log(job)}
                        <span className='text-[16px] text-[black]/70'>{job.location}</span>
                    </div>
                </div>

                {/* Title and description - */}
                <div className='flex flex-col mt-2 mb-3'>
                    <div><h1 className='font-bold text-lg'>{job.title}</h1></div>
                    <div className='text-gray-700 text-sm'>
                        {/* {job.description.slice(0, 100)} */}
                    </div>
                </div>

                {/* Position's :- */}
                <div className='flex justify-between'>
                    <div className='border border-gray-200 bg-gray-100  px-2 py-1 rounded-md text-slate-600 text-sm'><p className='text-[12px] font-bold'>{job.role}</p></div>
                    <div className='border border-gray-200 bg-gray-100  px-2 py-1 rounded-md text-slate-600 text-sm'><p className='text-[12px] font-bold'>{job.jobType}</p></div>
                    <div className='border border-gray-200 bg-gray-100  px-2 py-1 rounded-md text-slate-600 text-sm'><p className='text-[12px] font-bold'>{job.salary}_rupees</p></div>
                </div>

                {/* Button's */}
                <div className='flex mt-4 gap-4 mb-2'>
                    <div>
                        <Button onClick={() => naviget(`/details/${job._id}`)} variant="outline" className="border border-blue-300 hover:scale-96 cursor-pointer duration-400 font-bold ">Details</Button>
                    </div>

                    <div>
                        <Button className="border border-purple-300 bg-purple-600 hover:bg-purple-700 hover:scale-96 cursor-pointer duration-400 font-bold " >Save for later</Button>
                    </div>
                </div>
            </div>


        </>
    )
}

export default Job
