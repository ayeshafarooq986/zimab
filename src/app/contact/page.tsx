import React from 'react';

const ContactPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Contact WritingSite</h1>
      <p>Email: hello@writingsite.com</p>
      <p>Phone: +92 301 4455667</p>
      <p className="mb-6">Reach out for collaborations, guest posts, and writing opportunities.</p>

      {/* Contact Image */}
      <img
        src="/contact.jpeg"
        alt="Contact WritingSite"
        className="mx-auto rounded-lg shadow-md w-64 h-44 object-cover"
      />
    </div>
  );
};

export default ContactPage;
