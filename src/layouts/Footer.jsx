import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer__copyright">
        © {currentYear} <strong>Pixveralia</strong>
      </p>

      <p className="footer__credits">
        Designed & developed by Estephania Martínez
      </p>

      <span className="footer__version">v1.0.0</span>
    </footer>
  );
}
