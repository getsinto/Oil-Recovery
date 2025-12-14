import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import logo from "@/assets/logo.png";
import logoFull from "@/assets/logo-full.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <img 
                src={logoFull} 
                alt="Microbial Innovations Logo" 
                className="h-12 w-auto"
              />
            </div>
            <p className="text-sm opacity-90">
              Revolutionizing oil recovery with environmentally safe microbial technology.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="opacity-90 hover:opacity-100 transition-opacity">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/technology" className="opacity-90 hover:opacity-100 transition-opacity">
                  Technology
                </Link>
              </li>
              <li>
                <Link to="/benefits" className="opacity-90 hover:opacity-100 transition-opacity">
                  Benefits
                </Link>
              </li>
              <li>
                <Link to="/research" className="opacity-90 hover:opacity-100 transition-opacity">
                  Research
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/technology" className="opacity-90 hover:opacity-100 transition-opacity">
                  MEOR Technology
                </Link>
              </li>
              <li>
                <Link to="/agriculture" className="opacity-90 hover:opacity-100 transition-opacity">
                  Agriculture Solutions
                </Link>
              </li>
              <li>
                <Link to="/benefits" className="opacity-90 hover:opacity-100 transition-opacity">
                  For Oil Companies
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 opacity-90">
                <Mail size={16} />
                <a href="mailto:info@microbialinnovations.com" className="hover:opacity-100 transition-opacity">
                  info@microbialinnovations.com
                </a>
              </li>
              <li className="flex items-center gap-2 opacity-90">
                <Mail size={16} />
                <a href="mailto:bruce@microbialinnovations.com" className="hover:opacity-100 transition-opacity">
                  bruce@microbialinnovations.com
                </a>
              </li>
              <li className="flex items-center gap-2 opacity-90">
                <Mail size={16} />
                <a href="mailto:sales@microbialinnovations.com" className="hover:opacity-100 transition-opacity">
                  sales@microbialinnovations.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} Microbial Innovations. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
