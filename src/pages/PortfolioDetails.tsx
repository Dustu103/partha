
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const PortfolioDetails = () => {
    return (
        <main id="main" className="py-24 bg-white">
            <section id="portfolio-details" className="portfolio-details">
                <div className="container mx-auto px-4">

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                        <div className="lg:col-span-2">
                            <Swiper
                                modules={[Pagination, Autoplay]}
                                pagination={{ clickable: true }}
                                autoplay={{ delay: 5000 }}
                                loop={true}
                                className="portfolio-details-slider rounded-lg shadow-lg"
                            >
                                <SwiperSlide>
                                    <img src="/assets/img/portfolio/portfolio-1.jpg" alt="" className="w-full h-auto object-cover" />
                                </SwiperSlide>
                                <SwiperSlide>
                                    <img src="/assets/img/portfolio/portfolio-2.jpg" alt="" className="w-full h-auto object-cover" />
                                </SwiperSlide>
                                <SwiperSlide>
                                    <img src="/assets/img/portfolio/portfolio-3.jpg" alt="" className="w-full h-auto object-cover" />
                                </SwiperSlide>
                            </Swiper>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-white p-8 shadow-md rounded-lg mb-8 border border-slate-100">
                                <h3 className="text-2xl font-bold text-slate-800 border-b pb-4 mb-4">Project information</h3>
                                <ul className="space-y-4">
                                    <li className="flex text-slate-600"><strong className="w-32 text-slate-800">Category</strong>: Web design</li>
                                    <li className="flex text-slate-600"><strong className="w-32 text-slate-800">Client</strong>: ASU Company</li>
                                    <li className="flex text-slate-600"><strong className="w-32 text-slate-800">Project date</strong>: 01 March, 2020</li>
                                    <li className="flex text-slate-600"><strong className="w-32 text-slate-800">Project URL</strong>: <a href="#" className="text-[#34b7a7] hover:underline">www.example.com</a></li>
                                </ul>
                            </div>
                            <div className="portfolio-description">
                                <h2 className="text-2xl font-bold text-slate-800 mb-4">This is an example of portfolio detail</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    Autem ipsum nam porro corporis rerum. Quis eos dolorem eos itaque inventore commodi labore quia quia. Exercitationem repudiandae officiis neque suscipit non officia eaque itaque enim. Voluptatem officia accusantium nesciunt est omnis tempora consectetur dignissimos. Sequi nulla at esse enim cum deserunt eius.
                                </p>
                            </div>
                        </div>

                    </div>

                </div>
            </section>
        </main>
    );
};

export default PortfolioDetails;
