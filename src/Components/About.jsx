import { FaBullseye, FaEye, FaHandshake } from "react-icons/fa";
import {
  ShieldCheck,
  Accessibility,
  UsersRound
} from "lucide-react";

function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">

      {/* ================= ABOUT HEADER ================= */}
      <div className="max-w-7xl mx-auto px-6 mb-12">

        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900">
            About Us
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-lg">
            House of Ubuntu Global Voices (HUGV) is a global platform dedicated
            to connecting technology, culture, education, sport, enterprise,
            and community development through the spirit of Ubuntu.
          </p>
        </div>

        {/* ================= MISSION / VISION / VALUE ================= */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* Mission */}
          <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition">
            <FaBullseye className="text-2xl text-blue-500 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              Mission
            </h2>
            <p className="text-gray-600 leading-relaxed">
              To build a global ecosystem connecting technology, humanity, and cultural
              intelligence, empowering communities to thrive with purpose and dignity.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition">
            <FaEye className="text-3xl text-blue-500 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              Vision
            </h2>
            <p className="text-gray-600 leading-relaxed">
              A world where Ubuntu values shape innovation, education, sports, and enterprise,
              creating a compassionate, inclusive, and resilient generation.
            </p>
          </div>

          {/* Value */}
          <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition">
            <FaHandshake className="text-3xl text-blue-500 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              Value Proposition
            </h2>
            <p className="text-gray-600 leading-relaxed">
              HUGV is positioned as the defining social innovation platform for Africa's
              Gen Z moment, bridging Ubuntu philosophy with technology, sport, culture,
              enterprise, and media.
            </p>
          </div>

        </div>
      </div>

      {/* ================= IMPACT CARDS ================= */}
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="max-w-4xl mx-auto text-gray-600 text-2xl">
            Guided by Ubuntu values, HUGV champions excellence through people, purpose and partnership
          </p>
        </div>

        <div className="grid md:grid-cols-3">

          {/* Card 1 */}
          <div className="bg-cyan-500 text-white p-8 border-r border-white/20">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="text-white w-8 h-8" />
            </div>

            <h3 className="text-lg font-semibold text-center">
              Anti-Bullying Campaigns & Safe Spaces
            </h3>

            <p className="mt-3 text-center text-white/90">
              Launch school and community-based anti-bullying campaigns that use sport
              as a medium for teaching empathy, respect, and conflict resolution.
            </p>
          </div>

          {/* Card 2 (middle) */}
          <div className="bg-white p-8 border-r border-gray-200 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-cyan-100 flex items-center justify-center mx-auto mb-6">
              <Accessibility className="text-cyan-600 w-8 h-8" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 text-center">
              Adaptive Sports & Inclusion Hubs
            </h3>

            <p className="mt-3 text-gray-600 text-center">
              Establish hubs for adaptive sports, providing opportunities for youth
              with disabilities to participate in inclusive athletic activities.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-cyan-500 text-white p-8">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
              <UsersRound className="text-white w-8 h-8" />
            </div>

            <h3 className="text-lg font-semibold text-center">
              Ubuntu Coaching Certification
            </h3>

            <p className="mt-3 text-center text-white/90">
              Develop a certification program for coaches that integrates Ubuntu
              principles, ethical leadership, and inclusive coaching practices.
            </p>
          </div>

        </div>
      </div>

      {/* ================= EXECUTIVE LEADERSHIP ================= */}
      <div id="leadership" className="relative mt-24 py-20 overflow-hidden">

        {/* Animated background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-full h-full bg-gradient-to-r from-cyan-100 via-blue-100 to-indigo-100 animate-gradient opacity-80" />
          <div className="absolute w-[28rem] h-[28rem] bg-blue-300 rounded-full blur-3xl opacity-20 animate-pulse bottom-10 right-10"></div>

        </div>

        {/* Content */}
        <div className="relative z-10">

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900">
              Executive Leadership
            </h2>

            <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
              Meet the leadership team driving the vision of House of Ubuntu Global
              Voices through innovation, cultural intelligence, inclusive development,
              and global collaboration.
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">

            {/* Rosey */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-blue-600">R</span>
              </div>

              <h3 className="text-2xl font-semibold text-center">
                Rosey De Almeida
              </h3>

              <p className="text-blue-600 font-medium text-center mt-2">
                Chairperson & Vision Bearer
              </p>

              <p className="text-gray-600 mt-4 text-center">
                Leads international affairs, investment mobilisation and strategic
                partnerships, promoting sustainable development through Ubuntu-centred leadership.
              </p>
            </div>

            {/* Tichaona */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-blue-600">T</span>
              </div>

              <h3 className="text-2xl font-semibold text-center">
                Tichaona Mashiri
              </h3>

              <p className="text-blue-600 font-medium text-center mt-2">
                Head of Digital Skills Training
              </p>

              <p className="text-gray-600 mt-4 text-center">
                Leads innovation, research, product development and digital inclusion
                programmes that empower youth and entrepreneurs across Africa.
              </p>
            </div>

            {/* Vladimir */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-blue-600">V</span>
              </div>

              <h3 className="text-2xl font-semibold text-center">
                Vladimir-Huba Aradi
              </h3>

              <p className="text-blue-600 font-medium text-center mt-2">
                Programme Developer
              </p>

              <p className="text-gray-600 mt-4 text-center">
                Specialises in programme design, EU project development, youth
                engagement, and sustainable development initiatives.
              </p>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}

export default About;