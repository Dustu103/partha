
import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <button
            className={`fixed bottom-4 right-4 z-50 w-10 h-10 rounded-full bg-[#34b7a7] text-white flex items-center justify-center transition-all duration-300 shadow-md hover:bg-[#2a9d8f] focus:outline-none ${isVisible ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-4'}`}
            onClick={(e) => { e.preventDefault(); scrollToTop(); }}
            aria-label="Back to Top"
        >
            <ArrowUp className="w-5 h-5" />
        </button>
    );
};

export default BackToTop;
