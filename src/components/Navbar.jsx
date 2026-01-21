import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";

const Navbar = () => {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Buy Car", href: "/", active: true },
    { name: "Sell Car", href: "/" },
    { name: "IT Services", href: "/" },
    { name: "More", href: "/" },
  ];

  return (
    <nav className="bg-background border-b border-border/30 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold rounded-md flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-background"
                fill="currentColor"
              >
                <path d="M12 2L4 6v12l8 4 8-4V6l-8-4zm0 2.5L18 8l-6 3-6-3 6-3.5z" />
              </svg>
            </div>
            <span className="text-xl font-bold">
              <span className="text-gold">FINE</span>
              <span className="text-foreground">CARS</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-medium transition-colors hover:text-gold ${
                  link.active ? "text-gold" : "text-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <Link
            to="/"
            className="flex items-center gap-2 border border-foreground/30 rounded-full px-4 py-2 text-sm font-medium transition-all hover:border-gold hover:text-gold"
          >
            <MessageCircle className="w-4 h-4" />
            Listings
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
