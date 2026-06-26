import { useState } from "react";
import {
  FaRobot,
  FaFutbol,
  FaUtensils,
  FaBriefcase,
  FaPhotoVideo,
} from "react-icons/fa";

function Themes() {
  const [activeTab, setActiveTab] = useState(0);

  const themes = [
    {
      icon: <FaRobot />,
      title: "Ubuntu AI",
      heading: "Ubuntu AI, AR/VR & Digital Future",
      description:
        "Ethical AI, women-led innovation, digital inclusion",
      activities:
        "AI Ethics Lab • Women in Tech Incubator • Digital Literacy for All",
    },
    {
      icon: <FaFutbol />,
      title: "Sports",
      heading: "Ubuntu Sports & Human Excellence",
      description:
        "Anti-bullying, adaptive sports, inclusive coaching, and youth empowerment.",
      activities:
        "Safe Spaces • Adaptive Sports Hubs • Ubuntu Coaching Certification",
    },
    {
      icon: <FaUtensils />,
      title: "Culture",
      heading: "Ubuntu Culture & Gastronomy",
      description:
        "Celebrating food, art, storytelling, and cultural heritage.",
      activities:
        "Food Tours • Youth Arts Hubs • Digital Heritage Preservation",
    },
    {
      icon: <FaBriefcase />,
      title: "Enterprise",
      heading: "Ubuntu Enterprise Access",
      description:
        "Entrepreneurship, market access, and inclusive economic participation.",
      activities:
        "Youth Entrepreneurship • SME Market Access • Inclusive Enterprise",
    },
    {
      icon: <FaPhotoVideo />,
      title: "Media",
      heading: "Ubuntu Media & Merchandise",
      description:
        "Amplifying African stories through content creation and ethical merchandise.",
      activities:
        "Storytellers Fellowship • Content Platform • Branded Merchandise",
    },
  ];

  return (
    <section id="themes" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">
            
            Theme Summaries
          </h2>

          {/* <div className="w-20 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div> */}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center border-b mb-10">
          {themes.map((theme, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-4 font-semibold transition-all duration-300
                ${
                  activeTab === index
                    ? "text-blue-600 border-b-4 border-blue-500"
                    : "text-gray-600 hover:text-blue-600"
                }`}
            >
              {theme.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-gray-50 rounded-3xl shadow-lg p-10">
          <div className="text-5xl text-blue-500 mb-6">
            {themes[activeTab].icon}
          </div>

          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            {themes[activeTab].heading}
          </h3>

          <p className="text-gray-600 text-lg mb-6">
            {themes[activeTab].description}
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <p className="font-semibold text-blue-700">
              Activities
            </p>
            <p className="text-gray-700 mt-2">
              {themes[activeTab].activities}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Themes;