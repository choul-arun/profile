import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

const footerLinks = [
  { label: 'Impact', href: '#impact' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Selected work', href: '#work' },
  { label: 'Education', href: '#education' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-max">
        <div className="footer-top">
          <a className="brand footer-brand" href="#home" aria-label="Back to home">
            <span className="brand-mark" aria-hidden="true">CA</span>
            <span className="brand-copy">
              <strong>Choul Arun Kumar</strong>
              <small>Salesforce × React engineering</small>
            </span>
          </a>

          <nav className="footer-nav" aria-label="Footer navigation">
            {footerLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>

          <div className="footer-socials">
            <a href="mailto:choularun@gmail.com" aria-label="Email"><Mail size={17} /></a>
            <a href="https://linkedin.com/in/choularunkumar" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
            <a href="https://github.com/choul-arun" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17} /></a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Choul Arun Kumar. Built with React & TypeScript.</p>
          <a href="#home">Back to top <ArrowUp size={15} /></a>
        </div>
      </div>
    </footer>
  );
}
