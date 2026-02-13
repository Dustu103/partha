
import { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase';
import { ExternalLink } from 'lucide-react';

interface ResearchPaper {
    id: string;
    title: string;
    description: string;
    link: string;
}

const ResearchPapers = () => {
    const [papers, setPapers] = useState<ResearchPaper[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const papersRef = ref(database, 'researchpapers');
        onValue(papersRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                setPapers(Object.entries(data).map(([key, value]: [string, any]) => ({
                    id: key,
                    title: value.title,
                    description: value.description,
                    link: value.link
                })));
            }
            setLoading(false);
        });
    }, []);

    const openLink = (link: string) => {
        if (link.startsWith('http') || link.startsWith('//')) {
            window.open(link, '_blank');
        } else {
            window.location.href = link;
        }
    };

    return (
        <section id="researchpapers" className="py-20 bg-slate-50">
            <div className="container" data-aos="fade-up">
                <div className="section-title">
                    <h2>Research Papers</h2>
                    <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-lg">A collection of my published research and academic contributions.</p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-10 w-10 border-2 border-slate-200 border-t-[#34b7a7]"></div>
                    </div>
                ) : (
                    <div className="grid gap-6 max-w-4xl mx-auto">
                        {papers.map((paper) => (
                            <div key={paper.id} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:border-l-4 hover:border-l-[#34b7a7] transition-all duration-200 group">
                                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-[#34b7a7] transition-colors">{paper.title}</h3>
                                <p className="text-slate-600 mb-6 leading-relaxed">{paper.description}</p>
                                <button
                                    className="text-[#34b7a7] font-semibold text-sm uppercase tracking-wide hover:underline flex items-center gap-2"
                                    onClick={() => openLink(paper.link)}
                                >
                                    Read Paper <ExternalLink className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default ResearchPapers;
