export default function Footer() {
  return (
    <footer className="dashboard-footer">
      <div>
        © {new Date().getFullYear()} FallSense. All rights reserved.
      </div>

      <div className="footer-right">
        <span>Wearable Fall Monitoring System</span>
        <span className="footer-separator">|</span>
        <span>Version 0.1.0</span>
      </div>
    </footer>
  );
}