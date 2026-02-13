
import { useEffect } from 'react';
import AOS from 'aos';

const ResearchProjects = () => {
    useEffect(() => {
        AOS.refresh();
    }, []);

    const projects = [
        {
            title: "Project 1 Title",
            description: "Detailed description of the first research project. This paragraph explains the objectives, methodologies, and key findings of the project. It provides a comprehensive overview for readers interested in this specific area of study."
        },
        {
            title: "Project 2 Title",
            description: "Detailed description of the second research project. This section covers the scope of the work, the team involved, and the potential impact of the research. It is designed to give a clear understanding of the project's significance."
        },
        {
            title: "Project 3 Title",
            description: "Detailed description of the third research project. Here, we discuss the challenges faced, the solutions implemented, and the future directions of this research. The paragraph serves as specific documentation of the project's lifecycle."
        }
    ];

    return (
        <section id="research-projects" className="py-20 bg-slate-50">
            <div className="container mx-auto px-4" data-aos="fade-up">
                <div className="section-title text-center mb-12">
                    <h2 className="text-3xl font-bold text-slate-800">Research Projects</h2>
                    <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg">
                        Overview of ongoing and completed research projects.
                    </p>
                </div>

                <div className="grid gap-8 max-w-4xl mx-auto">
                    {projects.map((project, index) => (
                        <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
                            <h3 className="text-2xl font-bold text-slate-800 mb-4">{project.title}</h3>
                            <p className="text-slate-600 leading-relaxed text-justify">
                                {project.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ResearchProjects;
