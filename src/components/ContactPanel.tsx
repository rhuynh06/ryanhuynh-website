import { useEffect, useState } from 'react';
import { Sun, Moon, Check, Copy } from 'lucide-react';

function ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.theme === 'dark');

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="contact-icon-button"
      aria-label="Toggle light and dark mode"
      title="Toggle light and dark mode"
    >
      {dark ? <Moon /> : <Sun />}
    </button>
  );
}

const email = "ryanhuynh200604@gmail.com";
const socials = [
  { name: "GitHub", href: "https://github.com/rhuynh06", icon: "github_light.svg" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/rhuynh06", icon: "linkedin.svg" },
];

const links = [{ name: "Email", href: `mailto:${email}`, icon: "gmail.svg" }, ...socials];

export default function ContactPanel() {
  return (
    <aside id="contact" className="contact-panel" aria-label="Contact and social links">
      <span className="contact-label">Elsewhere</span>
      <div className="contact-links">
        {links.map(({ name, href, icon }) => (
          <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} title={name} className="contact-icon-button">
            <img src={`/contact/${icon}`} alt="" className={`contact-icon contact-icon-${name.toLowerCase()}`} />
          </a>
        ))}
        <div className="contact-theme-toggle"><ThemeToggle /></div>
      </div>
    </aside>
  );
}

export function ContactFooter() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (copyStatus === "idle") return;
    const timer = window.setTimeout(() => setCopyStatus("idle"), copyStatus === "copied" ? 2000 : 5000);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <footer className="site-footer" id="get-in-touch">
      <div className="footer-address">
        <a className="footer-email" href={`mailto:${email}`} aria-label={`Email ${email}`}>
          {email}
        </a>
        <button className="copy-email" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
          {copyStatus === "copied" ? <Check /> : <Copy />}
        </button>
        <span role="status">
          {copyStatus === "copied" && "Copied!"}
          {copyStatus === "failed" && "Copy blocked. Select the email address to copy it manually."}
        </span>
      </div>
      <div className="footer-base">
        <div className="footer-links">
          {socials.map(({ name, href }) => <a key={name} href={href}>{name}</a>)}
          <a href="#top">Back to top ↑</a>
        </div>
        <span>San Jose, CA · {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
