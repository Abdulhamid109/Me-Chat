import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setUserName } from "../store/slice/user.slice";
import {useNavigate} from "react-router-dom";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const dispatch = useDispatch();
  const navigator = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      dispatch(setUserName(username));
      navigator("/chat")
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-80 text-center"
      >
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Enter
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
