import { useState, useEffect, useRef, useCallback } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { navigationData } from "../data/navigation";
import { theme } from "@/utils/theme";

function Navigation({ openContactForm }) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);
    const navigate = useNavigate();
    const dropdownTimeoutRef = useRef(null);

    const scrollToSectionOnPage = useCallback((path, sectionId) => {
        setIsMobileMenuOpen(false);
        setActiveDropdown(null);
        setActiveMobileDropdown(null);

        if (path) {
            navigate(path);
        }

        if (sectionId) {
            setTimeout(() => {
                const el = document.getElementById(sectionId);
                if (el) {
                    el.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 600);
        }
    }, [navigate]);

    useEffect(() => {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const scrolled = window.scrollY > 20;
                    setIsScrolled(scrolled);
                    ticking = false;
                });
                ticking = true;
            }
        };

        const handleClickOutside = (event) => {
            if (!event.target.closest('.dropdown-container') && !isMobileMenuOpen) {
                setActiveDropdown(null);
            }
        };

        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsMobileMenuOpen(false);
                setActiveMobileDropdown(null);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        document.addEventListener('click', handleClickOutside, { passive: true });
        window.addEventListener('resize', handleResize, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener('click', handleClickOutside);
            window.removeEventListener('resize', handleResize);
            if (dropdownTimeoutRef.current) {
                clearTimeout(dropdownTimeoutRef.current);
            }
        };
    }, [isMobileMenuOpen]);

    const handleDropdownEnter = useCallback((dropdown) => {
        if (dropdownTimeoutRef.current) {
            clearTimeout(dropdownTimeoutRef.current);
        }
        setActiveDropdown(dropdown);
    }, []);

    const handleDropdownLeave = useCallback(() => {
        dropdownTimeoutRef.current = setTimeout(() => {
            setActiveDropdown(null);
        }, 150);
    }, []);

    const navClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        isScrolled
            ? 'bg-white/90 backdrop-blur-3xl shadow-2xl border-b border-neutral-200/50'
            : 'bg-gradient-to-r from-white/5 via-white/10 to-white/5 backdrop-blur-3xl border-b border-white/5'
    }`;

    const linkClasses = `relative group font-bold transition-all duration-400 ease-out ${
        isScrolled
            ? 'text-neutral-700 hover:text-teal-600'
            : 'text-neutral-800 hover:text-teal-500'
    }`;

    const activeLinkClasses = 'text-teal-600';

    return (
        <nav className={navClasses} role="navigation" aria-label="Main navigation">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-600/3 via-teal-500/2 to-teal-600/3 animate-pulse opacity-50"></div>

            <div className="relative mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
                <div className="flex items-center justify-between h-16 sm:h-18 md:h-20 lg:h-24">
                    <NavLink to="/" className="flex items-center space-x-2 sm:space-x-3 md:space-x-4 group flex-shrink-0">
                        <div className="relative">
                            <div className="absolute -inset-1 sm:-inset-2 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl sm:rounded-3xl opacity-20 group-hover:opacity-30 transition-all duration-500 group-hover:rotate-3 group-hover:scale-110"></div>
                            <div className="absolute -inset-0.5 sm:-inset-1 bg-gradient-to-tr from-teal-600 to-teal-500 rounded-xl sm:rounded-2xl opacity-30 group-hover:opacity-40 transition-all duration-300 group-hover:-rotate-2"></div>

                            <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white rounded-xl sm:rounded-2xl shadow-xl flex items-center justify-center group-hover:shadow-2xl transition-all duration-500 group-hover:scale-105">
                                <img
                                    src={navigationData.logo.image}
                                    alt="UnderstandSalah Logo"
                                    className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 object-contain"
                                />
                            </div>
                        </div>

                        <div className=" xs:block">
                            <span className="font-black text-lg sm:text-xl md:text-2xl bg-clip-text text-black
                             bg-gradient-to-r from-teal-700 to-teal-600">
                                {navigationData.logo.text}
                            </span>
                            <div className="h-0.5 sm:h-1 w-0 group-hover:w-full bg-gradient-to-r from-teal-600 to-teal-500 transition-all duration-500 rounded-full"></div>
                        </div>
                    </NavLink>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center lg:space-x-1 xl:space-x-2 2xl:space-x-3">
                        {navigationData.menuItems.map((item, index) => (
                            <div key={index} className="relative dropdown-container">
                                {item.type === 'link' && item.path ? (
                                    item.external ? (
                                        <a
                                            href={item.path}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`${linkClasses} text-xs lg:text-xs xl:text-sm 2xl:text-sm uppercase tracking-wide lg:tracking-wider px-2 lg:px-3 xl:px-4 2xl:px-6 py-2 lg:py-3 xl:py-3 2xl:py-4 rounded-lg lg:rounded-xl xl:rounded-2xl relative overflow-hidden group whitespace-nowrap`}
                                        >
                                            <span className="relative z-10">{item.label}</span>
                                            <div className="absolute inset-0 bg-gradient-to-r from-teal-600/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-lg lg:rounded-xl xl:rounded-2xl"></div>
                                            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-3/4 h-0.5 bg-gradient-to-r from-teal-600 to-teal-500 transition-all duration-300 rounded-full"></div>
                                        </a>
                                    ) : (
                                        <NavLink
                                            to={item.path}
                                            className={({ isActive }) =>
                                                `${linkClasses} text-xs lg:text-xs xl:text-sm 2xl:text-sm uppercase tracking-wide lg:tracking-wider px-2 lg:px-3 xl:px-4 2xl:px-6 py-2 lg:py-3 xl:py-3 2xl:py-4 rounded-lg lg:rounded-xl xl:rounded-2xl relative overflow-hidden group whitespace-nowrap ${
                                                    isActive ? activeLinkClasses : ''
                                                }`
                                            }
                                        >
                                            <span className="relative z-10">{item.label}</span>
                                            <div className="absolute inset-0 bg-gradient-to-r from-teal-600/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-lg lg:rounded-xl xl:rounded-2xl"></div>
                                            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-3/4 h-0.5 bg-gradient-to-r from-teal-600 to-teal-500 transition-all duration-300 rounded-full"></div>
                                        </NavLink>
                                    )
                                ) : (
                                    <div className="relative">
                                        <button
                                            type="button"
                                            className={`${linkClasses} flex items-center space-x-1 lg:space-x-1 xl:space-x-2 text-xs lg:text-xs xl:text-sm 2xl:text-sm uppercase tracking-wide lg:tracking-wider px-2 lg:px-3 xl:px-4 2xl:px-6 py-2 lg:py-3 xl:py-3 2xl:py-4 rounded-lg lg:rounded-xl xl:rounded-2xl relative overflow-hidden group whitespace-nowrap ${
                                                item.isButton ? 'contact-us-btn cursor-pointer text-white font-bold' : ''
                                            }`}
                                            style={item.isButton ? {
                                                background: 'linear-gradient(90deg, #0d9488, #0a7c6a)',
                                                boxShadow: '0 4px 24px 0 rgba(13, 148, 136, 0.2), 0 1.5px 6px 0 rgba(10, 124, 106, 0.13)',
                                                marginLeft: '0.5rem',
                                                border: 'none',
                                            } : undefined}
                                            onMouseEnter={item.isButton && item.type == 'link'  ?  undefined : () => handleDropdownEnter(item.label.toLowerCase())}
                                            onMouseLeave={item.isButton && item.type == 'link'  ?  undefined : handleDropdownLeave}
                                            onClick={item.isButton && item.type === 'link'  ? openContactForm : undefined}
                                            aria-expanded={activeDropdown === item.label.toLowerCase()}
                                            aria-haspopup="true"
                                        >
                                            <span className="relative z-10">{item.label}</span>
                                            {(!item.isButton && !(item.type == 'link')) &&  (
                                                <svg
                                                    className={`w-3 h-3 lg:w-3 lg:h-3 xl:w-4 xl:h-4 transition-all duration-500 flex-shrink-0 ${
                                                        activeDropdown === item.label.toLowerCase() ? 'rotate-180 text-teal-600' : ''
                                                    }`}
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    aria-hidden="true"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            )}
                                            {!item.isButton && (
                                                <>
                                                    <div className="absolute inset-0 bg-gradient-to-r from-teal-600/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-lg lg:rounded-xl xl:rounded-2xl"></div>
                                                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-3/4 h-0.5 bg-gradient-to-r from-teal-600 to-teal-500 transition-all duration-300 rounded-full"></div>
                                                </>
                                            )}
                                        </button>

                                        {/* Dropdown */}
                                        <div
                                            className={`absolute top-full ${
                                                item.label === 'Contact Us' ? 'right-0' : 'left-0'
                                            } mt-3 xl:mt-4 w-72 xl:w-80 bg-white/95 backdrop-blur-3xl rounded-2xl xl:rounded-3xl shadow-2xl shadow-teal-600/10 border border-neutral-100/20 overflow-hidden transition-all duration-500 ease-out transform-gpu ${
                                                activeDropdown === item.label.toLowerCase()
                                                    ? 'opacity-100 visible translate-y-0 scale-100'
                                                    : 'opacity-0 invisible translate-y-8 scale-95'
                                            }`}
                                            onMouseEnter={() => handleDropdownEnter(item.label.toLowerCase())}
                                            onMouseLeave={handleDropdownLeave}
                                            role="menu"
                                            aria-orientation="vertical"
                                        >
                                            {/* <div className="p-3 xl:p-4 bg-gradient-to-r from-neutral-50 to-teal-600/5 border-b border-neutral-100/50">
                                                <h3 className="font-bold text-neutral-800 text-xs xl:text-sm uppercase tracking-wider">{item.label}</h3>
                                            </div> */}

                                            <div className="p-1 xl:p-2">
                                                {item.items && item.items.map((subItem, subIndex) => (
                                                    subItem.external ? (
                                                        <a
                                                            key={subIndex}
                                                            href={subItem.path}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex items-center justify-between w-full text-left px-4 xl:px-6 py-3 xl:py-4 text-neutral-700 hover:text-teal-600 hover:bg-gradient-to-r hover:from-neutral-50 hover:to-teal-600/5 transition-all duration-300 group rounded-xl xl:rounded-2xl m-1"
                                                            role="menuitem"
                                                        >
                                                            <div className="flex items-center space-x-2 xl:space-x-3">
                                                                <div className="w-1.5 h-1.5 xl:w-2 xl:h-2 rounded-full bg-gradient-to-r from-teal-600 to-teal-700 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                                                                <span className="font-semibold text-sm xl:text-base">{subItem.label}</span>
                                                            </div>
                                                            <svg
                                                                className="w-4 h-4 xl:w-5 xl:h-5 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                viewBox="0 0 24 24"
                                                                aria-hidden="true"
                                                            >
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5-5 5M6 12h12" />
                                                            </svg>
                                                        </a>
                                                    ) : (
                                                        <button
                                                            key={subIndex}
                                                            type="button"
                                                            onClick={() => {
                                                                if (subItem.isContact) {
                                                                    openContactForm();
                                                                } else {
                                                                    scrollToSectionOnPage(subItem.path, subItem.section)
                                                                }
                                                            }}
                                                            className="flex items-center justify-between w-full text-left px-4 xl:px-6 py-3 xl:py-4 text-neutral-700 hover:text-teal-600 hover:bg-gradient-to-r hover:from-neutral-50 hover:to-teal-600/5 transition-all duration-300 group rounded-xl xl:rounded-2xl m-1"
                                                            role="menuitem"
                                                        >
                                                            <div className="flex items-center space-x-2 xl:space-x-3">
                                                                <div className="w-1.5 h-1.5 xl:w-2 xl:h-2 rounded-full bg-gradient-to-r from-teal-600 to-teal-700 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                                                                <span className="font-semibold text-sm xl:text-base">{subItem.label}</span>
                                                            </div>
                                                            <svg
                                                                className="w-4 h-4 xl:w-5 xl:h-5 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                viewBox="0 0 24 24"
                                                                aria-hidden="true"
                                                            >
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5-5 5M6 12h12" />
                                                            </svg>
                                                        </button>
                                                    )
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Mobile menu button */}
                    <div className="lg:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`relative p-2 sm:p-3 md:p-4 rounded-xl sm:rounded-2xl transition-all duration-500 hover:scale-110 ${
                                isScrolled
                                    ? 'bg-white/80 text-neutral-700 hover:bg-neutral-50 shadow-lg'
                                    : 'bg-white/20 text-neutral-800 hover:bg-white/30 backdrop-blur-lg'
                            }`}
                            aria-expanded={isMobileMenuOpen}
                            aria-label="Toggle mobile menu"
                        >
                            <div className="w-5 h-5 sm:w-6 sm:h-6 relative">
                                <span className={`absolute block w-full h-0.5 sm:h-1 bg-current rounded-full transition-all duration-500 ${
                                    isMobileMenuOpen ? 'rotate-45 translate-y-2 sm:translate-y-2.5' : '-translate-y-1.5 sm:-translate-y-2'
                                }`} />
                                <span className={`absolute block w-full h-0.5 sm:h-1 bg-current rounded-full transition-all duration-300 ${
                                    isMobileMenuOpen ? 'opacity-0 scale-0' : 'opacity-100 translate-y-0'
                                }`} />
                                <span className={`absolute block w-full h-0.5 sm:h-1 bg-current rounded-full transition-all duration-500 ${
                                    isMobileMenuOpen ? '-rotate-45 translate-y-2 sm:translate-y-2.5' : 'translate-y-1.5 sm:translate-y-3'
                                }`} />
                            </div>

                            <div className={`absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-teal-600 to-teal-700 transition-all duration-500 ${
                                isMobileMenuOpen ? 'opacity-20 scale-110' : 'opacity-0 scale-100'
                            }`}></div>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className={`lg:hidden overflow-hidden transition-all duration-700 ease-out ${
                    isMobileMenuOpen
                        ? 'max-h-screen opacity-100 pb-4 sm:pb-6 md:pb-8'
                        : 'max-h-0 opacity-0'
                }`}>
                    {isMobileMenuOpen && (
                        <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3 bg-white/80 backdrop-blur-2xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl shadow-teal-700/10 border border-neutral-100/30">
                            {navigationData.menuItems.map((item, index) => (
                                <div key={index} className="space-y-1 sm:space-y-2">
                                    {item.type === 'link' && item.path ? (
                                        item.external ? (
                                            <a
                                                href={item.path}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center justify-between w-full px-4 sm:px-6 py-3 sm:py-4 font-bold text-neutral-700 hover:text-teal-700 hover:bg-gradient-to-r hover:from-neutral-50 hover:to-teal-700/5 rounded-xl sm:rounded-2xl transition-all duration-300 text-sm sm:text-base uppercase tracking-wider"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                <span>{item.label}</span>
                                                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-teal-600 to-teal-700"></div>
                                            </a>
                                        ) : (
                                            <NavLink
                                                to={item.path}
                                                className={({ isActive }) =>
                                                    `flex items-center justify-between w-full px-4 sm:px-6 py-3 sm:py-4 font-bold text-neutral-700 hover:text-teal-700 hover:bg-gradient-to-r hover:from-neutral-50 hover:to-teal-700/5 rounded-xl sm:rounded-2xl transition-all duration-300 text-sm sm:text-base uppercase tracking-wider ${
                                                        isActive ? 'text-teal-700 bg-neutral-50' : ''
                                                    }`
                                                }
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                <span>{item.label}</span>
                                                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-teal-600 to-teal-700"></div>
                                            </NavLink>
                                        )
                                    ) : (
                                        <div>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const isCurrentlyOpen = activeMobileDropdown === item.label.toLowerCase();
                                                    const newState = isCurrentlyOpen ? null : item.label.toLowerCase();
                                                    setActiveMobileDropdown(newState);
                                                }}
                                                className="flex items-center justify-between w-full px-4 sm:px-6 py-3 sm:py-4 font-bold text-neutral-700 hover:text-teal-700 hover:bg-gradient-to-r hover:from-neutral-50 hover:to-teal-700/5 rounded-xl sm:rounded-2xl transition-all duration-300 text-sm sm:text-base uppercase tracking-wider group"
                                                aria-expanded={activeMobileDropdown === item.label.toLowerCase()}
                                            >
                                                <span>{item.label}</span>
                                                <div className="flex items-center space-x-2">
                                                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-teal-600 to-teal-700 opacity-50 group-hover:opacity-100 transition-all duration-300"></div>
                                                    <svg
                                                        className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-500 ${
                                                            activeMobileDropdown === item.label.toLowerCase() ? 'rotate-180 text-teal-700' : ''
                                                        }`}
                                                        fill="none"
                                                        stroke="currentColor"
                                                        viewBox="0 0 24 24"
                                                        aria-hidden="true"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </div>
                                            </button>

                                            <div className={`overflow-hidden transition-all duration-500 ${
                                                activeMobileDropdown === item.label.toLowerCase()
                                                    ? 'max-h-96 opacity-100 mt-2 sm:mt-3'
                                                    : 'max-h-0 opacity-0'
                                            }`}>
                                                <div className="pl-4 sm:pl-6 space-y-1 sm:space-y-2 bg-gradient-to-r from-neutral-50/50 to-teal-700/5 rounded-xl sm:rounded-2xl p-3 sm:p-4 border-l-2 sm:border-l-4 border-teal-600">
                                                    {item.items && item.items.map((subItem, subIndex) => (
                                                        subItem.external ? (
                                                            <a
                                                                key={subIndex}
                                                                href={subItem.path}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="flex items-center justify-between w-full text-left px-3 sm:px-4 py-2 sm:py-3 text-neutral-600 hover:text-teal-700 hover:bg-white/80 rounded-lg sm:rounded-xl transition-all duration-300 group text-sm sm:text-base"
                                                                onClick={() => setIsMobileMenuOpen(false)}
                                                            >
                                                                <div className="flex items-center space-x-2 sm:space-x-3">
                                                                    <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-gradient-to-r from-teal-600 to-teal-700 opacity-50 group-hover:opacity-100 transition-all duration-300"></div>
                                                                    <span className="font-semibold">{subItem.label}</span>
                                                                </div>
                                                                <svg
                                                                    className="w-3 h-3 sm:w-4 sm:h-4 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300"
                                                                    fill="none"
                                                                    stroke="currentColor"
                                                                    viewBox="0 0 24 24"
                                                                    aria-hidden="true"
                                                                >
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5-5 5" />
                                                                </svg>
                                                            </a>
                                                        ) : (
                                                            <button
                                                                key={subIndex}
                                                                type="button"
                                                                onClick={() => scrollToSectionOnPage(subItem.path, subItem.section)}
                                                                className="flex items-center justify-between w-full text-left px-3 sm:px-4 py-2 sm:py-3 text-neutral-600 hover:text-teal-700 hover:bg-white/80 rounded-lg sm:rounded-xl transition-all duration-300 group text-sm sm:text-base"
                                                            >
                                                                <div className="flex items-center space-x-2 sm:space-x-3">
                                                                    <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-gradient-to-r from-teal-600 to-teal-700 opacity-50 group-hover:opacity-100 transition-all duration-300"></div>
                                                                    <span className="font-semibold">{subItem.label}</span>
                                                                </div>
                                                                <svg
                                                                    className="w-3 h-3 sm:w-4 sm:h-4 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all duration-300"
                                                                    fill="none"
                                                                    stroke="currentColor"
                                                                    viewBox="0 0 24 24"
                                                                    aria-hidden="true"
                                                                >
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5-5 5" />
                                                                </svg>
                                                            </button>
                                                        )
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navigation;