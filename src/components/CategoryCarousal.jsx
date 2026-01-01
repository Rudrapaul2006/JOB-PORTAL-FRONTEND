import React from "react";
import { Button } from "./ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSearchQuery } from "./Redux/jobSlice";


let categories = [
  "Frontend Developer",
  "Backend Developer",
  "Graphic Designer",
  "Fullstack Developer",
];

let CategoryCarousel = () => {
  return (
    
    <div className=" mx-auto mt-5  w-95">

      <Carousel>
        <CarouselContent className="gap-3 px-2 ">
          {categories.map((category, index) => (
            <CarouselItem key={index} className="flex-shrink-1 w-10">
              <div className="h-15 border border-gray-200 rounded-3xl shadow-sm px-2 py-1 flex flex-col items-center justify-center bg-white">
                <h2 className=" text-sm font-medium text-gray-800 mb-2 text-center">
                  <button>{category}</button>
                </h2>
              </div>
            </CarouselItem>
          ))}
        

        </CarouselContent>

        <CarouselPrevious className="z-10 bg-gray-200 rounded-full p-2 hover:bg-gray-300 cursor-pointer">
          {"<"}
        </CarouselPrevious>

        <CarouselNext className="z-10 bg-gray-200 rounded-full p-2 hover:bg-gray-300 cursor-pointer">
          {">"}
        </CarouselNext>

      </Carousel>
    </div>
  );
};

export default CategoryCarousel;
