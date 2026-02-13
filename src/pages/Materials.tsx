
import { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase';
import { ExternalLink } from 'lucide-react';

interface Material {
    id: string;
    title: string;
    description: string;
    link: string;
}

const Materials = () => {
    const [materials, setMaterials] = useState<Material[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const materialsRef = ref(database, 'materials');
        onValue(materialsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                setMaterials(Object.entries(data).map(([key, value]: [string, any]) => ({
                    id: key,
                    title: value.title,
                    description: value.description,
                    link: value.link
                })));
            }
            setLoading(false);
        });
    }, []);

    return (
        <section id="materials" className="py-20 bg-white">
            <div className="container" data-aos="fade-up">
                <div className="section-title">
                    <h2>Materials</h2>
                    <p className="mt-4 text-slate-600 max-w-2xl mx-auto">Educational materials and resources.</p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-10 w-10 border-2 border-slate-200 border-t-[#34b7a7]"></div>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-100">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider w-16">No.</th>
                                        <th scope="col" className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider w-1/4">Title</th>
                                        <th scope="col" className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider w-1/3">Description</th>
                                        <th scope="col" className="px-6 py-5 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Link</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-100">
                                    {materials.map((material, index) => (
                                        <tr key={material.id} className="hover:bg-slate-50 transition-colors group">
                                            <td className="px-6 py-5 whitespace-nowrap text-sm text-slate-400 font-medium">{index + 1}</td>
                                            <td className="px-6 py-5 text-sm font-semibold text-slate-800">{material.title}</td>
                                            <td className="px-6 py-5 text-sm text-slate-600 leading-relaxed">{material.description}</td>
                                            <td className="px-6 py-5 text-sm">
                                                <a href={material.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-[#34b7a7] hover:underline hover:text-[#2a9d8f] font-medium break-all">
                                                    Visit <ExternalLink className="ml-1 w-3 h-3" />
                                                </a>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {materials.length === 0 && <div className="text-center py-8 text-slate-500">No materials found.</div>}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Materials;
