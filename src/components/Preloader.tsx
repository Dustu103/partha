
import { useEffect, useState } from 'react';

const Preloader = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const handleLoad = () => setLoading(false);

        // Check if window is already loaded
        if (document.readyState === 'complete') {
            setLoading(false);
        } else {
            window.addEventListener('load', handleLoad);
            // Fallback timeout
            setTimeout(() => setLoading(false), 800);
        }

        return () => window.removeEventListener('load', handleLoad);
    }, []);

    if (!loading) return null;

    return (
        <div id="preloader" className="fixed inset-0 z-[9999] flex items-center justify-center bg-white transition-opacity duration-300">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#34b7a7]"></div>
        </div>
    );
};

export default Preloader;
