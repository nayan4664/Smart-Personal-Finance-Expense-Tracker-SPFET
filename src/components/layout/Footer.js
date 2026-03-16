import React from "react";

const Footer = () => {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="footer mt-auto">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <h5 className="mb-3">About SPFET</h5>
            <p className="text-muted">
              Smart Personal Finance & Expense Tracker (SPFET) helps professionals
              and freelancers track income, expenses, savings, and spending trends
              with a fast, intuitive dashboard.
            </p>
          </div>
          <div className="col-md-4">
            <h5 className="mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="link-pill">Dashboard</a></li>
              <li><a href="/add" className="link-pill">Add Transaction</a></li>
              <li><a href="/reports" className="link-pill">Reports</a></li>
              <li><a href="/settings" className="link-pill">Settings</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5 className="mb-3">Follow Us</h5>
            <div className="d-flex align-items-center">
              <a className="social-icon" href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 12.5 7v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
              <a className="social-icon" href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" stroke="currentColor" strokeWidth="2"/><rect x="2" y="9" width="4" height="12" stroke="currentColor" strokeWidth="2"/><circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2"/></svg>
              </a>
              <a className="social-icon" href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 0 0-3 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .8.1-.7.3-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.5-1.3.1-2.7 0 0 .8-.3 2.8 1 .8-.2 1.6-.3 2.4-.3s1.6.1 2.4.3c2-1.3 2.8-1 2.8-1 .6 1.4.2 2.5.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.6 5 .3.3.7.9.7 1.8v2.6c0 .3.2.6.7.5A10 10 0 0 0 12 2z" stroke="currentColor" strokeWidth="1.5"/></svg>
              </a>
              <a className="social-icon" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg>
              </a>
            </div>
          </div>
        </div>
        <hr className="my-4" />
        <div className="text-center">
          <small className="text-muted">
            © 2026 SPFET • All rights reserved • Developed by{" "}
            <a href="https://www.kavyainfoweb.com" target="_blank" rel="noreferrer" className="link-pill">Kavya Infoweb Private Limited</a>
          </small>
        </div>
        <div className="text-end mt-3">
          <button className="btn btn-primary btn-sm scroll-top" onClick={scrollTop}>↑ Top</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
