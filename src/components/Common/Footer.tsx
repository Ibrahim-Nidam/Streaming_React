import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-black border-t border-gray-800 py-12 px-6 text-gray-400">
            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                    <h4 className="text-white font-bold mb-4">Streaming</h4>
                    <p className="text-sm">Experience the best trailers and cinematics in one place.</p>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Explore</h4>
                    <ul className="text-sm space-y-2">
                        <li><Link to="/" className="hover:text-white transition">Home</Link></li>
                        <li><Link to="/watchlist" className="hover:text-white transition">My List</Link></li>
                        <li><Link to="/profile" className="hover:text-white transition">Profile</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Legal</h4>
                    <ul className="text-sm space-y-2">
                        <li>Privacy Policy</li>
                        <li>Terms of Service</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Contact</h4>
                    <p className="text-sm">support@streaming.com</p>
                </div>
            </div>
            <div className="text-center mt-12 text-xs border-t border-gray-900 pt-8">
                &copy; {new Date().getFullYear()} Streaming Platform. All rights reserved.
            </div>
        </footer>
    );
}