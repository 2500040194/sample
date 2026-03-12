import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {

  const [users, setUsers] = useState([]);
  const [apiData, setApiData] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {

    if (!sessionStorage.getItem("admin")) {
      navigate("/admin");
    }

    const storedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    setUsers(storedUsers);

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setApiData(data));

  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("admin");
    navigate("/admin");
  };

  return (
    <div>

      <h2>Admin Dashboard</h2>

      <button onClick={handleLogout}>Logout</button>

      <h3>Registered Users</h3>

      <ul>
        {users.map((user, index) => (
          <li key={index}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>

      <h3>API Data</h3>

      <ul>
        {apiData.slice(0,5).map((user) => (
          <li key={user.id}>
            {user.name}
          </li>
        ))}
      </ul>

    </div>
  );
};

export default AdminDashboard;