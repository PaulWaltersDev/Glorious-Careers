"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    jobs: "",
    degree: "",
    almaMater: "",
  });
  const [careers, setCareers] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setCareers(null);
    try {
      const res = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }
      setCareers(data.careers);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>UNSW Glorious Careers</h1>
      <p className="tagline">
        Tell us about yourself. We&apos;ll find 5 perfect careers for you that you never knew you needed ;-) .
      </p>

      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            value={form.name}
            onChange={update("name")}
            placeholder="Jordan Rivera"
            required
          />
        </div>
        <div>
          <label htmlFor="jobs">Previous jobs (one per line or comma-separated)</label>
          <textarea
            id="jobs"
            rows={3}
            value={form.jobs}
            onChange={update("jobs")}
            placeholder="chartered accountant at PwC&#10;junior auditor at Deloitte"
            required
          />
        </div>
        <div>
          <label htmlFor="degree">Degree title</label>
          <input
            id="degree"
            value={form.degree}
            onChange={update("degree")}
            placeholder="BSc Accountancy"
            required
          />
        </div>
        <div>
          <label htmlFor="almaMater">Alma mater</label>
          <input
            id="almaMater"
            value={form.almaMater}
            onChange={update("almaMater")}
            placeholder="UNSW"
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Consulting the worst career oracles…" : "Spearhead my career ;-)"}
        </button>
      </form>

      {error && (
        <div className="error" role="alert" style={{ marginTop: "1.5rem" }}>
          {error}
        </div>
      )}

      {loading && <div className="loading">Loading terrible ideas…</div>}

      {careers && (
        <section className="results">
          {careers.map((c, i) => (
            <article key={i} className="career">
              <h2>{c.title}</h2>
              <div className="industry">{c.industry}</div>
              <p className="description">{c.description}</p>
              <div className="label" style={{ marginBottom: "0.35rem" }}>
                Notable employers
              </div>
              <ul className="employers">
                {c.notable_employers.map((emp, j) => (
                  <li key={j}>{emp}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
