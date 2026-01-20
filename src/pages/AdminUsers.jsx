import { useEffect, useState } from "react";
import axios from "axios";

const AdminUsers = () => {
  const [stats, setStats] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        /* ===== ADMIN STATS ===== */
        const statsRes = await axios.get(
          "http://localhost:5000/api/admin/stats",
          { withCredentials: true }
        );
        setStats(statsRes.data);

        /* ===== ENROLLMENTS ===== */
        const enrollRes = await axios.get(
          "http://localhost:5000/api/enrollments/admin",
          { withCredentials: true }
        );
        setEnrollments(enrollRes.data);
      } catch (err) {
        console.error("ADMIN LOAD ERROR:", err.response?.data || err.message);
        setError("Failed to load admin data. Please check backend routes.");
      }
    };

    fetchData();
  }, []);

  if (error) {
    return (
      <div className="p-6 text-red-500">
        {error}
      </div>
    );
  }

  if (!stats) {
    return (
      <p className="p-6 dark:text-white">
        Loading admin data...
      </p>
    );
  }

  return (
    <div className="p-6 min-h-screen bg-white dark:bg-gray-900 dark:text-white">
      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      {/* ===== STATS ===== */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-600 text-white p-4 rounded">
          <h2 className="text-lg">Total Users</h2>
          <p className="text-3xl font-bold">
            {stats.totalUsers}
          </p>
        </div>

        <div className="bg-green-600 text-white p-4 rounded">
          <h2 className="text-lg">Admins</h2>
          <p className="text-3xl font-bold">
            {stats.totalAdmins}
          </p>
        </div>

        <div className="bg-purple-600 text-white p-4 rounded">
          <h2 className="text-lg">Students</h2>
          <p className="text-3xl font-bold">
            {stats.totalStudents}
          </p>
        </div>
      </div>

      {/* ===== ENROLLMENTS ===== */}
      <h2 className="text-2xl font-semibold mb-4">
        Users & Enrollments
      </h2>

      {enrollments.length === 0 ? (
        <p className="text-gray-400">
          No enrollments found.
        </p>
      ) : (
        <div className="space-y-3">
          {enrollments.map((e) => (
            <div
              key={e._id}
              className="border p-3 rounded dark:border-gray-700"
            >
              <p>
                <strong>User:</strong>{" "}
                {e.userId?.name || "Deleted user"} (
                {e.userId?.email || "N/A"})
              </p>

              <p>
                <strong>Course:</strong>{" "}
                {e.courseId?.title || "Deleted course"}
              </p>

              <p className="text-sm text-gray-400">
                Enrolled on{" "}
                {new Date(e.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
