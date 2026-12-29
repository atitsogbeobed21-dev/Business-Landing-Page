
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setStatus("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus("Please fill in all fields.");
      return;
    }

    if (name.length > 80 || message.length > 2000) {
      setStatus("Some of your information is too long.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    setStatus("Thank you! Your message has been received.");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="bg-white px-[1rem] md:px-[2rem] lg:px-[4rem] py-[4rem] md:py-[5rem]"
    >
      <div className="max-w-[80rem] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[3rem] items-center">

        {/* Contact information */}
        <div>
          <p className="text-green-700 font-semibold text-[0.85rem]">
            GET IN TOUCH
          </p>

          <h2 className="text-[2rem] md:text-[2.8rem] font-bold text-green-950 mt-[1rem]">
            Let's Build Something Great Together
          </h2>

          <p className="text-gray-600 leading-relaxed mt-[1rem]">
            Have a project in mind? Send us a message and let's
            discuss how we can help your business grow.
          </p>

          <div className="mt-[2rem] space-y-[1rem]">
            <p className="text-gray-700">
              <strong>Email:</strong> hello@buildora.com
            </p>

            <p className="text-gray-700">
              <strong>Phone:</strong> +233 00 000 0000
            </p>

            <p className="text-gray-700">
              <strong>Location:</strong> Ghana
            </p>
          </div>
        </div>

        {/* Contact form */}
        <form
          onSubmit={handleSubmit}
          className="bg-green-50 p-[1.5rem] md:p-[2rem] rounded-[1rem] space-y-[1.25rem]"
        >
          <div>
            <label htmlFor="name" className="block font-semibold text-green-950 mb-[0.5rem]">
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              maxLength={80}
              autoComplete="name"
              required
              className="w-full p-[0.85rem] rounded-[0.5rem] border border-gray-300 outline-none focus:border-green-700"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-semibold text-green-950 mb-[0.5rem]">
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              maxLength={254}
              autoComplete="email"
              required
              className="w-full p-[0.85rem] rounded-[0.5rem] border border-gray-300 outline-none focus:border-green-700"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label htmlFor="message" className="block font-semibold text-green-950 mb-[0.5rem]">
              Your Message
            </label>

            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              maxLength={2000}
              required
              rows={5}
              className="w-full p-[0.85rem] rounded-[0.5rem] border border-gray-300 outline-none focus:border-green-700 resize-y"
              placeholder="Tell us about your project..."
            />
          </div>

          {status && (
            <p role="status" aria-live="polite" className="text-green-800 text-[0.9rem]">
              {status}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-green-900 text-white py-[0.9rem] rounded-[0.5rem] font-semibold hover:bg-green-800 transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
