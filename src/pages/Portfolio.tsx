
import { useState, useEffect } from 'react';
import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';
import { Plus, Link as LinkIcon } from 'lucide-react';

interface PortfolioItem {
    id: number;
    category: 'app' | 'card' | 'web';
    title: string;
    image: string;
}

const portfolioItems: PortfolioItem[] = [
    { id: 1, category: 'app', title: 'App 1', image: '/assets/img/portfolio/portfolio-1.jpg' },
    { id: 2, category: 'web', title: 'Web 3', image: '/assets/img/portfolio/portfolio-2.jpg' },
    { id: 3, category: 'app', title: 'App 2', image: '/assets/img/portfolio/portfolio-3.jpg' },
    { id: 4, category: 'card', title: 'Card 2', image: '/assets/img/portfolio/portfolio-4.jpg' },
    { id: 5, category: 'web', title: 'Web 2', image: '/assets/img/portfolio/portfolio-5.jpg' },
    { id: 6, category: 'app', title: 'App 3', image: '/assets/img/portfolio/portfolio-6.jpg' },
    { id: 7, category: 'card', title: 'Card 1', image: '/assets/img/portfolio/portfolio-7.jpg' },
    { id: 8, category: 'card', title: 'Card 3', image: '/assets/img/portfolio/portfolio-8.jpg' },
    { id: 9, category: 'web', title: 'Web 3', image: '/assets/img/portfolio/portfolio-9.jpg' },
];

const Portfolio = () => {
    const [filter, setFilter] = useState('*');
    const [filteredItems, setFilteredItems] = useState(portfolioItems);

    useEffect(() => {
        if (filter === '*') {
            setFilteredItems(portfolioItems);
        } else {
            setFilteredItems(portfolioItems.filter(item => item.category === filter));
        }
    }, [filter]);

    useEffect(() => {
        const lightbox = GLightbox({
            selector: '.portfolio-lightbox'
        });
        return () => lightbox.destroy();
    }, [filteredItems]);

    return (
        <section id="portfolio" className="py-20 bg-white">
            <div className="container" data-aos="fade-up">
                <div className="section-title">
                    <h2>Portfolio</h2>
                    <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-lg">Browse through my recent projects and works.</p>
                </div>

                <div className="flex justify-center mb-16">
                    <ul className="inline-flex flex-wrap justify-center gap-4 bg-slate-50 p-2 rounded-full border border-slate-100">
                        {['*', 'app', 'card', 'web'].map(cat => (
                            <li
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`cursor-pointer px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wide transition-colors ${filter === cat ? 'bg-[#34b7a7] text-white shadow-sm' : 'text-slate-600 hover:text-[#34b7a7] hover:bg-white'}`}
                            >
                                {cat === '*' ? 'All' : cat}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                    {filteredItems.map(item => (
                        <div key={item.id} className="group relative overflow-hidden rounded-xl bg-slate-100 aspect-[4/3]">
                            <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={item.title} />
                            <div className="absolute inset-x-4 bottom-4 bg-white/95 backdrop-blur-sm p-6 rounded-lg shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-800 mb-1">{item.title}</h4>
                                        <p className="text-slate-500 text-sm uppercase font-medium tracking-wider">{item.category}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <a href={item.image} data-gallery="portfolioGallery" className="portfolio-lightbox flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 text-slate-600 hover:bg-[#34b7a7] hover:text-white transition-colors" title={item.title}><Plus className="w-5 h-5" /></a>
                                        <a href="/portfolio-details" className="portfolio-details-lightbox flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 text-slate-600 hover:bg-[#34b7a7] hover:text-white transition-colors" title="Details"><LinkIcon className="w-4 h-4" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Portfolio;
