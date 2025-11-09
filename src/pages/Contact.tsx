import { useState, type ChangeEvent, type FormEvent } from "react";
import { submitContact, type ContactResponse } from "../api/contact";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState<ContactResponse | null>(null);
  const [apiError, setApiError] = useState<string>("");

  function validate(current = form) {
    const next: Record<string, string> = {};
    if (!current.name.trim()) next.name = "Name is required";
    if (!current.email.trim()) next.email = "Email is required";
    else if (!EMAIL_REGEX.test(current.email.trim()))
      next.email = "Enter a valid email";
    if (!current.phone.trim()) next.phone = "Phone is required";
    else if (!/^\+?\d[\d\s-]{6,}$/.test(current.phone.trim()))
      next.phone = "Enter a valid phone";
    if (!current.message.trim()) next.message = "Message is required";
    return next;
  }

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((errs) => {
      const updated = { ...errs };
      const fieldErrors = validate({ ...form, [name]: value });
      if (fieldErrors[name]) updated[name] = fieldErrors[name];
      else delete updated[name];
      return updated;
    });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setApiError("");
    setSubmitted(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setLoading(true);
    try {
      const res = await submitContact(form);
      setSubmitted(res);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to submit form";
      setApiError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative flex justify-center px-4 pt-8 pb-0 sm:px-8 overflow-hidden min-h-screen">
      <img
        src="/assets/Footer.png"
        alt=""
        aria-hidden
        className="pointer-events-none select-none fixed bottom-0 left-0 w-48 lg:w-[25rem] opacity-90 z-0"
        draggable={false}
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col justify-center mb-10 gap-4 max-w-[520px] text-[#273852] text-[15px] leading-7 sm:text-base">
            <p>
              Whether you have an idea, a question, or simply want to explore
              how V can work with you—we&apos;re just a message away.
            </p>
            <p>Let&apos;s catch up over coffee.</p>
            <p>Great stories always begin with a good conversation.</p>
          </div>

          <div>
            <div className="flex flex-col items-center mb-8">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#1f3358] text-center">
                Join the Story
              </h1>
              <p className="mt-4 text-center text-[15px] sm:text-base text-[#273852] max-w-xl">
                Ready to bring your vision to life? Let&apos;s talk.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name*"
                  className="w-full rounded-md bg-white/80 px-5 py-3.5 text-[15px] text-[#273852] placeholder:text-[#9ca3af] outline-none border border-transparent focus:border-[#f9682f] shadow-sm transition"
                  disabled={loading}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                )}
              </div>
              <div>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your email*"
                  className="w-full rounded-md bg-white/80 px-5 py-3.5 text-[15px] text-[#273852] placeholder:text-[#9ca3af] outline-none border border-transparent focus:border-[#f9682f] shadow-sm transition"
                  disabled={loading}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>
              <div>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  className="w-full rounded-md bg-white/80 px-5 py-3.5 text-[15px] text-[#273852] placeholder:text-[#9ca3af] outline-none border border-transparent focus:border-[#f9682f] shadow-sm transition"
                  disabled={loading}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                )}
              </div>
              <div>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message*"
                  rows={6}
                  className="w-full rounded-md bg-white/80 px-5 py-3.5 text-[15px] text-[#273852] placeholder:text-[#9ca3af] outline-none resize-none border border-transparent focus:border-[#f9682f] shadow-sm transition"
                  disabled={loading}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                )}
              </div>
              <div className="flex flex-col items-center gap-3 mt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center rounded-full bg-[#f9682f] px-12 py-3.5 text-[15px] font-semibold text-white shadow-lg transition hover:bg-[#e65a24] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Submitting..." : "Submit"}
                </button>
                {submitted && (
                  <p className="text-sm font-medium text-green-700">
                    Form Submitted
                  </p>
                )}
                {apiError && (
                  <p className="text-xs text-red-600">Error: {apiError}</p>
                )}
              </div>
            </form>
            <div className="mt-4 flex flex-col items-center gap-3 text-center">
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
                <span className="text-[15px] font-medium text-[#f9682f]">
                  vernita@varnanfilms.co.in
                </span>
                <span className="hidden h-6 w-px bg-[#f9682f]/30 sm:block" />
                <span className="text-[15px] font-medium text-[#f9682f]">
                  +91 98736 84567
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
