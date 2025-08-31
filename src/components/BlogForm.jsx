// components/BlogForm.jsx
import { useEffect, useState } from "react";

export default function BlogForm({ initialData, onSubmit, onCancel }) {
  console.log("🚀 ~ BlogForm ~ initialData:", initialData)
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title || "");
            setContent(initialData.content || "");
        }
    }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;
    onSubmit({
      title,
      content,
      author: "ผู้ใช้", // mock data
      date: new Date().toLocaleDateString("th-TH"),
    });
    setTitle("");
    setContent("");
  };


  return (
    <form
      onSubmit={handleSubmit}
        className={`bg-white rounded-lg mb-6${!initialData ? " p-4" : ""} w-[1230px] mx-auto `}

    >
      <h2 className="font-semibold mb-3">{initialData ? "แก้ไขทความใหม่" : "เขียนบทความใหม่"}</h2>
      <input
        type="text"
        placeholder="ใส่หัวข้อบทความ"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 border rounded mb-3"
      />
      <textarea
        placeholder="เขียนเนื้อหาบทความ..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full p-2 border rounded mb-3"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="px-4 py-2 bg-black text-white rounded-lg cursor-pointer"
        >
          {initialData ? "บันทึกการแก้ไข" : "เผยแพร่บทความ"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-gray-200 rounded-lg cursor-pointer"
        >
          ยกเลิก
        </button>
      </div>
    </form>
  );
}
