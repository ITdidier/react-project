import React from "react";

const Services = () => {
  const services = [
    {
      title: "Web Development",
      description:
        "We build responsive and high-performance websites using modern technologies.",
      icon: "💻",
    },
    {
      title: "Mobile App Development",
      description:
        "We design and develop cross-platform mobile apps for Android and iOS.",
      icon: "📱",
    },
    {
      title: "UI/UX Design",
      description:
        "We create beautiful and user-friendly interfaces that engage users.",
      icon: "🎨",
    },
    {
      title: "Digital Marketing",
      description:
        "Grow your business online with SEO, content marketing, and social media campaigns.",
      icon: "📢",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Our Services
      </h1>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 text-center"
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              {service.title}
            </h2>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
