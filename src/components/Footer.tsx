import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { footerData } from '../data/footer';
import { navigationData } from '../data/navigation';
import { theme } from '../utils/theme';
import { useNavigate } from 'react-router-dom';
import { useCallback } from 'react';
function Footer({ openContactForm }) {
    const productLinks = navigationData.menuItems.find(item => item.label === 'Product')?.items;
    const whyLinks = navigationData.menuItems.find(item => item.label === 'Why')?.items;
    const qlingoLinks = navigationData.menuItems.find(item => item.label === 'Qlingo')?.items;
    const downloadLinks = navigationData.menuItems.find(item => item.label === 'Download')?.items;
    const aboutLinks = navigationData.menuItems.find(item => item.label === 'About Us')?.items;
    const navigate = useNavigate();


    const scrollToSectionOnPage = useCallback((path, sectionId) => {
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

    return (
        <footer style={{ background: theme.gradients.primary }} className="relative">
            {/* Decorative background pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:50px_50px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 text-white">
                    {/* Company Info - Takes more space */}
                    <div className="lg:col-span-5 space-y-6">
                        {/* Logo and Company Name */}
                        <div className="flex items-center space-x-4 mb-6">
                            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl p-3 flex items-center justify-center">
                                <img src={navigationData.logo.image} alt="logo" className="w-full h-full object-contain" />
                            </div>
                            <span className="font-bold text-3xl tracking-tight">{navigationData.logo.text}</span>
                        </div>

                        {/* Description */}
                        <div className="space-y-4">
                            {footerData.company.description.map((item, index) => (
                                <p key={index} className="text-white/90 text-lg leading-relaxed font-medium">
                                    {item}
                                </p>
                            ))}
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-4 pt-4">
                            {footerData.company.phones.map((phone, index) => (
                                <div key={index} className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-colors">
                                        <FaPhone className="w-5 h-5" />
                                    </div>
                                    <span className="text-white/90 text-lg font-medium">{phone}</span>
                                </div>
                            ))}
                            <div className="flex items-center gap-4 group">
                                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-colors">
                                    <FaEnvelope className="w-5 h-5" />
                                </div>
                                <span className="text-white/90 text-lg font-medium">{footerData.company.email}</span>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Links - Organized in columns */}
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Product Links */}
                        <div className="space-y-4">
                            <h3 className="font-bold text-xl mb-6 text-white relative">
                                Product
                                <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-white/50 rounded-full"></div>
                            </h3>
                            <ul className="space-y-3">
                                {productLinks?.map((item, index) => (
                                    <li key={index}>
                                        <Link
                                            to={`${item.path}#${item.section}`}
                                            className="text-white/80 hover:text-white transition-all duration-200 hover:translate-x-1 block py-1"
                                            onClick={() => scrollToSectionOnPage(item.path, item?.section)}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Why Links */}
                        <div className="space-y-4">
                            <h3 className="font-bold text-xl mb-6 text-white relative">
                                Why Us
                                <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-white/50 rounded-full"></div>
                            </h3>
                            <ul className="space-y-3">
                                {whyLinks?.map((item, index) => (
                                    <li key={index}>
                                        <Link
                                            to={`${item.path}#${item.section}`}
                                            className="text-white/80 hover:text-white transition-all duration-200 hover:translate-x-1 block py-1"
                                            onClick={() => scrollToSectionOnPage(item.path, item?.section)}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Qlingo & Downloads */}
                        <div className="space-y-4">
                            <h3 className="font-bold text-xl mb-6 text-white relative">
                                Resources
                                <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-white/50 rounded-full"></div>
                            </h3>
                            <ul className="space-y-3">
                                {qlingoLinks?.map((item, index) => (
                                    <li key={index}>
                                        {item.external ? (
                                            <a
                                                href={item.path}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-white/80 hover:text-white transition-all duration-200 hover:translate-x-1 block py-1"
                                            >
                                                {item.label}
                                            </a>
                                        ) : (
                                            <Link
                                                to={`${item.path}#${item.section}`}
                                                className="text-white/80 hover:text-white transition-all duration-200 hover:translate-x-1 block py-1"
                                                onClick={() => scrollToSectionOnPage(item.path, item?.section)}
                                            >
                                                {item.label}
                                            </Link>
                                        )}
                                    </li>
                                ))}
                                {downloadLinks?.map((item, index) => (
                                    <li key={index}>
                                        <a
                                            href={item.path}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white/80 hover:text-white transition-all duration-200 hover:translate-x-1 block py-1"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Company Links */}
                        <div className="space-y-4">
                            <h3 className="font-bold text-xl mb-6 text-white relative">
                                Company
                                <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-white/50 rounded-full"></div>
                            </h3>
                            <ul className="space-y-3">
                                {aboutLinks?.slice(0, -1).map((item, index) => (
                                    <li key={index}>
                                        <Link
                                            to={item.path}
                                            className="text-white/80 hover:text-white transition-all duration-200 hover:translate-x-1 block py-1"
                                            onClick={() => scrollToSectionOnPage(item.path, item?.section)}
                                            
                                        >
                                        {item.label}
                                    </Link>
                                    </li>
                                ))}
                            <li>
                                <button
                                    onClick={openContactForm}
                                    className="text-white/80 hover:text-white transition-all duration-200 hover:translate-x-1 block py-1 text-left"
                                >
                                    Contact Us
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="border-t border-white/20 mt-16 pt-10 flex flex-col lg:flex-row justify-between items-center gap-6">
                <div className="text-center">
                    <p className="text-white/80 text-base mb-2">
                        &copy; {new Date().getFullYear()} {footerData.company.name}. All rights reserved.
                    </p>

                </div>

                {/* Social Media Links */}
                {/* <div className="flex space-x-4">
                        {[
                            { icon: FaFacebook, href: "#", label: "Facebook" },
                            { icon: FaTwitter, href: "#", label: "Twitter" },
                            { icon: FaInstagram, href: "#", label: "Instagram" },
                            { icon: FaLinkedin, href: "#", label: "LinkedIn" }
                        ].map((social, index) => (
                            <a 
                                key={index}
                                href={social.href} 
                                className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-white/80 hover:text-white hover:bg-white/30 transition-all duration-200 hover:scale-110 group"
                                aria-label={social.label}
                            >
                                <social.icon size={20} className="group-hover:scale-110 transition-transform" />
                            </a>
                        ))}
                    </div> */}
            </div>
        </div>
        </footer >
    );
}

export default Footer;