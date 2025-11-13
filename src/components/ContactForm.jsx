import React, { useState } from 'react';
import { Mail } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      console.log('Form submitted:', formData);
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <section className="py-10 bg-white" id="contact-form">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Send a Message
          </h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-4"></div>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            Have a question or want to work together? Drop me a message!
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-slate-50 rounded-2xl p-5 shadow-xl border border-slate-200">
          <div className="space-y-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1.5 text-sm">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1.5 text-sm">
                Your Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1.5 text-sm">
                Your Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or inquiry..."
                rows="4"
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition-all resize-none"
              ></textarea>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold py-2.5 text-sm rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-yellow-500/50"
            >
              <Mail size={18} />
              Send Message
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;