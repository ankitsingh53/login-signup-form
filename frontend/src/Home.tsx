import React, { useEffect, useState } from "react";
import axios from "axios";

axios.defaults.withCredentials = true;

const Home = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const getData = await axios.get("http://localhost:3000/user/profile");
        setUser(getData.data);
      } catch (err) {
        setError("Data is not available");
      } finally {
        setLoading(false);
      }
    };
  }, []);
  if (loading) {
    return <p>loading...</p>;
  }
  return <div>Home</div>;
};

export default Home;
