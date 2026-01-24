import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { getStoredBook } from "../../utility/addToDB";
import { useLoaderData } from "react-router";

const getPath = (x, y, width, height) => {
  return `M${x},${y + height}C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
  ${x + width / 2}, ${y}
  C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width}, ${y + height}
  Z`;
};

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

const PagesToRead = () => {
  const allBooks = useLoaderData();
  const [readBooks, setReadBooks] = useState([]);

  useEffect(() => {
    const storedIds = getStoredBook() || [];
    if (allBooks?.length > 0) {
      // টাইপ mismatch দূর করতে String conversion ব্যবহার করা হয়েছে
      const filteredBooks = allBooks.filter((book) =>
        storedIds.some((id) => String(id) === String(book.bookId)),
      );

      const chartData = filteredBooks.map((book) => ({
        name: book.bookName,
        pages: book.totalPages,
      }));
      setReadBooks(chartData);
    }
  }, [allBooks]);

  const colors = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#FF0000",
    "#FFBB28",
  ];

  // যদি কোনো বই রিড লিস্টে না থাকে
  if (readBooks.length === 0) {
    return (
      <div className="h-[80vh] flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold mb-4">
          No books found in Read List!
        </h2>
        <p>Please add some books to your read list first.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto my-10 p-5 lg:p-20 bg-[#13131308] rounded-3xl min-h-[80vh] flex items-center justify-center">
      <ResponsiveContainer width="100%" height={500}>
        <BarChart
          data={readBooks}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#13131399", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#13131399" }}
          />
          <Bar
            dataKey="pages"
            shape={<TriangleBar />}
            label={{ position: "top" }}
          >
            {readBooks.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PagesToRead;
