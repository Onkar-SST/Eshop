
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { useAuth } from "../context/useAuth";

import "./Auth.css";

function Login() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: ""
    });

    setServerError("");
    setSuccessMessage("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};
    const email = form.email.trim().toLowerCase();

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.password) {
      newErrors.password = "Password is required.";
    } else if (
      form.password.length < 8 ||
      !/[A-Za-z]/.test(form.password) ||
      !/\d/.test(form.password)
    ) {
      newErrors.password =
        "Password must contain at least 8 characters, one letter and one number.";
    }

    setErrors(newErrors);
    setServerError("");
    setSuccessMessage("");

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      // AuthContext handles API request and token storage
      await loginUser(email, form.password);

      setSuccessMessage("Login successful! Redirecting...");

      setTimeout(() => {
        navigate("/", { replace: true });
      }, 1000);

    } catch (error) {
      console.error("Login error:", error);

      setServerError(
        error.message || "Email or password are incorrect."
      );
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>

        <p>Login to your customer account</p>

        {serverError && (
          <div className="error-message" role="alert">
            {serverError}
          </div>
        )}

        {successMessage && (
          <div className="success-message" role="status">
            {successMessage}
          </div>
        )}

        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <Button type="submit">
          Login
        </Button>

        <p className="auth-link">
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
