
import { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase';
import { ArrowUpRight } from 'lucide-react';

interface Student {
    id: string;
    heading: string;
    description: string;
    img: string;
    routerlink: string;
}

const Students = () => {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const studentsRef = ref(database, 'students');
        onValue(studentsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                setStudents(Object.entries(data).map(([key, value]: [string, any]) => ({
                    id: key,
                    heading: value.heading || value.title,
                    description: value.description,
                    img: value.img,
                    routerlink: value.routerlink
                })));
            }
            setLoading(false);
        });
    }, []);

    return (
        <section id="students" className="py-20 bg-white">
            <div className="container" data-aos="fade-up">
                <div className="section-title">
                    <h2>Students</h2>
                    <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-lg">Highlighting the achievements and work of my students.</p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-10 w-10 border-2 border-slate-200 border-t-[#34b7a7]"></div>
                    </div>
                ) : (
                    <div className="space-y-12 max-w-5xl mx-auto">
                        {students.map((student) => (
                            <div key={student.id} className="group bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col md:flex-row gap-0 hover:border-[#34b7a7]/30 transition-colors">
                                <div className="md:w-2/5 lg:w-1/3 min-h-[280px] md:min-h-0 relative overflow-hidden">
                                    <img src={student.img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={student.heading} />
                                </div>
                                <div className="p-8 md:p-10 lg:p-12 md:w-3/5 lg:w-2/3 flex flex-col justify-center">
                                    <h3 className="text-2xl font-bold text-slate-800 mb-4">{student.heading}</h3>
                                    <p className="text-slate-600 leading-relaxed mb-8 text-lg">{student.description}</p>
                                    {student.routerlink && (
                                        <div>
                                            <a href={student.routerlink} target="_blank" rel="noopener noreferrer" className="btn-outline text-sm">
                                                View Project Details <ArrowUpRight className="ml-2 w-4 h-4" />
                                            </a>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Students;
