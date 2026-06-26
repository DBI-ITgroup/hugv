function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-gray-50 overflow-hidden">

      {/* ================= ANIMATED BACKGROUND ================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        {/* Orange glow (complement to blue) */}
        <div className="absolute w-96 h-96 bg-orange-300 rounded-full blur-3xl opacity-25 animate-pulse top-10 left-10"></div>

        {/* Amber glow */}
        <div className="absolute w-[28rem] h-[28rem] bg-amber-300 rounded-full blur-3xl opacity-20 animate-pulse bottom-10 right-10"></div>

        {/* Soft rose accent */}
        <div className="absolute w-80 h-80 bg-rose-300 rounded-full blur-3xl opacity-20 animate-pulse top-1/2 left-1/3"></div>

      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10">

        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">
              Contact Us
            </h2>

            <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
              We'd love to hear from you. Reach out to us for partnerships,
              programs, sponsorships, or any enquiries.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">

            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-semibold mb-6">
                Send Us a Message
              </h3>

              <form className="space-y-5">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                />

                <textarea
                  rows="6"
                  placeholder="Your Message"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                ></textarea>

                <button
                  type="submit"
                  className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg transition"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info + Map */}
            <div className="space-y-6">

              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-semibold mb-4">
                  Contact Information
                </h3>

                <div className="space-y-4 text-gray-700">
                  <p>
                    <strong>Address:</strong><br />
                    5102 Polar Park,<br />
                    Mlungisi Location,<br />
                    Queenstown, 5320
                  </p>

                  <p>
                    <strong>Phone:</strong><br />
                    +351 968 670 592 <br />
                    +27 78 293 3649
                  </p>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">
                <iframe
                  title="HOUGV Location"
                  src="https://maps.google.com/maps?q=Queenstown%20South%20Africa&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;