import { Menu, X, Calculator } from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={
          scrolled
            ? "fixed w-full bg-white/95 backdrop-blur-sm shadow-md z-50 transition-all duration-300"
            : "fixed w-full bg-transparent z-50 transition-all duration-300"
        }
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-8 py-4">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded">
              <Calculator className="w-5 h-5 text-white" />
            </div>
            <h1
              className={
                scrolled
                  ? "text-xl font-bold text-gray-900 transition-colors"
                  : "text-xl font-bold text-white transition-colors"
              }
            >
              FinExpert
            </h1>
          </div>

          <ul className="hidden md:flex items-center gap-6">
            <li>
              <a
                href="#services"
                className={
                  scrolled
                    ? "text-gray-600 hover:text-blue-600 transition text-sm font-medium"
                    : "text-white/80 hover:text-white transition text-sm font-medium"
                }
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#about"
                className={
                  scrolled
                    ? "text-gray-600 hover:text-blue-600 transition text-sm font-medium"
                    : "text-white/80 hover:text-white transition text-sm font-medium"
                }
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className={
                  scrolled
                    ? "text-gray-600 hover:text-blue-600 transition text-sm font-medium"
                    : "text-white/80 hover:text-white transition text-sm font-medium"
                }
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className={
                  scrolled
                    ? "text-gray-600 hover:text-blue-600 transition text-sm font-medium"
                    : "text-white/80 hover:text-white transition text-sm font-medium"
                }
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className={
                  scrolled
                    ? "bg-blue-600 text-white hover:bg-blue-700 px-5 py-2 rounded-lg transition font-medium text-sm"
                    : "bg-white text-blue-900 hover:bg-gray-100 px-5 py-2 rounded-lg transition font-medium text-sm"
                }
              >
                Get Started
              </a>
            </li>
          </ul>

          <button
            onClick={() => setOpen(!open)}
            className={
              scrolled
                ? "cursor-pointer md:hidden text-gray-900"
                : "cursor-pointer md:hidden text-white"
            }
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {open && (
          <div
            className={
              scrolled
                ? "md:hidden bg-white/95 backdrop-blur-sm px-6 pb-4 rounded-lg mt-2 mx-4"
                : "md:hidden bg-blue-900/95 backdrop-blur-sm px-6 pb-4 rounded-lg mt-2 mx-4"
            }
          >
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="#services"
                  className={
                    scrolled
                      ? "text-gray-600 hover:text-blue-600 transition"
                      : "text-white/80 hover:text-white transition"
                  }
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className={
                    scrolled
                      ? "text-gray-600 hover:text-blue-600 transition"
                      : "text-white/80 hover:text-white transition"
                  }
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className={
                    scrolled
                      ? "text-gray-600 hover:text-blue-600 transition"
                      : "text-white/80 hover:text-white transition"
                  }
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className={
                    scrolled
                      ? "text-gray-600 hover:text-blue-600 transition"
                      : "text-white/80 hover:text-white transition"
                  }
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className={
                    scrolled
                      ? "bg-blue-600 text-white hover:bg-blue-700 px-5 py-2 rounded-lg transition font-medium text-center"
                      : "bg-white text-blue-900 hover:bg-gray-100 px-5 py-2 rounded-lg transition font-medium text-center"
                  }
                >
                  Get Started
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
