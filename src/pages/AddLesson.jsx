import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const AddLesson = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    contentHtml: "",
    order: 1,
  });

  const submit = async (e) => {
    e.preventDefault();

    await axios.post(
      `http://localhost:5000/api/courses/${id}/lessons`,
      form,
      { withCredentials: true }
    );

    alert("Lesson added");
    navigate(`/courses/${id}`);
  };

  return (
    <div className="p-6 max-w-md">
      <h1 className="text-xl font-bold mb-4">Add Lesson</h1>

      <form onSubmit={submit} className="space-y-3">
        <input
          placeholder="Lesson title"
          className="border p-2 w-full"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
          required
        />

        <textarea
          placeholder="Lesson content (HTML allowed)"
          className="border p-2 w-full"
          value={form.contentHtml}
          onChange={(e) =>
            setForm({ ...form, contentHtml: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Order"
          className="border p-2 w-full"
          value={form.order}
          onChange={(e) =>
            setForm({ ...form, order: e.target.value })
          }
        />

        <button className="bg-blue-600 text-white p-2 rounded w-full">
          Add Lesson
        </button>
      </form>
    </div>
  );
};

export default AddLesson;
