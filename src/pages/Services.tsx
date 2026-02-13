
import { Monitor, FileText, Database, Layers, Layout, Landmark } from 'lucide-react';

const Services = () => {
    return (
        <section id="services" className="py-20 bg-slate-50">
            <div className="container" data-aos="fade-up">

                <div className="section-title">
                    <h2>Services</h2>
                    <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-lg">Magnam dolores commodi suscipit. Necessitatibus eius consequatur ex aliquid fuga eum quidem.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                    {[
                        { title: "Lorem Ipsum", desc: "Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi", Icon: Monitor },
                        { title: "Sed Perspiciatis", desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore", Icon: FileText },
                        { title: "Magni Dolores", desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia", Icon: Database },
                        { title: "Nemo Enim", desc: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis", Icon: Layers },
                        { title: "Dele Cardo", desc: "Quis consequatur saepe eligendi voluptatem consequatur dolor consequuntur", Icon: Layout },
                        { title: "Divera Don", desc: "Modi nostrum vel laborum. Porro fugit error sit minus sapiente sit aspernatur", Icon: Landmark },
                    ].map((service, index) => (
                        <div key={index} className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 hover:border-[#34b7a7]/30 transition-colors flex flex-col h-full" data-aos="fade-up" data-aos-delay={(index + 1) * 100}>
                            <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#34b7a7]/10 text-[#34b7a7]">
                                <service.Icon className="w-8 h-8" strokeWidth={1.5} />
                            </div>
                            <h4 className="text-xl font-bold mb-4 text-slate-800">{service.title}</h4>
                            <p className="text-slate-600 leading-relaxed flex-grow">{service.desc}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};
export default Services;
