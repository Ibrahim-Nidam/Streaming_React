import { useVideo } from '../contexts/VideoContext';
import { Link } from 'react-router-dom';

export default function Watchlist() {
    const { videos, watchlist, removeFromWatchlist } = useVideo();

    // Mapping watchlist IDs back to full video objects
    const watchlistVideos = watchlist
        .map(item => videos.find(v => v.id === item.videoId))
        .filter(v => v !== undefined);

    return (
        <div className="bg-gray-900 min-h-screen text-white p-6 pt-12">
            <h1 className="text-3xl font-bold mb-8">My List</h1>

            {watchlistVideos.length === 0 ? (
                <div className="text-center py-20 bg-gray-800 rounded-lg border-2 border-dashed border-gray-700">
                    <p className="text-xl text-gray-400 mb-4">You haven't added anything to your list yet.</p>
                    <Link to="/" className="text-red-600 hover:underline">Browse some movies</Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {watchlistVideos.map(video => (
                        <div key={video!.id} className="group relative bg-gray-800 rounded-lg overflow-hidden shadow-lg">
                            <Link to={`/video/${video!.id}`}>
                                <div className="aspect-video">
                                    <img
                                        src={video!.thumbnailUrl}
                                        alt={video!.title}
                                        className="w-full h-full object-cover group-hover:opacity-75 transition-opacity"
                                    />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold truncate">{video!.title}</h3>
                                    <p className="text-sm text-gray-500">{video!.releaseYear}</p>
                                </div>
                            </Link>

                            {/* Remove Button */}
                            <button
                                onClick={() => removeFromWatchlist(video!.id)}
                                className="absolute top-2 right-2 bg-black bg-opacity-70 text-white rounded-full p-2 hover:bg-red-600 transition"
                                title="Remove from list"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}