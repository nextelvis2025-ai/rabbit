"use client";

import { useState } from "react";
import "./hjem.css";

type Participant = {
  id: number;
  name: string;
  email: string;
  phone: string;
  birthdate: string;
};

export default function EventSignupPage() {
  const [participants, setParticipants] = useState<Participant[]>([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    birthdate: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    birthdate: "",
  });

  const validateField = (fieldName: string, fieldValue: string) => {
    const error = "";

    if (fieldName === "name") {
      if (!fieldValue.trim()) {
        return "Name is required";
      }
    }

    if (fieldName === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!fieldValue.trim()) {
        return "Email is required";
      } else if (!emailRegex.test(fieldValue)) {
        return "Please enter a valid email";
      }
    }

    if (fieldName === "phone") {
      const phoneRegex = /^[0-9+\s()-]{8,20}$/;
      if (!fieldValue.trim()) {
        return "Phone number is required";
      } else if (!phoneRegex.test(fieldValue)) {
        return "Please enter a valid phone number";
      }
    }

    if (fieldName === "birthdate") {
      if (!fieldValue) {
        return "Birthdate is required";
      }
    }

    return error;
  };

  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
      phone: "",
      birthdate: "",
    };

    let isValid = true;

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Please enter a valid email";
      isValid = false;
    }

    const phoneRegex = /^[0-9+\s()-]{8,20}$/;

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!phoneRegex.test(form.phone)) {
      newErrors.phone = "Please enter a valid phone number";
      isValid = false;
    }

    if (!form.birthdate) {
      newErrors.birthdate = "Birthdate is required";
      isValid = false;
    }

    setErrors(newErrors);

    return isValid;
  };

  const addParticipant = () => {
    if (!validateForm()) return;

    const newParticipant: Participant = {
      id: Date.now(),
      ...form,
    };

    setParticipants((prev) => [...prev, newParticipant]);

    setForm({
      name: "",
      email: "",
      phone: "",
      birthdate: "",
    });

    setErrors({
      name: "",
      email: "",
      phone: "",
      birthdate: "",
    });
  };

  const removeParticipant = (id: number) => {
    setParticipants((prev) =>
      prev.filter((participant) => participant.id !== id)
    );
  };

  return (
    <main className="page">
      <div className="event-wrapper">
        <div className="event-card">
          <div className="poster">
            <img
              src="/img-container.png"
              alt="Festival Poster"
            />
          </div>

          <div className="form-panel">
            <div className="event-header">
              <span className="subtitle">
                SIGNUP FOR THE EVENT
              </span>

              <h1>Orange Rabbit Festival 2023</h1>

              <div className="event-info">
                <div>24 June 2025 - 1 July 2025</div>
                <div>Bunny Avenue 22, 2300, Rabbitkilde</div>
              </div>
            </div>

            <div className="signup-form">
              {/* Name */}

              <div className="field">
                <label>Your name</label>

                <input
                  type="text"
                  placeholder="Full name"
                  value={form.name}
                  className={
                    errors.name ? "input-error" : ""
                  }
                  onChange={(e) => {
                    setForm({
                      ...form,
                      name: e.target.value,
                    });

                    setErrors({
                      ...errors,
                      name: "",
                    });
                  }}
                  onBlur={(e) => {
                    const error = validateField("name", e.target.value);
                    setErrors({
                      ...errors,
                      name: error,
                    });
                  }}
                />

                {errors.name && (
                  <span className="error-message">
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Email */}

              <div className="field">
                <label>Email address</label>

                <input
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  className={
                    errors.email ? "input-error" : ""
                  }
                  onChange={(e) => {
                    setForm({
                      ...form,
                      email: e.target.value,
                    });

                    setErrors({
                      ...errors,
                      email: "",
                    });
                  }}
                  onBlur={(e) => {
                    const error = validateField("email", e.target.value);
                    setErrors({
                      ...errors,
                      email: error,
                    });
                  }}
                />

                {errors.email && (
                  <span className="error-message">
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Phone */}

              <div className="field">
                <label>Phone number</label>

                <input
                  type="tel"
                  placeholder="Phone"
                  value={form.phone}
                  className={
                    errors.phone ? "input-error" : ""
                  }
                  onChange={(e) => {
                    setForm({
                      ...form,
                      phone: e.target.value,
                    });

                    setErrors({
                      ...errors,
                      phone: "",
                    });
                  }}
                  onBlur={(e) => {
                    const error = validateField("phone", e.target.value);
                    setErrors({
                      ...errors,
                      phone: error,
                    });
                  }}
                />

                {errors.phone && (
                  <span className="error-message">
                    {errors.phone}
                  </span>
                )}
              </div>

              {/* Birthdate */}

              <div className="field">
                <label>Your birthdate</label>

                <input
                  type="date"
                  value={form.birthdate}
                  className={
                    errors.birthdate
                      ? "input-error"
                      : ""
                  }
                  onChange={(e) => {
                    setForm({
                      ...form,
                      birthdate: e.target.value,
                    });

                    setErrors({
                      ...errors,
                      birthdate: "",
                    });
                  }}
                  onBlur={(e) => {
                    const error = validateField("birthdate", e.target.value);
                    setErrors({
                      ...errors,
                      birthdate: error,
                    });
                  }}
                />

                {errors.birthdate && (
                  <span className="error-message">
                    {errors.birthdate}
                  </span>
                )}
              </div>

              <button
                type="button"
                className="add-btn"
                onClick={addParticipant}
              >
                Add participant
                <span>+</span>
              </button>
            </div>
          </div>
        </div>

        {participants.length > 0 && (
          <div className="participants-panel">
            <div className="participants-header">
              <span>YOUR PARTICIPANTS</span>

              <h2>
                {participants.length} participant
                {participants.length !== 1
                  ? "s"
                  : ""}
              </h2>
            </div>

            <div className="participants-list">
              {participants.map((participant) => (
                <div
                  key={participant.id}
                  className="participant-card"
                >
                  <div className="participant-top">
                    <h3>{participant.name}</h3>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        removeParticipant(
                          participant.id
                        )
                      }
                    >
                      🗑
                    </button>
                  </div>

                  <div className="participant-row">
                    <span>Birthdate:</span>
                    <span>
                      {participant.birthdate}
                    </span>
                  </div>

                  <div className="participant-row">
                    <span>Email:</span>
                    <span>{participant.email}</span>
                  </div>

                  <div className="participant-row">
                    <span>Phone:</span>
                    <span>{participant.phone}</span>
                  </div>
                </div>
              ))}
            </div>

            <button className="submit-btn">
              Submit →
            </button>
          </div>
        )}
      </div>
    </main>
  );
}