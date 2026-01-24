import React from "react";
import { Link } from "react-router";
import bookimage from "../../assets/books.jpg";

const Banner = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-0">
      <div className="hero bg-[#1313130D] rounded-3xl min-h-fit lg:min-h-[600px] py-12 lg:py-20 px-6 md:px-12 lg:px-28 my-6 lg:my-10">
        <div className="hero-content flex-col lg:flex-row-reverse gap-8 md:gap-12 lg:gap-24 p-0">
          <div className="flex-1 flex justify-center lg:justify-end w-full">
            <img
              src={bookimage}
              className="w-full md:w-64 lg:w-full max-w-sm rounded-lg shadow-sm"
              alt="Boi Poka Banner"
            />
          </div>

          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-[26px] md:text-5xl lg:text-6xl font-medium leading-snug md:leading-tight lg:leading-[74px] text-[#131313] font-playfair">
              Books to freshen up your bookshelf
            </h1>
            <div className="mt-6 md:mt-8 lg:mt-12">
              <Link to="/readList">
                <button className="btn bg-[#23BE0A] hover:bg-[#1fa809] text-white border-none px-6 lg:px-7 py-[11px] lg:py-[14px] text-base md:text-lg h-auto rounded-lg capitalize">
                  View The List
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
