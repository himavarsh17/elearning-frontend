import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const CourseDetails = () => {
  const { id } = useParams(); // courseId

  const [course, setCourse] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH COURSE ================= */
  const fetchCourse = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/courses/${id}`,
      { withCredentials: true }
    );
    setCourse(res.data);
  };

  /* ================= FETCH PROGRESS ================= */
  const fetchProgress = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/enrollments/me",
      { withCredentials: true }
    );

    const enrollment = res.data.find(
      (e) => e.courseId && e.courseId._id === id
    );

    if (enrollment) {
      setCompletedLessons(enrollment.completedLessons || []);
    }
  };

  useEffect(() => {
    Promise.all([fetchCourse(), fetchProgress()])
      .finally(() => setLoading(false));
  }, [id]);

  /* ================= MARK COMPLETE ================= */
  const markComplete = async (lessonId) => {
    await axios.post(
      "http://localhost:5000/api/enrollments/complete-lesson",
      { courseId: id, lessonId },
      { withCredentials: true }
    );

    setCompletedLessons((prev) =>
      prev.includes(lessonId)
        ? prev
        : [...prev, lessonId]
    );
  };

  if (loading) {
    return <div className="p-6">Loading course...</div>;
  }

  if (!course) {
    return <div className="p-6">Course not found</div>;
  }

  const totalLessons = course.lessons.length;
  const completedCount = completedLessons.length;
  const progressPercent =
    totalLessons > 0
      ? Math.round((completedCount / totalLessons) * 100)
      : 0;

  return (
    <div className="p-6 min-h-screen bg-white dark:bg-gray-900 dark:text-white">
      {/* COURSE HEADER */}
      <h1 className="text-3xl font-bold mb-2">
        {course.title}
      </h1>

      <p className="text-gray-600 dark:text-gray-300 mb-6">
        {course.description}
      </p>

      {/* PROGRESS BAR */}
      <div className="mb-6">
        <div className="flex justify-between mb-1">
          <span>Progress</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="w-full bg-gray-300 rounded h-2">
          <div
            className="bg-green-600 h-2 rounded transition-all"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* CERTIFICATE DOWNLOAD */}
      {progressPercent === 100 && (
        <a
          href={`http://localhost:5000/api/certificate/${course._id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mb-6 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
        >
          🎓 Download Certificate
        </a>
      )}

      {/* LESSONS */}
      <h2 className="text-2xl font-semibold mb-4">
        Lessons
      </h2>

      {course.lessons.length === 0 ? (
        <p>No lessons available yet</p>
      ) : (
        <div className="space-y-4">
          {course.lessons
            .sort((a, b) => a.order - b.order)
            .map((lesson, index) => {
              const isCompleted =
                completedLessons.includes(lesson._id);

              return (
                <div
                  key={lesson._id}
                  className={`border p-4 rounded dark:border-gray-700 ${
                    isCompleted
                      ? "bg-green-50 dark:bg-green-900"
                      : ""
                  }`}
                >
                  <h3 className="font-semibold text-lg">
                    {index + 1}. {lesson.title}
                  </h3>

                  <div
                    className="mt-2 text-sm text-gray-700 dark:text-gray-300"
                    dangerouslySetInnerHTML={{
                      __html: lesson.contentHtml,
                    }}
                  />

                  <button
                    onClick={() => markComplete(lesson._id)}
                    disabled={isCompleted}
                    className={`mt-3 px-4 py-1 rounded ${
                      isCompleted
                        ? "bg-green-600 text-white cursor-default"
                        : "bg-blue-600 hover:bg-blue-700 text-white"
                    }`}
                  >
                    {isCompleted
                      ? "Completed"
                      : "Mark as Complete"}
                  </button>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
};

export default CourseDetails;
