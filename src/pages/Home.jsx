// pages/BlogManagement.jsx
import { useState } from "react";
import BlogForm from "../components/BlogForm";
import BlogList from "../components/BlogList";
import Navbar from "../components/Navbar";

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const addBlog = (blog) => {
    setBlogs([{ ...blog, id: Date.now() }, ...blogs]);
    setShowForm(false);
  };

  const deleteBlog = (id) => {
    setBlogs(blogs.filter((b) => b.id !== id));
  };

  const handleEditOpen = () => setIsEditing(true);
  const handleEditClose = () => setIsEditing(false);

  const handleEditBlog = (updatedBlog) => {
  setBlogs(blogs.map(b => b.id === updatedBlog.id ? updatedBlog : b));
};

    const filteredBlogs = blogs.filter(
    (b) =>
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase())
    );
    console.log("🚀 ~ Home ~ filteredBlogs:", filteredBlogs)

  return (
    <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <div className="p-6 mb-6 flex gap-4 w-[1270px] mx-auto">
            <input
            type="text"
            placeholder="ค้นหาบทความ, ผู้เขียน..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-grow  p-3 border-gray-300 rounded shadow"
            />
            
            <button
            onClick={() => setShowForm(true)}
            className={`px-4 py-2 rounded-lg ${showForm || isEditing 
            ? "bg-gray-400 text-white cursor-not-allowed" 
            : "bg-black text-white cursor-pointer"
            }`}
            disabled={showForm || isEditing}
            >
            + &nbsp;&nbsp;&nbsp;&nbsp;เขียนบทความใหม่
            </button>
            
        </div>

      {/* Form */}
      {showForm && <BlogForm onSubmit={addBlog} onCancel={() => setShowForm(false)} />}

      {/* Blog List */}
        <BlogList
            blogs={blogs}
            onDelete={deleteBlog}
            onEdit={handleEditBlog}
            onEditStart={handleEditOpen}
            onEditEnd={handleEditClose}
            disableActions={showForm}
        />
      
    </div>
  );
}
