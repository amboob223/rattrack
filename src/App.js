import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  function formHandler(event) {
    const { name, value, type, checked } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  const submithandler = async (event) => {
    event.preventDefault();
    try {
      console.log(formData);

      const response = await fetch("http://localhost:5050/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log(data);

      setFormData({
        name: "",
        email: "",
      });
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };

  return (
    <div>
      <h1>Form Example</h1>
      <form onSubmit={submithandler}>
        <label className="name" htmlFor="name">
          Name:
          <input
            placeholder="name"
            name="name"
            value={formData.name}
            onChange={formHandler}
          />
        </label>
        <br />
        <label htmlFor="email">
          Email:
          <input
            name="email"
            placeholder="email"
            value={formData.email}
            onChange={formHandler}
          />
        </label>
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
