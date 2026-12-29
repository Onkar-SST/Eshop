
import { useEffect, useState } from "react";
import API from "./api/axios";

function TestBackend() {
  const [message, setMessage] = useState("Connecting...");
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/api/health")
      .then((response) => {
        setMessage(response.data.message);
      })
      .catch((error) => {
        console.error(error);
        setError("Backend connection failed!");
      });
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Backend Connection Test</h2>

      {error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <p style={{ color: "green" }}>{message}</p>
      )}
    </div>
  );
}

export default TestBackend;
