import { useParams, Link } from 'react-router-dom';
import { useVideo } from '../contexts/VideoContext';
import { useEffect } from 'react';

export default function VideoDetails() {
    const { id } = useParams<{ id: string }>();
    const { getVideoById, videos, isInWatchlist, addToWatchList, removeFromWatchlist, addToHistory } = useVideo();

    const video = getVideoById(id || '');

    if (!video) {
        return <div className="p-20 text-center text-white">Video not found.</div>;
    }

    const inWatchlist = isInWatchlist(video.id);
    const similarVideos = videos.filter(v => v.category === video.category && v.id !== video.id);

    useEffect(() => {
        if (video) {
            // Automatically add to history when the page is viewed
            addToHistory(video.id, 0, true);
        }
    }, [video, addToHistory]);

    return (
        <div className="bg-gray-900 min-h-screen text-white pb-20 pt-20 md:pt-16">
            {/* Hero Section / Player */}
            <div className="w-full aspect-video max-h-[70vh] bg-black">
                <iframe
                    width="100%"
                    height="100%"
                    src={video.trailerUrl}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>

            <div className="max-w-6xl mx-auto px-6 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Info */}
                <div className="lg:col-span-2">
                    <div className="flex justify-between items-start mb-4">
                        <h1 className="text-4xl font-bold">{video.title}</h1>
                        <button
                            onClick={() => inWatchlist ? removeFromWatchlist(video.id) : addToWatchList(video.id)}
                            className={`px-6 py-2 rounded font-bold transition ${inWatchlist ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-600 hover:bg-red-700'
                                }`}
                        >
                            {inWatchlist ? '✓ In My List' : '+ Add to My List'}
                        </button>
                    </div>

                    <div className="flex items-center gap-4 text-gray-400 mb-6 font-medium">
                        <span className="text-green-500">{video.rating * 20}% Match</span>
                        <span>{video.releaseYear}</span>
                        <span className="border border-gray-600 px-2 rounded text-xs">{video.type}</span>
                        <span>{video.duration} min</span>
                    </div>

                    <p className="text-lg leading-relaxed mb-8">{video.description}</p>

                    <div className="space-y-2 text-sm">
                        <p><span className="text-gray-500">Cast:</span> {video.cast.join(', ')}</p>
                        <p><span className="text-gray-500">Director:</span> {video.director}</p>
                        <p><span className="text-gray-500">Category:</span> {video.category}</p>
                    </div>
                </div>

                {/* Similar Content */}
                <div>
                    <h2 className="text-xl font-bold mb-6">Similar Content</h2>
                    <div className="space-y-4">
                        {similarVideos.map(v => (
                            <Link to={`/video/${v.id}`} key={v.id} className="flex gap-4 group">
                                <img src={v.thumbnailUrl} alt={v.title} className="w-32 aspect-video object-cover rounded shadow-md group-hover:scale-105 transition" />
                                <div>
                                    <h4 className="font-bold group-hover:text-red-500 transition">{v.title}</h4>
                                    <p className="text-sm text-gray-400">{v.releaseYear}</p>
                                </div>
                            </Link>
                        ))}
                        {similarVideos.length === 0 && <p className="text-gray-500 italic">No similar titles found.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}