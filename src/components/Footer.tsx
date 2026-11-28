export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="colophon">
      <div className="wrap">
        <span>© {year} Khawaja Moinuddin Jamal</span>
        <a href="#hero">Back to top ↑</a>
      </div>
    </footer>
  );
}
