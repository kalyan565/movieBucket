import React from "react";
import "../styles.css";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer-text">
        @{currentYear} MovieBucket, All rights reserved.
      </p>
    </footer>
  );
}
