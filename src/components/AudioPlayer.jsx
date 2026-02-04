import { useState } from 'react';

export default function AudioPlayer({
  currentStory,
  isPlaying,
  currentTime,
  duration,
  volume,
  onTogglePlay,
  onSeek,
  onVolumeChange,
  formatTime
}) {
  const [showVolume, setShowVolume] = useState(false);

  if (!currentStory) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center gap-4">
          {/* Story info */}
          <div className="flex items-center gap-3 min-w-0 flex-shrink-0">
            <div className="w-12 h-12 bg-sage rounded-lg flex-shrink-0 overflow-hidden">
              <img
                src={currentStory.cover}
                alt={currentStory.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div className="min-w-0">
              <p className="font-medium text-gray-900 truncate text-sm">
                {currentStory.title}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {currentStory.author}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex-1 flex flex-col gap-1 max-w-2xl">
            <div className="flex items-center justify-center gap-4">
              {/* Skip back 10s */}
              <button
                onClick={() => onSeek(Math.max(0, currentTime - 10))}
                className="p-1 text-gray-500 hover:text-gray-700 transition-colors"
                aria-label="Skip back 10 seconds"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z" />
                </svg>
              </button>

              {/* Play/Pause */}
              <button
                onClick={onTogglePlay}
                className="w-10 h-10 flex items-center justify-center bg-terracotta text-white rounded-full hover:bg-terracotta-dark transition-colors"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              {/* Skip forward 10s */}
              <button
                onClick={() => onSeek(Math.min(duration, currentTime + 10))}
                className="p-1 text-gray-500 hover:text-gray-700 transition-colors"
                aria-label="Skip forward 10 seconds"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z" />
                </svg>
              </button>
            </div>

            {/* Progress bar */}
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="w-10 text-right">{formatTime(currentTime)}</span>
              <div className="flex-1 relative">
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-terracotta transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <input
                  type="range"
                  min="0"
                  max={duration || 0}
                  value={currentTime}
                  onChange={(e) => onSeek(parseFloat(e.target.value))}
                  className="absolute inset-0 w-full opacity-0 cursor-pointer"
                  aria-label="Seek"
                />
              </div>
              <span className="w-10">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Volume */}
          <div className="relative flex-shrink-0">
            <button
              onClick={() => setShowVolume(!showVolume)}
              className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="Volume"
            >
              {volume === 0 ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              )}
            </button>

            {showVolume && (
              <div className="absolute bottom-full right-0 mb-2 p-3 bg-white rounded-lg shadow-lg border border-gray-200">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  className="w-24 accent-terracotta"
                  aria-label="Volume"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
