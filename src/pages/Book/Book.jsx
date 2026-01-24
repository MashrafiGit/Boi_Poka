import React from 'react';
import { CiStar } from "react-icons/ci";
import { Link } from 'react-router-dom';

const Book = ({ singleBook }) => {
    const { bookName, author, bookId, image, rating, category, tags } = singleBook || {};

    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div className="card bg-base-100 border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                {/* Image Section */}
                <figure className="bg-[#F3F3F3] rounded-2xl py-8 flex justify-center">
                    <img
                        className="h-[166px] object-contain shadow-md"
                        src={image}
                        alt={bookName}
                    />
                </figure>

                {/* Content Section */}
                <div className="mt-6">
                    {/* Tags */}
                    <div className="flex gap-3 mb-4">
                        {tags.map((tag, index) => (
                            <span 
                                key={index} 
                                className="bg-[#23BE0A0D] text-[#23BE0A] px-4 py-1 rounded-full text-sm font-medium"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Title and Author */}
                    <h2 className="text-2xl font-bold text-[#131313] mb-3 leading-tight">
                        {bookName}
                    </h2>
                    <p className="text-[#131313CC] font-medium mb-5">
                        By : {author}
                    </p>

                    {/* Divider (Dashed) */}
                    <div className="border-t border-dashed border-gray-300 my-4"></div>

                    {/* Category and Rating */}
                    <div className="flex justify-between items-center text-[#131313CC] font-medium">
                        <span>{category}</span>
                        <div className="flex items-center gap-2">
                            <span>{rating.toFixed(2)}</span>
                            <CiStar className="text-xl" />
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;