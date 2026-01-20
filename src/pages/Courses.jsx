import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

/* ================= DEFAULT COURSE ================= */
const emptyCourse = {
  title: "",
  description: "",
  price: "",
  category: "",
  difficulty: "",
};

const Courses = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState([]);

  /* ================= ADMIN STATES ================= */
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [courseForm, setCourseForm] = useState(emptyCourse);

  const [showLessonModal, setShowLessonModal] = useState(false);
  const [lessonCourseId, setLessonCourseId] = useState(null);
  const [lesson, setLesson] = useState({
    title: "",
    contentHtml: "",
    order: 1,
  });

  /* ================= FETCH COURSES ================= */
  useEffect(() => {
    const fetchCourses = async () => {
      const res = await axios.get("http://localhost:5000/api/courses");
      setCourses(res.data);
    };
    fetchCourses();
  }, []);

  /* ================= FETCH ENROLLMENTS ================= */
  useEffect(() => {
  const fetchEnrollments = async () => {
    if (!user || user.role === "admin") {
      setEnrolledIds([]);
      return;
    }

    const res = await axios.get(
      "http://localhost:5000/api/enrollments/me",
      { withCredentials: true }
    );

    // 🔒 SAFE FILTER + STRING NORMALIZATION
    const ids = res.data
      .filter(e => e.courseId) // avoid deleted courses
      .map(e => String(e.courseId._id));

    setEnrolledIds(ids);
  };

  fetchEnrollments();
}, [user]);


  /* ================= ENROLL ================= */
  const enroll = async (courseId) => {
  if (!user) return navigate("/login");

  try {
    await axios.post(
      "http://localhost:5000/api/enrollments",
      { courseId },
      { withCredentials: true }
    );

    // 🔒 FORCE UI STATE
    setEnrolledIds(prev =>
      prev.includes(String(courseId))
        ? prev
        : [...prev, String(courseId)]
    );
  } catch (err) {
    alert("Enroll failed");
  }
};


  /* ================= SAVE COURSE ================= */
  const saveCourse = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(
        `http://localhost:5000/api/courses/${editId}`,
        courseForm,
        { withCredentials: true }
      );
    } else {
      await axios.post(
        "http://localhost:5000/api/courses",
        courseForm,
        { withCredentials: true }
      );
    }

    setShowCourseModal(false);
    setEditId(null);
    setCourseForm(emptyCourse);

    const res = await axios.get("http://localhost:5000/api/courses");
    setCourses(res.data);
  };

  /* ================= DELETE COURSE ================= */
  const deleteCourse = async (id) => {
    if (!window.confirm("Delete this course?")) return;

    await axios.delete(
      `http://localhost:5000/api/courses/${id}`,
      { withCredentials: true }
    );

    setCourses((prev) => prev.filter((c) => c._id !== id));
    setEnrolledIds((prev) =>
      prev.filter((cid) => cid !== String(id))
    );
  };

  /* ================= ADD LESSON ================= */
  const saveLesson = async (e) => {
    e.preventDefault();

    await axios.post(
      `http://localhost:5000/api/courses/${lessonCourseId}/lessons`,
      lesson,
      { withCredentials: true }
    );

    setShowLessonModal(false);
    setLesson({ title: "", contentHtml: "", order: 1 });
  };

  return (
    <div className="p-6 min-h-screen dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-6 dark:text-white">
        Courses
      </h1>

      {/* ADMIN CREATE BUTTON */}
      {user?.role === "admin" && (
        <button
          onClick={() => {
            setEditId(null);
            setCourseForm(emptyCourse);
            setShowCourseModal(true);
          }}
          className="mb-6 bg-green-600 text-white px-4 py-2 rounded"
        >
          + Create Course
        </button>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        {courses.map((course) => {
          const isEnrolled = enrolledIds.includes(
            String(course._id)
          );

          return (
            <div
              key={course._id}
              className="course-card border p-5 rounded-xl bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white"

            >
              <h2
                onClick={() =>
                  navigate(`/courses/${course._id}`)
                }
                className="text-xl font-semibold text-blue-600 cursor-pointer"
              >
                {course.title}
              </h2>

              <p className="text-gray-600 dark:text-gray-300 mb-2">
                {course.description}
              </p>

              <p>Category: {course.category}</p>
              <p>Difficulty: {course.difficulty}</p>
              <p>Price: ₹{course.price}</p>

              {/* USER ACTION */}
{user?.role !== "admin" && (
  isEnrolled ? (
    <button
      disabled
      className="w-full mt-3 bg-gray-400 text-white py-1 rounded"
    >
      Enrolled
    </button>
  ) : (
    <button
      onClick={() => enroll(course._id)}
      className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-1 rounded"
    >
      Enroll
    </button>
  )
)}


              {/* ADMIN ACTIONS */}
              {user?.role === "admin" && (
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => {
                      setEditId(course._id);
                      setCourseForm(course);
                      setShowCourseModal(true);
                    }}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      setLessonCourseId(course._id);
                      setShowLessonModal(true);
                    }}
                    className="bg-purple-600 text-white px-3 py-1 rounded"
                  >
                    Add Lesson
                  </button>

                  <button
                    onClick={() => deleteCourse(course._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ================= COURSE MODAL ================= */}
      {showCourseModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <form
            onSubmit={saveCourse}
            className="bg-white p-6 rounded w-96 space-y-3"
          >
            <h2 className="text-xl font-bold">
              {editId ? "Edit Course" : "Create Course"}
            </h2>

            {Object.keys(emptyCourse).map((field) => (
              <input
                key={field}
                placeholder={field}
                value={courseForm[field]}
                onChange={(e) =>
                  setCourseForm({
                    ...courseForm,
                    [field]: e.target.value,
                  })
                }
                className="w-full border p-2"
                required
              />
            ))}

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCourseModal(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-1 rounded"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ================= LESSON MODAL ================= */}
      {showLessonModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <form
            onSubmit={saveLesson}
            className="bg-white p-6 rounded w-96 space-y-3"
          >
            <h2 className="text-xl font-bold">Add Lesson</h2>

            <input
              placeholder="Lesson Title"
              value={lesson.title}
              onChange={(e) =>
                setLesson({ ...lesson, title: e.target.value })
              }
              className="w-full border p-2"
              required
            />

            <textarea
              placeholder="Lesson Content"
              value={lesson.contentHtml}
              onChange={(e) =>
                setLesson({
                  ...lesson,
                  contentHtml: e.target.value,
                })
              }
              className="w-full border p-2"
              required
            />

            <input
              type="number"
              placeholder="Order"
              value={lesson.order}
              onChange={(e) =>
                setLesson({
                  ...lesson,
                  order: e.target.value,
                })
              }
              className="w-full border p-2"
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowLessonModal(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-purple-600 text-white px-4 py-1 rounded"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Courses;
