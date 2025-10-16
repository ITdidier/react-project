import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 w-273 -mt-6 mb-0">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} — For our class of Level 5 SOD A. All rights reserved.
        </p>

        <div className="mt-3 flex flex-wrap justify-center gap-6 text-sm">
          <a
            href="#"
            className="hover:text-white transition duration-300"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-white transition duration-300"
          >
            Ndagiwenimana samuel web.
          </a>
          <a
            href="#"
            className="hover:text-white transition duration-300"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
