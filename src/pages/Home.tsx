import { useState } from "react";
import { useVideo } from "../contexts/VideoContext";
import { Link } from "react-router-dom";

export default function Home() {
    const { videos, categories, isCompleted } = useVideo();
    const [selectedType, setSelectedType] = useState<string>('ALL');
    const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
    const [sortBy, setBy] = useState<'YEAR' | 'RATING'>('YEAR');

    const filteredVideos = videos
        .filter(video => {
            const matchesType = selectedType === 'ALL' || video.type === selectedType;
            const matchesCategory = selectedCategory === 'ALL' || video.category === selectedCategory;
            return matchesType && matchesCategory;
        })
        .sort((a, b) => sortBy === 'YEAR' ? b.releaseYear - a.releaseYear : b.rating - a.rating);

    return (
        <div className="bg-gray-900 min-h-screen text-white p-6">
            <h1 className="text-3xl font-bold mb-8">Discover</h1>
            {/* Filters */}
            <div className="flex flex-wrap gap-4 mb-8">
                <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="bg-gray-800 border border-gray-700 rounded px-4 py-2 focus:ring-2 focus:ring-red-600 outline-none"
                >
                    <option value="ALL">All Types</option>
                    <option value="FILM">Films</option>
                    <option value="SERIE">Series</option>
                    <option value="DOCUMENTARY">Documentaries</option>
                </select>
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="bg-gray-800 border border-gray-700 rounded px-4 py-2 focus:ring-2 focus:ring-red-600 outline-none"
                >
                    <option value="ALL">All Categories</option>
                    {categories.map(cat => (
                        <option key={cat.id} value={cat.name}>{cat.name}</option>
                    ))}
                </select>
                <select
                    value={sortBy}
                    onChange={(e) => setBy(e.target.value as any)}
                    className="bg-gray-800 border border-gray-700 rounded px-4 py-2 focus:ring-2 focus:ring-red-600 outline-none"
                >
                    <option value="YEAR">Newest First</option>
                    <option value="RATING">Highest Rated</option>
                </select>
            </div>
            {/* Video Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredVideos.map(video => (
                    <Link
                        to={`/video/${video.id}`}
                        key={video.id}
                        className="group bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-200 shadow-lg"
                    >
                        <div className="relative aspect-video">
                            <img
                                src={video.thumbnailUrl}
                                alt={video.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity flex items-center justify-center">
                                <span className="opacity-0 group-hover:opacity-100 bg-red-600 p-2 rounded-full">▶</span>
                            </div>
                        </div>
                        {isCompleted(video.id) && (
                            <span className=" text-[10px] px-1.5 py-0.5 rounded ml-2 uppercase">Watched</span>
                        )}
                        <div className="p-4">
                            <h3 className="font-bold text-lg group-hover:text-red-500 transition-colors">{video.title}</h3>
                            <div className="flex justify-between items-center mt-2 text-sm text-gray-400">
                                <span>{video.releaseYear}</span>
                                <span className="border border-gray-600 px-2 py-0.5 rounded text-xs uppercase">{video.type}</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
            {filteredVideos.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                    No videos found matching these filters.
                </div>
            )}
        </div>
    );
}
