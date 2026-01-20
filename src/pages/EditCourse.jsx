import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    difficulty: "",
  });

  const [loading, setLoading] = useState(true);

  /* Fetch existing course */
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/courses/${id}`)
      .then((res) => {
        setForm({
          title: res.data.title || "",
          description: res.data.description || "",
          price: res.data.price || "",
          category: res.data.category || "",
          difficulty: res.data.difficulty || "",
        });
      })
      .finally(() => setLoading(false));
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/courses/${id}`,
        form,
        { withCredentials: true }
      );
      alert("Course updated successfully");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Edit Course</h1>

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

        <button className="bg-blue-600 text-white p-2 rounded w-full hover:bg-blue-700">
          Update Course
        </button>
      </form>
    </div>
  );
};

export default EditCourse;
