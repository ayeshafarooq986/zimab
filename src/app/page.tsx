import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to WritingSite</h1>
      <p className="mb-6">A place where words flow, ideas shine, and stories live forever.</p>

      {/* Home Image */}
      <img
        src="/home.jpeg"
        alt="Writing Desk"
        className="mx-auto rounded-lg shadow-md w-72 h-48 object-cover"
      />
    </div>
  );
};

export default HomePage;
