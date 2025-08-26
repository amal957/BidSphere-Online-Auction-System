import React, { useContext, useState, useEffect } from 'react'
import AuthLayout from '../../components/auth/AuthLayout'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import { AuthContext } from "../../context/AuthContext";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const { auth, login } = useContext(AuthContext)
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.isAuthenticated) {
      if (auth.role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/user/dashboard", { replace: true });
      }
    }
  }, [auth, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const validatePassword = (password) => {
    const minLength = /.{8,}/; // at least 8 chars
    const upper = /[A-Z]/;     // at least 1 uppercase
    const lower = /[a-z]/;     // at least 1 lowercase
    const number = /[0-9]/;    // at least 1 number
    const special = /[@$!%*?&]/; // at least 1 special char

    if (!minLength.test(password)) return "Password must be at least 8 characters.";
    if (!upper.test(password)) return "Password must include at least one uppercase letter.";
    if (!lower.test(password)) return "Password must include at least one lowercase letter.";
    if (!number.test(password)) return "Password must include at least one number.";
    if (!special.test(password)) return "Password must include at least one special character (@$!%*?&).";
    return null; // valid
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Run validation only on SignUp
    if (!isLogin) {
      const passwordError = validatePassword(formData.password);
      if (passwordError) {
        setMessage(passwordError);
        return;
      }
    }

    try {
      if (isLogin) {
        // login
        const res = await axios.post("http://localhost:3000/auth/login", {
          email: formData.email,
          password: formData.password,
        });
        login(res.data.token, res.data.role);
        setMessage("Login successful!");
        if (res.data.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/user/dashboard");
        }
      } else {
        // register
        await axios.post("http://localhost:3000/auth/register", {
          username: formData.username,
          email: formData.email,
          password: formData.password,
        });
        setMessage("Registration successful! Please login.");
        setIsLogin(true);
      }
    } catch (err) {
      setMessage(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <AuthLayout>
      {isLogin ? (
        <>
          <h1 style={{ color: "white" }}>Sign in to Your Account</h1>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            /><br /><br />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            /><br /><br />
            <button type="submit">Sign In</button>
          </form>
          <p style={{ color: "white" }}>{message}</p>
          <p style={{ color: "white" }}>
            Don’t have an account?{" "}
            <span
              style={{ color: "#ff9800", cursor: "pointer" }}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </span>
          </p>
        </>
      ) : (
        <>
          <h1 style={{ color: "white" }}>Sign Up Your Account</h1>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="username"
              placeholder="User Name"
              value={formData.username}
              onChange={handleChange}
              required
            /><br /><br />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            /><br /><br />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            /><br /><br />
            <button type="submit">Sign Up</button>
          </form>
          <p style={{ color: "white" }}>{message}</p>
          <p style={{ color: "white" }}>
            Already have an account?{" "}
            <span
              style={{ color: "#ff9800", cursor: "pointer" }}
              onClick={() => setIsLogin(true)}
            >
              Sign In
            </span>
          </p>
        </>
      )}
    </AuthLayout>
  )
}
