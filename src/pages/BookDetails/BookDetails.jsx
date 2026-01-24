import React, { useEffect } from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDB, addToStoredWishlist } from "../../utility/addToDB";
import { ToastContainer, toast } from "react-toastify";

const BookDetails = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { id } = useParams();
  const data = useLoaderData();
  const singleBook = data?.find((book) => String(book.bookId) === String(id));

  if (!data || !singleBook) {
    return (
      <div className="h-screen flex justify-center items-center">
        Loading Book Details...
      </div>
    );
  }

  const {
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
    bookId,
  } = singleBook;

  const handleMarkAsRead = (id) => {
    const result = addToStoredDB(id);
    if (result === "success") {
      toast.success("Book Added to Read List");
    } else {
      toast.error("You have already read this book!");
    }
  };

  const handleWishlist = (id) => {
    const result = addToStoredWishlist(id);
    if (result === "success") {
      toast.success("Book Added to Wishlist");
    } else if (result === "already-read") {
      toast.error("You have already read this book! Cannot add to wishlist.");
    } else {
      toast.warning("Book is already in your wishlist!");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 my-12 px-4 lg:px-0 max-w-7xl mx-auto min-h-[80vh]">
      <div className="bg-[#1313130D] rounded-2xl flex justify-center items-center p-12 lg:p-20">
        <img
          className="w-full max-w-[425px] h-auto rounded-lg shadow-sm"
          src={image}
          alt={bookName}
        />
      </div>

      <div className="flex flex-col">
        <h2 className="text-xl sm:text-2xl md:text-4xl font-medium md:font-bold text-[#131313] mb-4 font-playfair">
          {bookName}
        </h2>
        <p className="text-base md:text-xl font-medium text-[#131313CC] mb-4">
          By : {author}
        </p>
        <div className="border-y border-gray-200 py-3 mb-4 text-lg sm:text-xl font-medium text-[#131313CC]">
          {category}
        </div>
        <p className="text-[#131313B3] leading-7 mb-6">
          <span className="font-medium md:font-bold text-[#131313]">Review : </span>
          {review}
        </p>
        <div className="flex items-center gap-4 mb-6">
          <span className="font-medium md:font-bold text-[#131313]">Tag</span>
          <div className="flex gap-3">
            {tags?.map((tag, index) => (
              <span
                key={index}
                className="bg-[#23BE0A0D] text-[#23BE0A] px-4 py-1 rounded-full text-sm font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 mb-8">
          <table className="table-auto w-full max-w-sm text-left">
            <tbody>
              <tr>
                <td className="py-2 text-[#131313B3]">Number of Pages:</td>
                <td className="py-2 font-medium md:font-bold text-[#131313]">{totalPages}</td>
              </tr>
              <tr>
                <td className="py-2 text-[#131313B3]">Publisher:</td>
                <td className="py-2 font-medium md:font-bold text-[#131313]">{publisher}</td>
              </tr>
              <tr>
                <td className="py-2 text-[#131313B3]">Year of Publishing:</td>
                <td className="py-2 font-medium md:font-bold text-[#131313]">
                  {yearOfPublishing}
                </td>
              </tr>
              <tr>
                <td className="py-2 text-[#131313B3]">Rating:</td>
                <td className="py-2 font-medium md:font-bold text-[#131313]">{rating}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => handleMarkAsRead(bookId)}
            className="btn btn-outline border-gray-300 px-8 text-lg font-medium md:font-semibold capitalize hover:bg-[#1313131A] hover:text-black"
          >
            Read
          </button>
          <button
            onClick={() => handleWishlist(bookId)}
            className="btn bg-[#50B1C1] text-white px-8 text-lg font-medium md:font-semibold border-none capitalize hover:bg-[#3e8e9c]"
          >
            Wishlist
          </button>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default BookDetails;
