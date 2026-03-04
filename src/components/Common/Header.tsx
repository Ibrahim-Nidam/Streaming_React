import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useVideo } from '../../contexts/VideoContext';
import { type Video } from '../../types';

const Header = () => {
    const { user, logout } = useAuth();
    const { videos } = useVideo();
    const navigate = useNavigate();

    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState<Video[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (searchQuery.trim().length > 1) {
            const filtered = videos.filter(v =>
                v.title.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setSuggestions(filtered);
            setShowSuggestions(true);
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    }, [searchQuery, videos]);

    // Close suggestions when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelectVideo = (videoId: string) => {
        setSearchQuery('');
        setShowSuggestions(false);
        navigate(`/video/${videoId}`);
    };

    return (
        <header className="bg-black bg-opacity-95 text-white p-4 flex flex-col md:flex-row justify-between items-center fixed top-0 left-0 right-0 z-[9999] border-b border-gray-800 pointer-events-auto">
            <div className="flex items-center gap-8 w-full md:w-auto">
                <Link to="/" className="text-2xl font-black text-red-600 tracking-tighter hover:scale-105 transition-transform">
                    STREAMING
                </Link>

                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link to="/" className="text-gray-300 hover:text-white transition">Home</Link>
                    {user && (
                        <>
                            <Link to="/watchlist" className="text-gray-300 hover:text-white transition">My List</Link>
                            <Link to="/profile" className="text-gray-300 hover:text-white transition">Profile</Link>
                        </>
                    )}
                </nav>
            </div>

            <div className="flex items-center gap-4 mt-4 md:mt-0 w-full md:w-auto relative" ref={searchRef}>
                {/* Search Bar */}
                <div className="relative w-full md:w-64">
                    <input
                        type="text"
                        placeholder="Search titles..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-gray-800 bg-opacity-50 border border-gray-700 text-sm rounded-full px-4 py-2 focus:bg-gray-700 outline-none focus:ring-1 focus:ring-red-600 transition"
                    />

                    {/* Suggestions Dropdown */}
                    {showSuggestions && suggestions.length > 0 && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 z-[110]">
                            {suggestions.slice(0, 5).map(video => (
                                <button
                                    key={video.id}
                                    onClick={() => handleSelectVideo(video.id)}
                                    className="w-full flex items-center gap-3 p-3 hover:bg-gray-700 transition border-b border-gray-700 last:border-0"
                                >
                                    <img src={video.thumbnailUrl} className="w-12 h-8 object-cover rounded" alt="" />
                                    <div className="text-left">
                                        <p className="text-sm font-bold truncate">{video.title}</p>
                                        <p className="text-xs text-gray-400">{video.releaseYear}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {user ? (
                    <div className="flex items-center gap-4 pl-2">
                        <Link to="/profile" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-red-600 transition">
                            {user.username[0].toUpperCase()}
                        </Link>
                        <button
                            onClick={logout}
                            className="text-xs text-gray-400 hover:text-red-500 font-bold uppercase tracking-wider"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <Link to="/login" className="bg-red-600 px-5 py-1.5 rounded-md text-sm font-bold hover:bg-red-700 transition">
                        Log In
                    </Link>
                )}
            </div>
        </header>
    );
};

export default Header;