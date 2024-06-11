import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin,FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="h-screen pt-12 pb-6">
      <div className="container mx-auto p-4">
        <div className="flex justify-between mb-4">
          <div className="flex justify-start">
            <a href="https://github.com/Anonymous1846" target="_blank" className="mr-4 text-gray-600 hover:text-gray-900">
              <FaGithub size={24} />
            </a>
            <a href="https://x.com/whoknows2546" target="_blank" className="mr-4 text-gray-600 hover:text-gray-900">
              <FaTwitter size={24} />
            </a>
            <a href="#" target="_blank" className="mr-4 text-gray-600 hover:text-gray-900">
              <FaInstagram size={24} />
            </a>
            <a href="https://www.linkedin.com/in/sharath-sunil-s2io/" target="_blank" className="mr-4 text-gray-600 hover:text-gray-900">
              <FaLinkedin size={24} />
            </a>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm">
          &copy; 2024 S2IO. All rights reserved.
        </p>
        <p className="text-gray-600 text-sm">
          Designed and developed by Sharath Sunil
        </p>
      </div>
    </footer>
  );
};

export default Footer;