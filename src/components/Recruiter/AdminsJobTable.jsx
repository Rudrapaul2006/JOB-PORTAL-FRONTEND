import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, MoreHorizontal, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import useGetAllAdminJobs from "../Hooks/useGetAllAdminJobs";
import { Button } from "../ui/button";
import axios from "axios";
import { job_end_point } from "../utils/Constant";
import { toast } from "sonner";
import { LuView } from "react-icons/lu";


let AdminsJobTable = () => {
  let { searchJobsByText, allAdminsJob } = useSelector((state) => state.job);
  let [filteredJobs, setFilteredJobs] = useState([]);
  let navigate = useNavigate();
  

  // fetch jobs
  useGetAllAdminJobs();

  // FILTER LOGIC
  useEffect(() => {
    let searchText = searchJobsByText?.toLowerCase() || "";

    let filtered = allAdminsJob.filter((job) =>
      job.role.toLowerCase().includes(searchText)
    );

    setFilteredJobs(filtered);
  }, [allAdminsJob, searchJobsByText]);


  //Delete :
  let handleDelete = async (jobId) => {
    let conformDelete = window.confirm("Are u sure , for delete this job ?")
    if (!conformDelete) return;

    try {
      let res = await axios.delete(`${job_end_point}/delete/${jobId}`, { withCredentials: true })
      if (res.data.success) {
        toast.success(res.data.meassage)

        setFilteredJobs((deleteJob) =>
          deleteJob.filter((job) => job._id !== jobId)
        )
      }
    } catch (error) {
      toast.error("Failed to delete job");
    }
  };

  return (
    <div className="mx-25 mt-9">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Company Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Action</TableHead>
            <TableHead>Remove</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filteredJobs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center">
                No jobs registered yet ..
              </TableCell>
            </TableRow>
          ) : (
            filteredJobs.map((job) => (
              <TableRow key={job._id}>
                <TableCell>{job.companyName}</TableCell>
                <TableCell>{job.role}</TableCell>
                <TableCell>
                  {job.createdAt?.split("T")[0]}
                </TableCell>

                <TableCell>
                  <Popover>
                    <PopoverTrigger className="cursor-pointer">
                      <MoreHorizontal />
                    </PopoverTrigger>

                    <PopoverContent className="flex flex-col w-40 justify-between cursor-pointer">
                      <div onClick={() =>
                        navigate(`/admin/updateJob/${job._id}`)
                      } className="flex p-1 items-center gap-4 rounded-md hover:bg-gray-300 duration-300 transition">
                        <Edit2 size={16} className="mt-1" />
                        <div className="font-semibold">Edit</div>
                      </div>
                      <div onClick={()=> navigate(`/admin/jobApplicant/${job._id}`)} className="flex gap-4 items-center p-1 rounded-md hover:bg-gray-300 duration-300 transition">
                        <div className="mt-1"><LuView /></div>
                        <div className="font-semibold">Applicant</div>
                      </div>
                    </PopoverContent>

                  </Popover>
                </TableCell>

                <TableCell className="w-55">
                  <Button
                    onClick={() => handleDelete(job._id)}
                    className="bg-red-600 hover:bg-red-700 cursor-pointer"
                  >
                    <Trash2 size={16} />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminsJobTable;
