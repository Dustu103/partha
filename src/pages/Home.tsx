
import { NavLink } from 'react-router-dom';
import { ArrowRight, FileText, Users } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero / About Summary Section */}
            <section id="hero" className="flex items-center min-h-[calc(100vh-80px)] bg-white py-12 md:py-0">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
                        {/* Image Section - First on Mobile, Left on Desktop */}
                        <div className="w-full md:w-1/3 flex justify-center md:justify-end" data-aos="fade-right">
                            <div className="relative">
                                <div className="absolute inset-0 bg-[#34b7a7] rounded-full blur-xl opacity-20 transform translate-x-4 translate-y-4"></div>
                                <img src="/assets/img/portfolio/ui.jpeg" alt="Dr. Partha Pratim Mandal" className="relative z-10 rounded-full shadow-2xl w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 object-cover border-4 border-white" />
                            </div>
                        </div>

                        {/* Text Section */}
                        <div className="w-full md:w-2/3 text-center md:text-left space-y-6" data-aos="fade-left">
                            <div>
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight mb-2">Dr. Partha Pratim Mandal</h1>
                                <p className="text-xl md:text-2xl text-[#34b7a7] font-medium font-heading">Assistant Professor at IIT (ISM) Dhanbad</p>
                            </div>
                            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto md:mx-0">
                                Dr. Partha Pratim Mandal is an Assistant Professor at IIT(ISM) Dhanbad, teaching geophysics and petrophysics. With a PhD from Curtin University and industry experience, he leads research in reservoir characterization and geomechanical modeling.
                            </p>
                            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                <NavLink to="/about" className="btn-primary">About Me</NavLink>
                                <NavLink to="/research-papers" className="btn-outline">My Research</NavLink>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Publications Preview */}
            <section className="bg-slate-50 py-20">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="max-w-6xl mx-auto" data-aos="fade-up">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-slate-200 pb-6">
                            <div>
                                <h2 className="text-3xl font-bold text-slate-800 mb-2">Recent Publications</h2>
                                <p className="text-slate-500">Selected works from journals and conferences</p>
                            </div>
                            <NavLink to="/research-papers" className="hidden md:inline-flex items-center text-[#34b7a7] font-semibold hover:underline mt-4 md:mt-0 group">View All Publications <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" /></NavLink>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Journal Papers */}
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2"><FileText className="text-[#34b7a7] w-5 h-5" /> Journal Papers</h3>
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                    <p className="text-slate-700 leading-relaxed text-sm">Mandal, P.P., Sarout, J., and Rezaee, R. (2021). <strong>Mechanical properties of Goldwyer shale from deformation experiment at in-situ stress – Part I.</strong> Submitted for Rock Mechanics and Rock Engineering journal.</p>
                                </div>
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                    <p className="text-slate-700 leading-relaxed text-sm">Mandal, P.P., Sarout, J., and Rezaee, R. (2021). <strong>Creep behaviour, frictional slip properties and viscoelastic stress relaxation rheology model.</strong> Under preparation for Rock Mechanics and Rock Engineering journal.</p>
                                </div>
                            </div>

                            {/* Conference Papers */}
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2"><Users className="text-[#34b7a7] w-5 h-5" /> Conference Proceedings</h3>
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                    <p className="text-slate-700 leading-relaxed text-sm">Mandal, P.P., Salimzadeh, S., Sarout, J., and Rezaee, R. (2021). <strong>Optimizing Hydraulic Fracturing Simulation Under Varying Least Principal Stress at Depth.</strong> URTeC 2021, Houstan, Texas, USA.</p>
                                </div>
                                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                    <p className="text-slate-700 leading-relaxed text-sm">Iqbal, M. A., Mandal, P. P., et al. (2021). <strong>Integration of mechanical stratigraphy with lithofacies in Goldwyer shale.</strong> 82nd EAGE Annual Conference and Exhibition, Amsterdam.</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 text-center md:hidden">
                            <NavLink to="/research-papers" className="text-[#34b7a7] font-semibold hover:underline inline-flex items-center group">View All Publications <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" /></NavLink>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
