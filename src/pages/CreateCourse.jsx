import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateCourse = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    difficulty: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:5000/api/courses",
      form,
      { withCredentials: true }
    );

    navigate("/");
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Create Course</h1>

      <form onSubmit={submit} className="space-y-3">
        <input name="title" placeholder="Title" onChange={handleChange} className="w-full border p-2" />
        <textarea name="description" placeholder="Description" onChange={handleChange} className="w-full border p-2" />
        <input name="price" placeholder="Price" onChange={handleChange} className="w-full border p-2" />
        <input name="category" placeholder="Category" onChange={handleChange} className="w-full border p-2" />
        <input name="difficulty" placeholder="Difficulty" onChange={handleChange} className="w-full border p-2" />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Create
        </button>
      </form>
    </div>
  );
};

export default CreateCourse;
