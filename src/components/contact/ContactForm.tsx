
"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectType } from "@/types";

const projectTypes: ProjectType[] = [
  "Apartment",
  "House / Villa",
  "Restaurant",
  "Hotel",
  "Office",
  "Commercial",
  "Renovation",
  "New Construction",
  "Other",
];

type FormValues = {
  name: string;
  email: string;
  projectType: ProjectType | "";
  location: string;
  message: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  projectType: "",
  location: "",
  message: "",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  marginBottom: "12px",
  fontSize: "10px",
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: "#80786D",
};

const inputStyle: React.CSSProperties = {
  display: "block",
  width: "100%",
  minWidth: 0,
  height: "44px",
  padding: "0 0 12px",
  border: "none",
  borderBottom: "1px solid #D6CEC3",
  borderRadius: 0,
  background: "transparent",
  color: "#292723",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  function update(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (error) setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      !values.name.trim() ||
      !values.email.trim() ||
      !values.message.trim()
    ) {
      setError("Please complete your name, email and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!accessKey) {
      setError(
        "The contact form is not configured yet. Please set the NEXT_PUBLIC_WEB3FORMS_KEY environment variable."
      );
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const formData = new FormData();
      formData.append("access_key", accessKey);
      formData.append("subject", `Project inquiry from ${values.name.trim()}`);
      formData.append("from_name", "MARKO Portfolio");
      formData.append("replyto", values.email.trim());
      formData.append("name", values.name.trim());
      formData.append("email", values.email.trim());
      formData.append(
        "Project Type",
        values.projectType || "Not specified"
      );
      formData.append(
        "Location",
        values.location.trim() || "Not specified"
      );
      formData.append("message", values.message.trim());

      // Honeypot spam protection
      formData.append("botcheck", "");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setValues(initialValues);
      } else {
        setStatus("error");
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        style={{
          padding: "40px 0",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: "18px",
            color: "#292723",
            marginBottom: "12px",
            fontFamily: "var(--font-serif)",
          }}
        >
          Thank you for your inquiry.
        </p>
        <p
          style={{
            fontSize: "13px",
            lineHeight: 1.7,
            color: "#80786D",
            maxWidth: "360px",
            margin: "0 auto",
          }}
        >
          Your message has been sent successfully. We will get back to you
          shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="transition-opacity hover:opacity-80"
          style={{
            marginTop: "28px",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            padding: "0",
            background: "none",
            border: "none",
            borderBottom: "1px solid #292723",
            paddingBottom: "4px",
            cursor: "pointer",
            fontSize: "11px",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            color: "#292723",
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{ width: "100%" }}
    >
      {/* First four fields */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2"
        style={{
          columnGap: "38px",
          rowGap: "34px",
        }}
      >
        <div>
          <label htmlFor="contact-name" style={labelStyle}>
            Name *
          </label>
          <input
            id="contact-name"
            autoComplete="name"
            style={inputStyle}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="Your full name"
            required
          />
        </div>

        <div>
          <label htmlFor="contact-email" style={labelStyle}>
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            style={inputStyle}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="your@email.com"
            required
          />
        </div>

        <div>
          <label htmlFor="contact-type" style={labelStyle}>
            Project type
          </label>
          <select
            id="contact-type"
            style={inputStyle}
            value={values.projectType}
            onChange={(e) => update("projectType", e.target.value)}
          >
            <option value="">Select project type</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-location" style={labelStyle}>
            Project location
          </label>
          <input
            id="contact-location"
            style={inputStyle}
            value={values.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder="City or area"
          />
        </div>
      </div>

      {/* Message */}
      <div style={{ marginTop: "38px" }}>
        <label htmlFor="contact-message" style={labelStyle}>
          Your message *
        </label>

        <textarea
          id="contact-message"
          rows={5}
          style={{
            ...inputStyle,
            height: "130px",
            paddingTop: "8px",
            resize: "vertical",
            lineHeight: 1.7,
          }}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          placeholder="Tell us about your project, goals or ideas..."
          required
        />
      </div>

      {/* Honeypot - hidden from users, catches bots */}
      <input
        type="checkbox"
        name="botcheck"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Error */}
      {error && (
        <p
          role="alert"
          style={{
            marginTop: "18px",
            color: "#A13B32",
            fontSize: "12px",
          }}
        >
          {error}
        </p>
      )}

      {/* Submit */}
      <div style={{ marginTop: "36px" }}>
        <button
          type="submit"
          disabled={status === "sending"}
          className="transition-opacity hover:opacity-80"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "18px",
            minHeight: "52px",
            padding: "0 30px",
            backgroundColor: "#242321",
            color: "#F4F1EC",
            border: "none",
            cursor: status === "sending" ? "wait" : "pointer",
            fontSize: "11px",
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            opacity: status === "sending" ? 0.7 : 1,
          }}
        >
          {status === "sending" ? "Sending..." : "Send inquiry"}
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </button>

        <p
          style={{
            marginTop: "15px",
            maxWidth: "440px",
            fontSize: "11px",
            lineHeight: 1.7,
            color: "#80786D",
          }}
        >
          Your message will be sent directly to the studio.
          We typically respond within 24–48 hours.
        </p>
      </div>
    </form>
  );
}
