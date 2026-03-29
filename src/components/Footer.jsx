import { FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import { RiTwitterXFill } from "react-icons/ri";

const socials = [
  { href: 'https://github.com/Anonymous1846', label: 'GitHub', Icon: FaGithub },
  { href: 'https://x.com/whoknows2546', label: 'X (Twitter)', Icon: RiTwitterXFill },
  { href: 'https://www.instagram.com/mr__whoknows/?hl=en', label: 'Instagram', Icon: FaInstagram },
  { href: 'https://www.linkedin.com/in/sharath-sunil-s2io/', label: 'LinkedIn', Icon: FaLinkedin },
];

const Footer = () => {
  return (
    <footer className="pt-12 pb-6 border-t border-neon-green/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Social links */}
          <div className="flex gap-4">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-neon-green transition-colors duration-300 hover:drop-shadow-[0_0_8px_rgba(0,255,65,0.5)]"
                aria-label={`${label} profile`}
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center sm:text-right">
            <p className="font-mono text-xs text-gray-600">
              <span className="text-neon-green/50">&copy;</span> {new Date().getFullYear()} S2IO
              <span className="text-gray-700 mx-2">|</span>
              Designed by <span className="text-gray-500">Sharath Sunil</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
