

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { ChevronRight, Quote } from 'lucide-react';

const About = () => {
    return (
        <div className="py-12 space-y-24">
            {/* About Section */}
            <section id="about" className="container mx-auto px-4">
                <div data-aos="fade-up">
                    <div className="section-title">
                        <h2>About</h2>
                        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">Get to learn more about my background and experience.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                        <div className="w-full">
                            <img src="/assets/img/portfolio/llp.jpeg" className="w-full rounded-lg shadow-lg object-cover" alt="Profile" />
                        </div>
                        <div className="lg:col-span-2 space-y-6">
                            <h3 className="text-2xl font-bold text-slate-800">Dr. Partha Pratim Mandal</h3>
                            <div className="flex flex-col md:flex-row gap-8 text-slate-600 italic border-l-4 border-[#34b7a7] pl-4 bg-slate-50 p-4 rounded">
                                <div>
                                    <p className="font-semibold text-lg text-slate-800 not-italic">Assistant Professor</p>
                                    <p>IIT (ISM) DHANBAD</p>
                                </div>
                            </div>
                            <p className="text-slate-600 leading-relaxed text-justify">
                                Dr. Partha Pratim Mandal is an Assistant Professor at IIT(ISM) Dhanbad, where he teaches basic geophysics and petrophysics and supervises energy transition projects. He received PhD from WASM, Curtin University, Australia. He is also a visiting scientist fellow at CSIRO and a technical advisor at Qeye. From 2011 onwards, he was actively involved in industrial projects, and from 2018 onwards, leading govt/industry-funded research and consultancy projects to improve reservoir characterization and developed comprehensive geomechanical modeling workflow in the energy/resource sectors. He serves as Vice-President of ASEG, WA chapter and technical committee member of IGS.
                            </p>
                            <p className="text-slate-600 leading-relaxed text-justify">
                                He received the ASEG Team Member Award from the Australian Society of Applied Geophysics (ASEG) WA for his contribution to society. Awarded HDR RTP fund by the Government of Australia in 2018 for conducting unconventional shale characterization research work at Curtin University. He has been a recipient of AAPG Grants-in-Aid and AIG student bursary.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 mt-8">
                                <ul className="space-y-3">
                                    <li className="flex items-center text-slate-600"><ChevronRight className="text-[#34b7a7] mr-2 w-4 h-4" /> <strong>Birthday:</strong> <span className="ml-2">1 May 1995</span></li>
                                    <li className="flex items-center text-slate-600"><ChevronRight className="text-[#34b7a7] mr-2 w-4 h-4" /> <strong>Website:</strong> <span className="ml-2">www.example.com</span></li>
                                    <li className="flex items-center text-slate-600"><ChevronRight className="text-[#34b7a7] mr-2 w-4 h-4" /> <strong>Phone:</strong> <span className="ml-2">+123 456 7890</span></li>
                                    <li className="flex items-center text-slate-600"><ChevronRight className="text-[#34b7a7] mr-2 w-4 h-4" /> <strong>City:</strong> <span className="ml-2">New York, USA</span></li>
                                </ul>
                                <ul className="space-y-3">
                                    <li className="flex items-center text-slate-600"><ChevronRight className="text-[#34b7a7] mr-2 w-4 h-4" /> <strong>Age:</strong> <span className="ml-2">30</span></li>
                                    <li className="flex items-center text-slate-600"><ChevronRight className="text-[#34b7a7] mr-2 w-4 h-4" /> <strong>Degree:</strong> <span className="ml-2">Master</span></li>
                                    <li className="flex items-center text-slate-600"><ChevronRight className="text-[#34b7a7] mr-2 w-4 h-4" /> <strong>Email:</strong> <span className="ml-2">email@example.com</span></li>
                                    <li className="flex items-center text-slate-600"><ChevronRight className="text-[#34b7a7] mr-2 w-4 h-4" /> <strong>Freelance:</strong> <span className="ml-2">Available</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Education Section (Testimonials Style) */}
            <section className="bg-slate-50 py-16">
                <div className="container mx-auto px-4" data-aos="fade-up">
                    <div className="section-title">
                        <h2>Education</h2>
                    </div>

                    <Swiper
                        modules={[Pagination, Autoplay]}
                        pagination={{ clickable: true, dynamicBullets: true }}
                        autoplay={{ delay: 5000, disableOnInteraction: false }}
                        loop={true}
                        speed={600}
                        spaceBetween={30}
                        className="pb-12"
                        breakpoints={{
                            640: { slidesPerView: 1 },
                            768: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                    >
                        {[
                            { title: "BSc in Physics", subtitle: "Presidency College, University of Calcutta, Kolkata", desc: "First class honours with distinction" },
                            { title: "MSc Tech in Applied Geophysicss", subtitle: "IIT (ISM), Dhanbad", desc: "First class with CGPA of 8.38/10 • Dissertation thesis on “Fracture identification and its evaluation from borehole image logs”" },
                            { title: "PhD in Petroleum Engineering", subtitle: "Curtin University, Perth", desc: "Thesis Title: Geomechanical characterization of unconventional gas shale. Recipient of multiple scholarship and student awards." },
                        ].map((item, index) => (
                            <SwiperSlide key={index} className="h-full">
                                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 h-full flex flex-col justify-center items-center text-center hover:shadow-md transition-shadow">
                                    <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                                    <h5 className="text-sm font-semibold text-[#34b7a7] mb-4 uppercase tracking-wide">{item.subtitle}</h5>
                                    <p className="text-slate-600 text-sm italic">
                                        <Quote className="text-[#34b7a7] w-6 h-6 opacity-50 mr-2 inline-block -mt-2 transform scale-x-[-1]" />
                                        {item.desc}
                                        <Quote className="text-[#34b7a7] w-6 h-6 opacity-50 ml-2 inline-block -mt-2" />
                                    </p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>
        </div>
    );
};

export default About;
