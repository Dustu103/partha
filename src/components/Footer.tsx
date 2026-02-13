
const Footer = () => {
    return (
        <footer id="footer" className="bg-white border-t border-slate-100">
            <div className="container py-12">
                <div className="text-center space-y-2">
                    <div className="text-sm text-slate-600">
                        &copy; {new Date().getFullYear()} <strong><span className="text-[#34b7a7]">Dr. Partha Pratim Mandal</span></strong>. All Rights Reserved
                    </div>
                </div>
            </div>
        </footer>
    );
};
export default Footer;
