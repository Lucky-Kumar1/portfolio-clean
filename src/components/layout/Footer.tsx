import { personal } from "@/data/personal";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>© {new Date().getFullYear()} {personal.name}. Built with curiosity.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
