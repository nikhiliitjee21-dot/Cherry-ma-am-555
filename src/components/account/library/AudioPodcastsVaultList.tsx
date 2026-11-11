import React from "react";
import { Headphones, Download, Play, Calendar, Clock } from "lucide-react";
import { SavedPodcastItem } from "./libraryTypes";

interface AudioPodcastsVaultListProps {
  podcasts: SavedPodcastItem[];
  filteredPodcasts: SavedPodcastItem[];
  searchQuery: string;
  onPlayPodcast?: (podcast: SavedPodcastItem) => void;
  onDownloadMP3?: (podcast: SavedPodcastItem) => void;
  onDeletePodcast?: (id: string) => void;
}

export const AudioPodcastsVaultList: React.FC<AudioPodcastsVaultListProps> = ({
  podcasts,
  filteredPodcasts,
  searchQuery,
  onPlayPodcast,
  onDownloadMP3,
  onDeletePodcast,
}) => {
  if (!podcasts || podcasts.length === 0) {
    return (
      <div className="border border-dashed border-slate-200 rounded-3xl p-10 bg-slate-50/60 text-center select-none space-y-3.5">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200/60 flex items-center justify-center mx-auto shadow-2xs">
          <Headphones className="w-7 h-7" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-base font-bold text-slate-800">No Saved Audio Podcasts Yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
            AI audio podcasts generated during classroom lectures or study desk sessions will automatically appear here for offline playback and MP3 download.
          </p>
        </div>
      </div>
    );
  }

  if (filteredPodcasts.length === 0) {
    return (
      <div className="border border-dashed border-slate-200 rounded-3xl p-10 bg-slate-50/60 text-center select-none space-y-2">
        <p className="text-sm font-bold text-slate-700">No matching podcasts found</p>
        <p className="text-xs text-slate-400">
          No audio podcast matched "{searchQuery}". Try clearing search.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-12 animate-fade-in">
      {filteredPodcasts.map((podcast) => (
        <div
          key={podcast.id}
          className="bg-white border border-slate-200/90 rounded-2xl p-4 flex flex-col justify-between gap-3 hover:border-indigo-300 hover:shadow-xs transition-all group"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1 font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                {podcast.subject || "Lecture Audio"}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-slate-400" />
                {typeof podcast.createdAt === "number"
                  ? new Date(podcast.createdAt).toLocaleDateString()
                  : String(podcast.createdAt)}
              </span>
            </div>

            <h4 className="text-sm font-bold text-slate-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
              {podcast.title || podcast.topicTitle || "Classroom Audio Lesson"}
            </h4>

            {podcast.formattedDuration && (
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{podcast.formattedDuration}</span>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onPlayPodcast?.(podcast)}
              className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all min-h-[44px] cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Listen</span>
            </button>

            <button
              type="button"
              onClick={() => onDownloadMP3?.(podcast)}
              title="Download MP3 Audio"
              className="p-2.5 rounded-xl border border-slate-200 hover:border-indigo-300 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
