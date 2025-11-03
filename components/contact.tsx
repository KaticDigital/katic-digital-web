"use client";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const res = await fetch("https://formspree.io/f/xvgvbzoa", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    setLoading(false);

    if (res.ok) {
      setSubmitted(true);
      form.reset();
    } else {
      alert("Oops! Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 bg-gradient-to-b from-[#030712] to-[#0D0F2D]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-indigo-400 font-semibold uppercase tracking-wide">
            Get in Touch
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 via-blue-400 to-indigo-200 bg-clip-text text-transparent">
            Let’s Talk About Your AI Transformation
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Tell us a bit about your business goals. We’ll explore how AI,
            automation, and data intelligence can accelerate your growth.
          </p>
        </div>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="max-w-3xl mx-auto bg-[rgba(255,255,255,0.03)] backdrop-blur-md rounded-2xl p-8 shadow-lg border border-indigo-900/30"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="w-full rounded-xl bg-[#0F1130] text-gray-200 px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none border border-transparent focus:border-indigo-600 transition-all"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="w-full rounded-xl bg-[#0F1130] text-gray-200 px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none border border-transparent focus:border-indigo-600 transition-all"
                required
              />
            </div>

            <textarea
              name="message"
              placeholder="Tell us about your project or goals..."
              rows={5}
              className="w-full rounded-xl bg-[#0F1130] text-gray-200 px-4 py-3 mb-6 focus:ring-2 focus:ring-indigo-500 outline-none border border-transparent focus:border-indigo-600 transition-all"
              required
            ></textarea>

            {/* Primary CTA */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.03] shadow-lg shadow-indigo-900/30 ${
                loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Sending..." : "⚡ Start Your AI Transformation"}
            </button>

            {/* Secondary CTA */}
            <div className="text-center mt-6">
              <p className="text-gray-400 text-sm mb-3">
                Prefer a face-to-face conversation?
              </p>
              <a
                href="https://calendly.com/katicdigital"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-indigo-500/80 to-indigo-400/70 hover:from-indigo-500 hover:to-indigo-400 text-white font-medium py-2.5 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.03] shadow-md shadow-indigo-900/20"
              >
                📅 Book a Free 20-Min Strategy Call
              </a>
            </div>
          </form>
        ) : (
          <div className="max-w-3xl mx-auto text-center bg-[rgba(255,255,255,0.03)] backdrop-blur-md rounded-2xl p-10 shadow-lg border border-indigo-900/30">
            <h3 className="text-2xl font-semibold text-white mb-3">
              Thank you for reaching out!
            </h3>
            <p className="text-gray-400 mb-8">
              We’ll get back to you shortly. Prefer to schedule right away?
            </p>
            <a
              href="https://calendly.com/katicdigital"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.03] shadow-lg shadow-indigo-900/30"
            >
              📅 Book a Free 20-Min Strategy Call
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
