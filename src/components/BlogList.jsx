// components/BlogList.jsx
import BlogItem from "./BlogItem";

export default function BlogList({ blogs, onDelete, onEdit, onEditStart, onEditEnd, disableActions }) {
  if (blogs.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-10">
        ยังไม่มีบทความ เริ่มเขียนบทความแรกของคุณกันเถอะ!
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      {blogs.map((blog) => (
        <BlogItem key={blog.id} blog={blog} onDelete={onDelete} onEdit={onEdit} onEditStart={onEditStart} onEditEnd={onEditEnd} disableActions={disableActions}  />
      ))}
    </div>
  );
}
