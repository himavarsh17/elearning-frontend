import { useState } from "react";
import axios from "axios";

const Admin = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    difficulty: "",
  });

  const submit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/courses",
        form,
        { withCredentials: true }
      );
      alert("Course created successfully");
      setForm({
        title: "",
        description: "",
        price: "",
        category: "",
        difficulty: "",
      });
    } catch (err) {
      alert(err.response?.data?.message || "Admin only access");
    }
  };

  return (
    <div className="p-6 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Create Course</h1>

      <form onSubmit={submit} className="space-y-3">
        <input
          placeholder="Title"
          className="border p-2 w-full"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          required
        />

        <textarea
          placeholder="Description"
          className="border p-2 w-full"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
          required
        />

        <input
          placeholder="Price"
          type="number"
          className="border p-2 w-full"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <input
          placeholder="Category"
          className="border p-2 w-full"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />

        <input
          placeholder="Difficulty"
          className="border p-2 w-full"
          value={form.difficulty}
          onChange={(e) =>
            setForm({ ...form, difficulty: e.target.value })
          }
        />

        <button className="bg-green-600 text-white p-2 rounded w-full">
          Create Course
        </button>
      </form>
    </div>
  );
};

export default Admin;
