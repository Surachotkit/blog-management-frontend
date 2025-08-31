// components/BlogItem.jsx
import { LuUser } from "react-icons/lu";
import { CiCalendar } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FiEdit } from "react-icons/fi";
import { LuEye } from "react-icons/lu";
import { Link } from "react-router-dom";
import { useState } from "react";
import BlogForm from "./BlogForm";

export default function BlogItem({ blog, onEdit, onDelete, onEditStart, onEditEnd, disableActions }) {
    const [isEditing, setIsEditing] = useState(false);

  const handleEdit = (updatedBlog) => {
    onEdit({ ...blog, ...updatedBlog, id: blog.id });
    setIsEditing(false);
    onEditEnd();
  };
    console.log("🚀 ~ BlogItem ~ isEditing:", isEditing)


  return (
    <div className="bg-white p-4 rounded-lg ">
        {isEditing ? (
        <BlogForm
          initialData={blog}
          onSubmit={handleEdit}
        onCancel={() => {
        setIsEditing(false);
        onEditEnd();
        }}
        />
      ) : (
        <>
        <div className="bg-white p-4 rounded-lg w-[1200px]">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold">{blog.title}</h3>
            <div className="flex gap-2 ">
              {/* <button className="px-3 py-1 border rounded hover:bg-gray-100 cursor-pointer">
                <LuEye />
              </button> */}
              {/* edit */}
              <button
                // className="px-3 py-1 border rounded hover:bg-gray-100 cursor-pointer"
                  className={`
                ${disableActions ? " text-gray-400  cursor-not-allowed" : " py-1 border-gray-200 rounded cursor-pointer"}
                `}
                onClick={() => {
                    setIsEditing(true);
                    onEditStart();
                }}
                disabled={disableActions}
              >
                <FiEdit />
              </button>
              <button
                onClick={() => onDelete(blog.id)}
                // className="px-3 py-1 border rounded text-red-500 hover:bg-gray-100 cursor-pointer"
                className={`${disableActions ? " text-gray-400  cursor-not-allowed" : " py-1 border-gray-200 rounded cursor-pointer"}
                `}
                disabled={disableActions}
              >
                <RiDeleteBin6Line />
              </button>
            </div>
          </div>
          <div className="flex gap-4 text-sm text-gray-500 mb-2">
            <div className="flex justify-center items-center gap-1"><LuUser /> {blog.author}</div>
            <div className="flex justify-center items-center gap-1"><CiCalendar /> {blog.date}</div>
          </div>
          <p className="text-gray-700 mb-2">{blog.content}</p>
          <Link
            to={`/blog/${blog.id}`}
            className="text-blue-600 hover:underline text-sm"
          >
            อ่านเพิ่มเติม
          </Link>
        </div>
        </>
      )}
      
    </div>
  );
}
