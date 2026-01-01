// NavBar.jsx  (AS-IT-IS — koi fix / change nahi)

import React, { useEffect } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { Button } from "../ui/button";
import { CgProfile } from "react-icons/cg";
import { IoIosLogOut } from "react-icons/io";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { api_end_point } from "../utils/Constant";
import axios from "axios";
import { toast } from "sonner";
import { setUser, clearUser } from "../Redux/authSlice";
import { CiLogout } from "react-icons/ci";
import { NavLink } from "react-router-dom";


let NavBar = () => {
  let { user, loading } = useSelector((store) => store.auth);
  let dispatch = useDispatch();
  let navigate = useNavigate();

  let logout = async () => {
    try {
      await axios.get(`${api_end_point}/user/logout`, {
        withCredentials: true,
      });

      dispatch(clearUser());
      navigate("/");
      toast.success("Logged out successfully!");
    } catch (error) {
      toast.error("Logout failed!");
    }
  };

  useEffect(() => {
    let fetchUser = async () => {
      try {
        let res = await axios.get(`${api_end_point}/user/profile`, {
          withCredentials: true,
        });

        if (res.data.success) {
          dispatch(setUser(res.data.user));
        } else {
          dispatch(clearUser());
        }
      } catch (error) {
        dispatch(clearUser());
      }
    };

    fetchUser();
  }, [dispatch]);

  if (loading) return null;

  return (
    <>
      <div className="border sticky top-0 z-50 bg-white h-[4rem] flex justify-between items-center">

        <div className="text-[25px] font-bold cursor-pointer mx-25">
          <Link to="">
            <span>Job</span>
            <span className="text-red-500">Portal</span>
          </Link>
        </div>

        <div className="list-none flex items-center text-[17px]">

          <div className="flex items-center gap-8 font-medium text-gray-700">
            {user && user?.role === "recruiter" ? (
              <>
                <NavLink to="/admin/companies">
                  {({ isActive }) => (
                    <li
                      className={`list-none cursor-pointer transition-colors duration-200
                      ${isActive ? "text-green-600" : "hover:text-green-600"}`}
                    >
                      Companies
                    </li>
                  )}
                </NavLink>

                <NavLink to="/admin/jobs">
                  {({ isActive }) => (
                    <li
                      className={`list-none cursor-pointer transition-colors duration-200
                      ${isActive ? "text-green-600" : "hover:text-green-600"}`}
                    >
                      Jobs
                    </li>
                  )}
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/">
                  {({ isActive }) => (
                    <li
                      className={`list-none cursor-pointer transition-colors duration-200
                      ${isActive ? "text-green-600" : "hover:text-green-600"}`}
                    >
                      Home
                    </li>
                  )}
                </NavLink>

                <NavLink to="/jobs">
                  {({ isActive }) => (
                    <li
                      className={`list-none cursor-pointer transition-colors duration-200
                      ${isActive ? "text-green-600" : "hover:text-green-600"}`}
                    >
                      Job
                    </li>
                  )}
                </NavLink>

                {/* <NavLink to="/browse">
                  {({ isActive }) => (
                    <li
                      className={`list-none cursor-pointer transition-colors duration-200
            ${isActive ? "text-green-600" : "hover:text-green-600"}`}
                    >
                      Browse
                    </li>
                  )}
                </NavLink> */}
              </>
            )}
          </div>

          {!user ? (
            <div className="flex items-center gap-4 mx-25">
              <Link to="/login"><button className="px-5.5 py-1 rounded-md bg-[#0daa4c] text-white font-semibold shadow-md hover:bg-[#06913e] hover:shadow-lg active:scale-95 transition-all duration-200 cursor-pointer">Login</button></Link>
              <Link to="/signup"><button className="px-4 py-1 rounded-md bg-[#6366F1] text-white font-semibold shadow-md hover:bg-[#4F46E5] active:scale-95 transition-all duration-200 cursor-pointer">Sign up</button></Link>
            </div>
          ) : (
            <div className="mx-25">
              <Popover>
                <PopoverTrigger>
                  <Avatar className="">
                    <AvatarImage
                      className="cursor-pointer size-12 border-2 flex items-center mt-1 p-1 rounded-full"
                      src={user?.profilePic || "https://github.com/shadcn.png"}
                    />
                  </Avatar>
                </PopoverTrigger>

                <PopoverContent>
                  <div className="flex items-center gap-5 mb-5">
                    <Avatar>
                      <AvatarImage
                        className="size-9 rounded-full"
                        src={user?.profilePic || "https://github.com/shadcn.png"}
                      />
                    </Avatar>

                    <div>
                      <h1>{user?.fullname}</h1>
                      <h4>{user?.bio}</h4>
                    </div>
                  </div>

                  {
                    user && user.role !== "recruiter" ? (
                      <>
                        <div className="flex items-center">
                          <CgProfile size={23} />
                          <Button variant="link">
                            <Link className="cursor-pointer" to="/profile">View Profile</Link>
                          </Button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div>You are a Recruiter you dont have any profile ..</div>
                      </>)
                  }

                  <div className="flex items-center mt-2">
                    <CiLogout className="mt-1" size={23} />
                    <Button variant="link" className="cursor-pointer" onClick={logout}>
                      Logout
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          )}
        </div>
      </div>

      <Outlet />
    </>
  );
};

export default NavBar;
