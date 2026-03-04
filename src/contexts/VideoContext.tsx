import { createContext, useContext, useEffect, useCallback, type ReactNode } from "react";
import type { Category, Video, WatchHistory, Watchlist } from "../types";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { CATEGORIES as mockCategories, VIDEOS as mockVideos } from "../utils/data";

interface VideoContextType {
    videos: Video[];
    categories: Category[];
    watchlist: Watchlist[];
    watchHistory: WatchHistory[];

    addToWatchList: (videoId: string) => void;
    removeFromWatchlist: (videoId: string) => void;
    isInWatchlist: (videoId: string) => boolean;

    addToHistory: (videoId: string, progressTime: number, completed: boolean) => void;
    getLastProgress: (videoId: string) => number | null;
    isCompleted: (videoId: string) => boolean;

    getVideoById: (id: string) => Video | undefined;
}

const VideoContext = createContext<VideoContextType | undefined>(undefined);

export function VideoProvider({ children }: { children: ReactNode }) {
    const [videos, setVideos] = useLocalStorage<Video[]>('videos', []);
    const [categories, setCategories] = useLocalStorage<Category[]>('categories', []);
    const [watchlist, setWatchlist] = useLocalStorage<Watchlist[]>('watchList', []);
    const [watchHistory, setWatchHistory] = useLocalStorage<WatchHistory[]>('watchHistory', []);

    useEffect(() => {
        if (videos.length < mockVideos.length) { setVideos(mockVideos); }
    }, [videos.length, setVideos]);

    useEffect(() => {
        if (categories.length < mockCategories.length) { setCategories(mockCategories); }
    }, [categories.length, setCategories]);

    const addToWatchList = useCallback((videoId: string) => {
        setWatchlist((prev) => {
            if (prev.some((item) => item.videoId === videoId)) return prev;

            const newEntry: Watchlist = {
                id: crypto.randomUUID(),
                userId: 'current-user',
                videoId,
                addedAt: new Date(),
            };

            return [...prev, newEntry];
        });
    }, [setWatchlist]);

    const removeFromWatchlist = useCallback((videoId: string) => {
        setWatchlist((prev) => prev.filter((item) => item.videoId !== videoId));
    }, [setWatchlist]);

    const isInWatchlist = useCallback((videoId: string) => watchlist.some((item) => item.videoId === videoId), [watchlist]);

    const addToHistory = useCallback((videoId: string, progressTime: number = 0, completed: boolean = false) => {
        const now = new Date();

        setWatchHistory((prev) => {
            const existing = prev.find((h) => h.videoId === videoId);

            if (existing) {
                return prev.map((h) =>
                    h.videoId === videoId ? { ...h, watchedAt: now, progressTime, completed } : h
                );
            } else {
                const newEntry: WatchHistory = {
                    id: crypto.randomUUID(),
                    userId: 'current-user',
                    videoId,
                    watchedAt: now,
                    progressTime,
                    completed,
                };
                return [...prev, newEntry];
            }
        });
    }, [setWatchHistory]);

    const getLastProgress = useCallback((videoId: string): number | null => {
        const entry = watchHistory.find((h) => h.videoId === videoId);
        return entry ? entry.progressTime : null;
    }, [watchHistory]);

    const isCompleted = useCallback((videoId: string): boolean => {
        const entry = watchHistory.find((h) => h.videoId === videoId);
        return entry?.completed ?? false;
    }, [watchHistory]);

    const getVideoById = useCallback((id: string) => videos.find((v) => v.id === id), [videos]);

    const value: VideoContextType = {
        videos, categories, watchlist, watchHistory,

        addToWatchList, removeFromWatchlist, isInWatchlist,

        addToHistory, getLastProgress, isCompleted,

        getVideoById,
    };
    return (
        <VideoContext.Provider value={value}>
            {children}
        </VideoContext.Provider>
    );
}

export const useVideo = () => {
    const context = useContext(VideoContext);
    if (!context) {
        throw new Error('useVideo must be used within videoProvider');
    }

    return context;
}