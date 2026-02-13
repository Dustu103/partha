
import { MapPin, Mail, Phone, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-slate-50">
            <div className="container" data-aos="fade-up">

                <div className="section-title">
                    <h2>Contact</h2>
                    <p className="mt-4 text-slate-600 max-w-2xl mx-auto">Get in touch for collaborations, research inquiries, or student queries.</p>
                </div>

                <div className="mb-12 rounded-2xl overflow-hidden shadow-sm border border-slate-100" data-aos="fade-up">
                    <iframe style={{ border: 0, width: '100%', height: '400px' }} src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12097.433213460943!2d-74.0062269!3d40.7101282!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xb89d1fe6bc499443!2sDowntown+Conference+Center!5e0!3m2!1smk!2sbg!4v1539943755621" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1" data-aos="fade-right">
                        <div className="space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-full">
                            <div className="flex items-start group">
                                <div className="bg-slate-50 rounded-full w-12 h-12 flex items-center justify-center mr-4 group-hover:bg-[#34b7a7] transition-colors duration-300">
                                    <MapPin className="w-6 h-6 text-[#34b7a7] group-hover:text-white transition-colors duration-300" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-lg font-bold text-slate-800">Location:</h4>
                                    <p className="text-slate-600">A108 Adam Street, New York, NY 535022</p>
                                </div>
                            </div>
                            <div className="flex items-start group">
                                <div className="bg-slate-50 rounded-full w-12 h-12 flex items-center justify-center mr-4 group-hover:bg-[#34b7a7] transition-colors duration-300">
                                    <Mail className="w-6 h-6 text-[#34b7a7] group-hover:text-white transition-colors duration-300" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-lg font-bold text-slate-800">Email:</h4>
                                    <p className="text-slate-600">info@example.com</p>
                                </div>
                            </div>
                            <div className="flex items-start group">
                                <div className="bg-slate-50 rounded-full w-12 h-12 flex items-center justify-center mr-4 group-hover:bg-[#34b7a7] transition-colors duration-300">
                                    <Phone className="w-6 h-6 text-[#34b7a7] group-hover:text-white transition-colors duration-300" />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-lg font-bold text-slate-800">Call:</h4>
                                    <p className="text-slate-600">+1 5589 55488 55s</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2" data-aos="fade-left">
                        <form action="forms/contact.php" method="post" role="form" className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-100 h-full">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div className="form-group">
                                    <input type="text" name="name" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-[#34b7a7] focus:ring-1 focus:ring-[#34b7a7] focus:outline-none transition-all" id="name" placeholder="Your Name" required />
                                </div>
                                <div className="form-group">
                                    <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-[#34b7a7] focus:ring-1 focus:ring-[#34b7a7] focus:outline-none transition-all" name="email" id="email" placeholder="Your Email" required />
                                </div>
                            </div>
                            <div className="form-group mb-6">
                                <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-[#34b7a7] focus:ring-1 focus:ring-[#34b7a7] focus:outline-none transition-all" name="subject" id="subject" placeholder="Subject" required />
                            </div>
                            <div className="form-group mb-6">
                                <textarea className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-[#34b7a7] focus:ring-1 focus:ring-[#34b7a7] focus:outline-none transition-all resize-y min-h-[150px]" name="message" rows={5} placeholder="Message" required></textarea>
                            </div>
                            <div className="text-center">
                                <button type="submit" className="inline-flex items-center px-8 py-3 bg-[#34b7a7] text-white rounded-full hover:bg-[#2a9d8f] transition-all shadow-md text-sm font-semibold tracking-wide uppercase group">
                                    Send Message <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </section>
    );
};
export default Contact;
