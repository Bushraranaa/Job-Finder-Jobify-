import React from "react";

function Footer() {
  return (
    <footer className="bg-white text-center py-3 shadow-inner border-t border-gray-200 ">
      <p className="text-gray-600 text-sm">
        &copy; {new Date().getFullYear()}  JOBIFY. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;