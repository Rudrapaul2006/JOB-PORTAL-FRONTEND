import React, { useState } from 'react'
import { CiSearch } from "react-icons/ci";
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchQuery } from './Redux/jobSlice';

const HeroSection = () => {
    // let [query , setQuery] = useState("");
    // let dispatch = useDispatch();
    // let navigate = useNavigate();

    // let searchHandler = () => {
    //     dispatch(setSearchQuery(query));
    //     // navigate("/browse")
    // }
    return (
        <>
            <div className="flex flex-col items-center justify-center text-center px-4 py-7 bg-white">

                <h4 className="mt-6 bg-gray-100 text-red-500 font-bold px-20 py-2 rounded-full">
                    No. One Job Hunt
                </h4>

                
                <div className="mt-3">
                    <div className="font-bold text-5xl leading-tight">
                        Search And Apply &
                    </div>
                    <h1 className="font-bold text-6xl mt-1">
                        Get Your <span className="text-emerald-600">Dream Job</span>
                    </h1>
                </div>

                <p className="mt-4 text-gray-500 max-w-2xl">
                    Discover thousands of opportunities across industries and kickstart your career journey today
                </p>

                {/* <div className="flex mt-10 w-full max-w-2xl bg-white shadow-md hover:shadow-lg transition-all duration-300 rounded-full overflow-hidden border border-gray-200">
                    <input
                        type="text"
                        placeholder="Find your dream job..."
                        onChange={(e) => setQuery(e.target.value)}
                        className="cursor-pointer w-full px-6 py-3 text-gray-700 placeholder-gray-400 bg-transparent focus:outline-none"
                    />
                    <button
                        onClick={searchHandler}
                        className=" cursor-pointer flex items-center justify-center py-2 px-5 bg-emerald-500 hover:bg-emerald-600 shadow-3xl text-white transition-all duration-300"
                    >
                        <CiSearch size={30} />
                    </button>
                </div> */}

            </div>

        </>
    )
}

export default HeroSection
