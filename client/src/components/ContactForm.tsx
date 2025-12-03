import React, { useState, type ChangeEvent, type FormEvent } from "react";

interface FormData {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  newsletter: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    subject: "General",
    message: "",
    newsletter: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  // ----------------- VALIDATION -----------------
  const validateField = (name: string, value: string) => {
    let error = "";

    if (name === "fullName" && !value.trim()) {
      error = "Full name is required.";
    }

    if (name === "email") {
      if (!value.trim()) error = "Email is required.";
      else if (!/^\S+@\S+\.\S+$/.test(value)) error = "Invalid email format.";
    }

    if (name === "message") {
      if (!value.trim()) error = "Message is required.";
      else if (value.length < 10)
        error = "Message must be at least 10 characters long.";
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const target = e.target;

    // Check if target is checkbox safely
    if (target instanceof HTMLInputElement && target.type === "checkbox") {
      setForm((prev) => ({
        ...prev,
        [target.name]: target.checked,
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        [target.name]: target.value,
      }));
    }

    if (target.name === "email") {
      validateField(target.name, target.value);
    }
  };


  const handleBlur = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    validateField(e.target.name, e.target.value);
  };

  const isFormValid =
    form.fullName.trim() &&
    /^\S+@\S+\.\S+$/.test(form.email) &&
    form.message.length >= 10 &&
    Object.values(errors).every((err) => !err);

  // ----------------- SUBMIT -----------------
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!isFormValid) return;

    setLoading(true);
    setSubmitMessage(null);

    setTimeout(() => {
      setLoading(false);
      setSubmitMessage("Message sent successfully!");
      setForm({
        fullName: "",
        email: "",
        phone: "",
        subject: "General",
        message: "",
        newsletter: false,
      });
      setErrors({});
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="bg-white shadow-lg rounded-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Contact Us
          </h2>
          <p className="text-gray-600 mb-8">
            We'd love to hear from you. Fill out the form below to get in touch.
          </p>

          {/* SUCCESS MESSAGE */}
          {submitMessage && (
            <div className="mb-6 p-3 bg-green-100 text-green-700 rounded">
              {submitMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={!!errors.fullName}
                  aria-describedby="fullName-error"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
                {errors.fullName && (
                  <p id="fullName-error" className="text-red-500 text-sm mt-1">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={!!errors.email}
                  aria-describedby="email-error"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
                {errors.email && (
                  <p id="email-error" className="text-red-500 text-sm mt-1">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div className="md:col-span-2">
                <label htmlFor="phone" className="block font-medium text-gray-700 mb-1">
                  Phone Number (optional)
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              {/* Subject */}
              <div className="md:col-span-2">
                <label htmlFor="subject" className="block font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option>General</option>
                  <option>Support</option>
                  <option>Sales</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Message */}
              <div className="md:col-span-2">
                <label htmlFor="message" className="block font-medium text-gray-700 mb-1">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  minLength={10}
                  aria-invalid={!!errors.message}
                  aria-describedby="message-error"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none h-32 resize-none"
                  required
                />
                {/* Character Counter */}
                <p className="text-gray-500 text-sm mt-1">
                  {form.message.length} / 500
                </p>
                {errors.message && (
                  <p id="message-error" className="text-red-500 text-sm mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Newsletter */}
              <div className="flex items-center gap-3 md:col-span-2">
                <input
                  id="newsletter"
                  name="newsletter"
                  type="checkbox"
                  checked={form.newsletter}
                  onChange={handleChange}
                  className="w-5 h-5"
                />
                <label htmlFor="newsletter" className="text-gray-700">
                  Subscribe to our newsletter
                </label>
              </div>

              {/* Submit Button */}
              <div className="md:col-span-2 pt-4">
                <button
                  type="submit"
                  disabled={!isFormValid || loading}
                  className={`w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold transition ${!isFormValid || loading
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-indigo-700"
                    }`}
                >
                  {loading ? "Sending..." : "Submit Message"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
