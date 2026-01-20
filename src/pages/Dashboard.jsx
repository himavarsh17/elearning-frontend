import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [enrollments, setEnrollments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/enrollments/me",
          { withCredentials: true }
        );

        setEnrollments(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchMyCourses();
  }, []);

  return (
    <div className="p-6 min-h-screen dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-6 dark:text-white">
        My Courses
      </h1>

      {enrollments.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">
          You are not enrolled in any courses yet
        </p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {enrollments.map((e) => (
            <div
              key={e._id}
              className="border p-4 rounded shadow dark:border-gray-700 dark:text-white"
            >
              <h2 className="text-xl font-semibold">
                {e.courseId?.title}
              </h2>

              <p className="text-gray-600 dark:text-gray-300">
                {e.courseId?.description}
              </p>

              <button
                onClick={() =>
                  navigate(`/courses/${e.courseId?._id}`)
                }
                className="mt-3 bg-blue-600 text-white px-3 py-1 rounded"
              >
                Continue Learning
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
