import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">About WritingSite</h1>
      <p className="mb-6">
        WritingSite is dedicated to writers, poets, and bloggers who wish to 
        express their thoughts, creativity, and unique stories with the world.
      </p>

      {/* About Image */}
      <img
        src="/about.jpeg"
        alt="About WritingSite"
        className="mx-auto rounded-lg shadow-md w-64 h-44 object-cover"
      />
    </div>
  );
};

export default AboutPage;
