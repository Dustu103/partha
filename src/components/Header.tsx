
import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Twitter, Linkedin, Mail } from 'lucide-react';

const Header = () => {
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setIsMobileNavOpen(false);
        setIsDropdownOpen(false);
    }, [location]);

    return (
        <header id="header" className="fixed w-full top-0 z-[100] bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-300">
            <div className="container mx-auto px-4 md:px-8 h-20 flex justify-between items-center bg-transparent">

                <div className="logo relative z-[101]">
                    <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800">
                        <NavLink to="/" onClick={() => setIsMobileNavOpen(false)} className="hover:text-[#34b7a7] transition-colors">Dr. Partha Pratim Mandal</NavLink>
                    </h1>
                </div>

                {/* Desktop Nav */}
                <nav id="navbar" className="hidden lg:flex items-center gap-8">
                    <NavLink to="/" className={({ isActive }) => `text-sm font-semibold uppercase tracking-wide transition-colors ${isActive ? 'text-[#34b7a7]' : 'text-slate-600 hover:text-[#34b7a7]'}`}>Home</NavLink>
                    <NavLink to="/about" className={({ isActive }) => `text-sm font-semibold uppercase tracking-wide transition-colors ${isActive ? 'text-[#34b7a7]' : 'text-slate-600 hover:text-[#34b7a7]'}`}>About</NavLink>

                    <div className="relative group">
                        <button className="flex items-center text-sm font-semibold uppercase tracking-wide text-slate-600 hover:text-[#34b7a7] transition-colors py-2 group-hover:text-[#34b7a7]">
                            Research <ChevronDown className="ml-1 w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
                        </button>
                        <div className="absolute top-full left-0 mt-0 w-56 bg-white rounded-lg shadow-xl border border-slate-100 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left translate-y-2 group-hover:translate-y-0">
                            <div className="py-2">
                                <NavLink to="/students" className="block px-6 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#34b7a7] transition-colors">Students</NavLink>
                                <NavLink to="/research-papers" className="block px-6 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#34b7a7] transition-colors">Research Papers</NavLink>
                                <NavLink to="/research-projects" className="block px-6 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#34b7a7] transition-colors">Projects</NavLink>
                            </div>
                        </div>
                    </div>

                    <NavLink to="/materials" className={({ isActive }) => `text-sm font-semibold uppercase tracking-wide transition-colors ${isActive ? 'text-[#34b7a7]' : 'text-slate-600 hover:text-[#34b7a7]'}`}>Materials</NavLink>
                    <NavLink to="/blog" className={({ isActive }) => `text-sm font-semibold uppercase tracking-wide transition-colors ${isActive ? 'text-[#34b7a7]' : 'text-slate-600 hover:text-[#34b7a7]'}`}>Blog</NavLink>
                    <NavLink to="/contact" className={({ isActive }) => `btn-primary text-xs uppercase px-5 py-2 h-auto shadow-none hover:shadow-md ${isActive ? 'opacity-100' : ''}`}>Contact</NavLink>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="lg:hidden text-slate-800 p-2 focus:outline-none z-[101] hover:text-[#34b7a7] transition-colors"
                    onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
                    aria-label="Toggle navigation"
                >
                    {isMobileNavOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                </button>

            </div>

            {/* Mobile Nav Overlay */}
            <div className={`fixed inset-0 h-screen bg-white z-[90] flex flex-col pt-24 px-6 pb-8 transition-transform duration-300 ease-in-out ${isMobileNavOpen ? 'translate-x-0' : 'translate-x-full'} overflow-y-auto`}>
                <nav className="flex flex-col gap-6 text-lg font-medium items-center text-center">
                    <NavLink to="/" onClick={() => setIsMobileNavOpen(false)} className={({ isActive }) => isActive ? 'text-[#34b7a7]' : 'text-slate-800'}>Home</NavLink>
                    <NavLink to="/about" onClick={() => setIsMobileNavOpen(false)} className={({ isActive }) => isActive ? 'text-[#34b7a7]' : 'text-slate-800'}>About</NavLink>

                    <div className="w-full max-w-xs flex flex-col items-center">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="flex items-center justify-center text-slate-800 py-2"
                        >
                            Research <ChevronDown className={`ml-2 w-5 h-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isDropdownOpen && (
                            <div className="mt-2 flex flex-col gap-4 bg-slate-50 rounded-xl p-4 w-full">
                                <NavLink to="/students" onClick={() => setIsMobileNavOpen(false)} className="text-base text-slate-600 block hover:text-[#34b7a7]">Students</NavLink>
                                <NavLink to="/research-papers" onClick={() => setIsMobileNavOpen(false)} className="text-base text-slate-600 block hover:text-[#34b7a7]">Research Papers</NavLink>
                                <NavLink to="/research-projects" onClick={() => setIsMobileNavOpen(false)} className="text-base text-slate-600 block hover:text-[#34b7a7]">Projects</NavLink>
                            </div>
                        )}
                    </div>

                    <NavLink to="/materials" onClick={() => setIsMobileNavOpen(false)} className={({ isActive }) => isActive ? 'text-[#34b7a7]' : 'text-slate-800'}>Materials</NavLink>
                    <NavLink to="/blog" onClick={() => setIsMobileNavOpen(false)} className={({ isActive }) => isActive ? 'text-[#34b7a7]' : 'text-slate-800'}>Blog</NavLink>
                    <NavLink to="/contact" onClick={() => setIsMobileNavOpen(false)} className={({ isActive }) => isActive ? 'text-[#34b7a7]' : 'text-slate-800'}>Contact</NavLink>
                </nav>

                <div className="mt-auto pt-10 flex justify-center gap-8">
                    <a href="#" className="text-slate-400 hover:text-[#34b7a7] transition-colors"><Twitter className="w-6 h-6" /></a>
                    <a href="#" className="text-slate-400 hover:text-[#34b7a7] transition-colors"><Linkedin className="w-6 h-6" /></a>
                    <a href="#" className="text-slate-400 hover:text-[#34b7a7] transition-colors"><Mail className="w-6 h-6" /></a>
                </div>
            </div>
        </header>
    );
};

export default Header;
