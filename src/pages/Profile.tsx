import { useAuth } from '../hooks/useAuth';
import { useVideo } from '../contexts/VideoContext';
import { Link } from 'react-router-dom';

export default function Profile() {
    const { user } = useAuth();
    const { watchlist, watchHistory, videos } = useVideo();

    // Mapping history entries to full video objects
    const watchedVideos = watchHistory
        .map(h => videos.find(v => v.id === h.videoId))
        .filter(v => v !== undefined)
        .reverse() // Newest first
        .slice(0, 4); // Show only last 4

    // Calculate real watch time (mocked as total duration of watched videos)
    const totalMinutes = watchHistory.reduce((acc, h) => {
        const video = videos.find(v => v.id === h.videoId);
        return acc + (video?.duration || 0);
    }, 0);

    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    const watchTimeString = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;

    const stats = [
        { label: 'Videos in My List', value: watchlist.length },
        { label: 'Watched Titles', value: watchHistory.length },
        { label: 'Genres Explored', value: new Set(watchHistory.map(h => videos.find(v => v.id === h.videoId)?.category).filter(Boolean)).size },
        { label: 'Watch Time', value: watchTimeString },
    ];

    if (!user) return null;

    return (
        <div className="bg-gray-900 min-h-screen text-white p-6 pt-12">
            <div className="max-w-4xl mx-auto">
                {/* User Header */}
                <div className="flex items-center gap-6 mb-12">
                    <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center text-4xl font-bold shadow-2xl">
                        {user.username[0].toUpperCase()}
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold">{user.username}</h1>
                        <p className="text-gray-400">{user.email}</p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                            <p className="text-gray-400 text-xs mb-1 uppercase tracking-wider">{stat.label}</p>
                            <p className="text-2xl font-bold text-red-500">{stat.value}</p>
                        </div>
                    ))}
                </div>

                {/* Recently Watched Section */}
                <div className="mb-16">
                    <h2 className="text-xl font-bold mb-6 text-gray-300">Recently Watched</h2>
                    {watchedVideos.length === 0 ? (
                        <p className="text-gray-500 italic">No watch history yet.</p>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {watchedVideos.map(v => (
                                <Link to={`/video/${v!.id}`} key={v!.id} className="group">
                                    <div className="aspect-video relative overflow-hidden rounded-lg mb-2">
                                        <img src={v!.thumbnailUrl} alt="" className="w-full h-full object-cover group-hover:scale-110 transition duration-300" />
                                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                                            <span className="text-xs font-bold bg-white text-black px-2 py-1 rounded">Resume</span>
                                        </div>
                                    </div>
                                    <p className="text-sm font-bold truncate group-hover:text-red-500">{v!.title}</p>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}