import React from 'react';
import { Link, useNavigate } from 'react-router';

const ErrorPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-100 px-6 py-12">
            <div className="text-center">
                {/* Error Code */}
                <h1 className="text-9xl font-black text-[#1313131A] absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
                    404
                </h1>

                {/* Content Area */}
                <div className="relative z-10">
                    <h2 className="text-4xl lg:text-6xl font-bold text-[#131313] mb-4 font-playfair">
                        Oops! Page Not Found
                    </h2>
                    <p className="text-lg text-[#13131399] mb-10 max-w-lg mx-auto leading-relaxed">
                        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/">
                            <button className="btn bg-[#23BE0A] hover:bg-[#1fa809] text-white border-none px-8 py-3 text-lg font-bold h-auto rounded-lg capitalize min-w-[180px]">
                                Go to Homepage
                            </button>
                        </Link>
                        
                        <button 
                            onClick={() => navigate(-1)} 
                            className="btn btn-outline border-[#23BE0A] text-[#23BE0A] hover:bg-[#23BE0A] hover:text-white px-8 py-3 text-lg font-bold h-auto rounded-lg capitalize min-w-[180px]"
                        >
                            Go Back
                        </button>
                    </div>
                </div>

                {/* Optional: Simple Illustration or Icon */}
                <div className="mt-16 opacity-20">
                     <svg className="w-24 h-24 mx-auto text-[#23BE0A]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;