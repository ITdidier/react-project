import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      {/* Header Section */}
      <section className="text-center max-w-4xl mx-auto mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          About Us
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Welcome to our platform! We are Level 5 SOD A students, a group of
          passionate learners focused on innovation, collaboration, and
          problem-solving through technology. Our goal is to grow as
          developers and make a meaningful impact in the tech world.
        </p>
      </section>

      {/* Who We Are Section */}
      <section className="max-w-5xl mx-auto mb-16">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Who We Are
        </h2>
        <p className="text-gray-600 leading-relaxed">
          We’re a dedicated group of students working together to explore
          modern web technologies like React, Tailwind CSS, and Python. We
          believe that teamwork, creativity, and consistency are key to
          achieving excellence. Every project we complete helps us gain new
          experience and confidence in our abilities.
        </p>
      </section>

      {/* Mission Section */}
      <section className="max-w-5xl mx-auto mb-16">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Our Mission
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Our mission is to build digital solutions that solve real-world
          problems and improve lives. We aim to create meaningful, practical,
          and user-friendly projects that showcase our technical skills and
          teamwork spirit.
        </p>
      </section>

      {/* Vision Section */}
      <section className="max-w-5xl mx-auto mb-16">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Our Vision
        </h2>
        <p className="text-gray-600 leading-relaxed">
          We envision a future where our skills contribute to a better and more
          connected digital world. Through continuous learning and innovation,
          we strive to inspire others and make a positive difference in the
          tech community.
        </p>
      </section>

      {/* Values Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Our Core Values
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-gray-700">
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition">
            <h3 className="font-semibold text-lg mb-2 text-blue-600">Teamwork</h3>
            <p className="text-gray-600 text-sm">
              We believe collaboration leads to the best results.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition">
            <h3 className="font-semibold text-lg mb-2 text-blue-600">Innovation</h3>
            <p className="text-gray-600 text-sm">
              We love exploring creative solutions to modern challenges.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition">
            <h3 className="font-semibold text-lg mb-2 text-blue-600">Integrity</h3>
            <p className="text-gray-600 text-sm">
              We value honesty, responsibility, and respect in our work.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition">
            <h3 className="font-semibold text-lg mb-2 text-blue-600">Growth</h3>
            <p className="text-gray-600 text-sm">
              Every challenge is a chance to learn and become better.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
