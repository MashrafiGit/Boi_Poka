import React, { useEffect, useState } from "react";
import { useLoaderData, Link } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook, getStoredWishlist } from "../../utility/addToDB";
import { IoLocationOutline } from "react-icons/io5";
import { FiUsers } from "react-icons/fi";
import { MdOutlineStickyNote2 } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";

const ReadList = () => {
  const [readList, setReadList] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [sort, setSort] = useState("Sort By");
  const data = useLoaderData();

  useEffect(() => {
    if (data) {
      // Read List লোড করা
      const storedReadIds = getStoredBook();
      const myReadList = data.filter((book) =>
        storedReadIds.includes(book.bookId),
      );
      setReadList(myReadList);

      // Wishlist লোড করা
      const storedWishIds = getStoredWishlist();
      const myWishlist = data.filter((book) =>
        storedWishIds.includes(book.bookId),
      );
      setWishlist(myWishlist);
    }
  }, [data]);

  const handleSort = (type) => {
    const sortFn = (a, b) => {
      if (type === "Rating") return b.rating - a.rating;
      if (type === "Number of pages") return b.totalPages - a.totalPages;
      if (type === "Publisher year")
        return b.yearOfPublishing - a.yearOfPublishing;
    };
    setReadList([...readList].sort(sortFn));
    setWishlist([...wishlist].sort(sortFn));
    setSort(type);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-0 my-10">
      <div className="bg-[#1313130D] rounded-2xl py-8 mb-8">
        <h1 className="text-3xl font-medium text-center">Books</h1>
      </div>

      <div className="flex justify-center mb-10">
        <div className="dropdown dropdown-bottom">
          <div
            tabIndex={0}
            role="button"
            className="btn bg-[#23BE0A] text-white px-6 min-w-[160px]"
          >
            {sort} <IoIosArrowDown className="ml-2" />
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content z-[1] menu p-2 shadow bg-[#1313130D] rounded-box w-52"
          >
            <li>
              <a onClick={() => handleSort("Rating")}>Rating</a>
            </li>
            <li>
              <a onClick={() => handleSort("Number of pages")}>
                Number of pages
              </a>
            </li>
            <li>
              <a onClick={() => handleSort("Publisher year")}>Publisher year</a>
            </li>
          </ul>
        </div>
      </div>

      <Tabs>
        <TabList className="mb-8 border-b border-gray-200">
          <Tab>Read Books</Tab>
          <Tab>Wishlist Books</Tab>
        </TabList>

        <TabPanel>
          <div className="flex flex-col gap-6">
            {readList.length > 0 ? (
              readList.map((book) => (
                <HorizontalBookCard key={book.bookId} book={book} />
              ))
            ) : (
              <p className="text-center py-10 font-bold">
                No books in Read List
              </p>
            )}
          </div>
        </TabPanel>

        <TabPanel>
          <div className="flex flex-col gap-6">
            {wishlist.length > 0 ? (
              wishlist.map((book) => (
                <HorizontalBookCard key={book.bookId} book={book} />
              ))
            ) : (
              <p className="text-center py-10 font-bold">
                No books in Wishlist
              </p>
            )}
          </div>
        </TabPanel>
      </Tabs>
    </div>
  );
};

const HorizontalBookCard = ({ book }) => {
  const {
    bookId,
    bookName,
    author,
    image,
    rating,
    category,
    tags,
    totalPages,
    publisher,
    yearOfPublishing,
  } = book;
  return (
    <div className="card lg:card-side bg-base-100 border border-gray-200 p-6 gap-6 rounded-2xl">
      <figure className="bg-[#1313130D] rounded-2xl lg:w-60 p-6">
        <img src={image} alt={bookName} className="h-44 object-contain" />
      </figure>
      <div className="flex-1">
        <h2 className="text-2xl font-medium md:font-bold mb-3">{bookName}</h2>
        <p className="text-[#131313CC] font-medium mb-4">By : {author}</p>
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <span className="font-medium md:font-bold">Tag</span>
          {tags?.map((tag, idx) => (
            <span
              key={idx}
              className="bg-[#23BE0A0D] text-[#23BE0A] px-4 py-1 rounded-full text-sm font-medium"
            >
              #{tag}
            </span>
          ))}
          <div className="flex items-center gap-2 text-[#131313CC] ml-4">
            <IoLocationOutline /> Year: {yearOfPublishing}
          </div>
        </div>
        <div className="flex flex-wrap gap-6 mb-4 text-[#13131399] border-b pb-4">
          <div className="flex items-center gap-2">
            <FiUsers /> Publisher: {publisher}
          </div>
          <div className="flex items-center gap-2">
            <MdOutlineStickyNote2 /> Pages: {totalPages}
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="bg-[#328EFF26] text-[#328EFF] px-5 py-2 rounded-full text-sm">
            Category: {category}
          </span>
          <span className="bg-[#FFAC3326] text-[#FFAC33] px-5 py-2 rounded-full text-sm">
            Rating: {rating}
          </span>
          <Link to={`/bookDetails/${bookId}`}>
            <button className="btn bg-[#23BE0A] text-white rounded-full px-6 min-h-0 h-11">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ReadList;
