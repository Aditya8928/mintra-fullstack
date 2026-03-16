import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    if (!userInfo) {
      navigate("/login");
    } else {
      setUser(userInfo);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        
        {/* Profile Header */}
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-pink-500 text-white flex items-center justify-center rounded-full text-3xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <h2 className="text-2xl font-bold mt-4">{user.name}</h2>
          <p className="text-gray-500">{user.email}</p>

          <span
            className={`mt-2 px-3 py-1 text-sm rounded-full ${
              user.role === "admin"
                ? "bg-black text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {user.role.toUpperCase()}
          </span>
        </div>

        {/* Divider */}
        <hr className="my-6" />

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/orders")}
            className="bg-gray-200 hover:bg-gray-300 py-2 rounded-lg"
          >
            View Orders
          </button>

          <button
            onClick={handleLogout}
            className="bg-black hover:bg-pink-500 text-white py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;