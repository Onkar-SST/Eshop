
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Input from "../components/common/Input";
import Button from "../components/common/Button";
import API from "../services/api";

import "./Auth.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [serverError, setServerError] = useState("");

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

    setSuccess("");
    setServerError("");
  }

  function validateForm() {
    const newErrors = {};

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();

    if (!name) {
      newErrors.name = "Full name is required.";
    } else if (name.length < 3 || name.length > 50) {
      newErrors.name = "Name must be between 3 and 50 characters.";
    } else if (!/^[A-Za-z ]+$/.test(name)) {
      newErrors.name = "Name must contain only letters and spaces.";
    }

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.phone) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Phone number must contain exactly 10 digits.";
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

    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setSuccess("");
    setServerError("");

    if (!validateForm()) {
      return;
    }

    try {
      const response = await API.post("/auth/register", {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone,
        password: form.password
      });

      setSuccess(
        response.data.message ||
        "Registration successful! Redirecting to login..."
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      console.error("Registration error:", error);

      if (error.response) {
        const detail = error.response.data.detail;

        if (typeof detail === "string") {
          setServerError(detail);
        } else if (Array.isArray(detail)) {
          setServerError(
            detail.map((item) => item.msg).join(", ")
          );
        } else {
          setServerError(
            "Registration failed. Please check your details."
          );
        }
      } else {
        setServerError(
          "Cannot connect to the backend. Please try again."
        );
      }
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create Account</h1>

        <p>Register as a customer</p>

        {success && (
          <div className="success-message" role="status">
            {success}
          </div>
        )}

        {serverError && (
          <div className="error-message" role="alert">
            {serverError}
          </div>
        )}

        <Input
          label="Full Name"
          name="name"
          placeholder="Enter your full name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />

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
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="Enter 10 digit phone number"
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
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

        <Input
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <Button type="submit">
          Register
        </Button>

        <p className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
