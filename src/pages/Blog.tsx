
import { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase';
import { ArrowRight } from 'lucide-react';

interface BlogPost {
    id: string;
    title: string;
    description: string;
    img?: string;
}

const Blog = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const blogsRef = ref(database, 'blogs');
        onValue(blogsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                setPosts(Object.entries(data).map(([key, value]: [string, any]) => ({
                    id: key,
                    title: value.title,
                    description: value.description,
                    img: value.img
                })));
            }
            setLoading(false);
        });
    }, []);

    return (
        <section id="blog" className="py-20 bg-slate-50">
            <div className="container" data-aos="fade-up">
                <div className="section-title">
                    <h2>Blog</h2>
                    <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-lg">Insights and updates from my research journey.</p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-10 w-10 border-2 border-slate-200 border-t-[#34b7a7]"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                        {posts.map((post) => (
                            <article key={post.id} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:border-[#34b7a7]/30 transition-colors h-full flex flex-col group">
                                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-[#34b7a7] transition-colors leading-tight">
                                    <a href="#">{post.title}</a>
                                </h3>
                                <p className="text-slate-600 leading-relaxed mb-6 flex-grow line-clamp-4">{post.description}</p>
                                <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between text-sm">
                                    <span className="text-slate-400 font-medium">Article</span>
                                    <a href="#" className="text-[#34b7a7] font-semibold hover:underline inline-flex items-center">Read Article <ArrowRight className="ml-1 w-4 h-4" /></a>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Blog;
