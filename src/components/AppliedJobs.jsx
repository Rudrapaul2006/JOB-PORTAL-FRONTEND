import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCaption, TableHead, TableHeader, TableRow, TableCell } from './ui/table';
import axios from 'axios';
import { applicant_end_point } from './utils/Constant';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { GrHide } from "react-icons/gr";

let AppliedJobs = () => {
    let [applicant, setApplicant] = useState([]);

    let [hide, setHide] = useState([]);
    let [show, setShow] = useState([]);
    // Handels :
    let hideJob = (id) => {
        setHide((prev) => [...prev, id])
    }
    let unHideJob = (id) => {
        setHide((prev) => prev.filter((jobId) => jobId !== id))
    }
    //Filters : 
    let visibleApplicants = applicant.filter((appli) => !hide.includes(appli._id));

    let hiddenApplicants = applicant.filter(
        (appli) => hide.includes(appli._id)
    );

    //Fetch the applicants : 
    useEffect(() => {
        let fetchJob = async () => {
            try {
                let res = await axios.get(`${applicant_end_point}/get`, { withCredentials: true });
                if (res.data.success) {
                    // console.log(res.data.applications);
                    setApplicant(res.data.applications)
                }
            } catch (error) {
                console.log("error");
            }
        }
        fetchJob()
    }, [])

    return (
        <div className="overflow-x-auto pb-7 mt-5 mx-5">
            <Table className="w-full mb-5">

                <TableHeader>
                    <TableRow className="bg-gray-100">
                        <TableHead className="border px-11 py-2 text-left">Date</TableHead>
                        <TableHead className="border px-15 py-2 text-left">Company</TableHead>
                        <TableHead className="border px-13 py-2 text-left">Job Role</TableHead>
                        <TableHead className="border px-15 py-2 text-left">Location</TableHead>
                        <TableHead className="border px-13 py-2 text-left">Status</TableHead>
                        <TableHead className="border px-15 py-2 text-left">action</TableHead>
                        <TableHead className="border px-4 py-2 text-left">Hide</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody className="">
                    {applicant.map((appli, index) => (
                        <TableRow
                            key={index}
                            className="hover:bg-gray-50 transition-colors border-b">
                            <TableCell className="border px-11 py-2"> {new Date(appli?.createdAt).toLocaleString()}</TableCell>
                            <TableCell className="border px-15 py-2">{appli?.job?.company?.companyName}</TableCell>
                            <TableCell className="border px-13 py-2">{appli?.job?.role}</TableCell>
                            <TableCell className="border px-15 py-2">{appli?.job?.location}</TableCell>
                            <TableCell className="border px-13 py-2">
                                <span
                                    className={`px-2 py-1 rounded-full text-sm font-medium ${appli.status === 'Pending'
                                        ? 'bg-yellow-100 text-yellow-900'
                                        : appli.status.toLowerCase() === 'rejected'
                                            ? 'bg-red-100 text-red-800'
                                            : 'bg-green-100 text-green-800'
                                        }`}
                                >
                                    {appli.status}
                                </span>
                            </TableCell>

                            <TableCell className="border px-11 py-2">
                                <Popover>
                                    <PopoverTrigger className="cursor-pointer hover:text-[red] hover:underline">View Job Details</PopoverTrigger>
                                    <PopoverContent className="w-80 p-4">
                                        <div className="space-y-3">

                                            <h1 className="text-lg font-semibold text-gray-900">
                                                {appli.job.companyName}
                                            </h1>

                                            <p className="text-sm text-gray-600">
                                                <span className="font-medium">Role:</span>{' '}
                                                {appli.job?.role}
                                            </p>

                                            <p className="text-sm text-gray-600">
                                                <span className="font-medium">Location:</span>{' '}
                                                {appli.job.location}
                                            </p>

                                            <p className="text-sm text-gray-600">
                                                <span className="font-medium">Job Type:</span>{' '}
                                                {appli.job.jobType}
                                            </p>

                                            <p className="text-sm text-gray-600">
                                                <span className="font-medium">Experience:</span>{' '}
                                                {appli.job.experience} years
                                            </p>

                                            <p className="text-sm text-gray-600">
                                                <span className="font-medium">Open Positions:</span>{' '}
                                                {appli.job.position}
                                            </p>

                                            <p className="text-sm text-gray-600">
                                                <span className="font-medium">Salary:</span>{' '}
                                                ₹{appli.job.salary}
                                            </p>

                                            <div>
                                                <p className="font-medium text-sm text-gray-700 mb-1">
                                                    Requirements:
                                                </p>
                                                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                                    {appli.job.requirements?.map((req, index) => (
                                                        <li key={index}>{req}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </PopoverContent>

                                </Popover>
                            </TableCell>

                            <TableCell className="border px-4 py-2">
                                <GrHide size={22} className='hover:text-[red] cursor-pointer' />
                            </TableCell>

                        </TableRow>
                    ))}

                </TableBody>


            </Table>
        </div>
    );
};

export default AppliedJobs;
