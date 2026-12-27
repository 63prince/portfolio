import React from "react";
function Footer() {
  return (
    <footer className="container mx-auto py-1 fixed bottom-0 md:left-20 bg-white dark:bg-dark-mode">
      <p className="text-xs text-center text-dark-content dark:text-light-content w-full">
        © {new Date().getFullYear()}{" "}
        <span className="text-gradient font-medium">Prince Rahi</span> — Graphic
        Designer &amp; 3D Modeling Specialist
      </p>
    </footer>
  );
}
export default Footer;
