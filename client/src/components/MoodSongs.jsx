import { useState } from "react";
// You may need to install remixicon for React
// npm install @remixicon/react
import { RiPlayCircleFill, RiPauseCircleFill } from "@remixicon/react";
import axios from "axios";

const MoodSongs = ({ songs }) => {
  
  const [playingIndex, setPlayingIndex] = useState(null);

  const handlePlayPause = (index) => {
    setPlayingIndex(playingIndex === index ? null : index);
  };

  return (
    <div className="bg-gray-900  p-4 md:p-6 mt-5">
      <div className="w-full mx-auto">
        {/* Responsive header size */}
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 tracking-tight">
          Recommended Songs
        </h2>
        {songs ? <div className="space-y-1"> 
          {songs?.map((song, index) => (
            <div
              key={index}
              className="group flex items-center gap-3 sm:gap-4 bg-gray-800/50 hover:bg-gray-700/60 p-3 sm:p-4 rounded-lg transition-colors duration-300"
            >
              {/* Album Art: Smaller on mobile, larger on desktop */}
              <img
                src={song.artwork}
                alt={`Artwork for ${song.title}`}
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-md object-cover shadow-lg flex-shrink-0"
              />
              {/* Song Info */}
              <div className="flex-grow min-w-0"> {/* min-w-0 helps flexbox calculate space correctly */}
                {/* Title: Removed truncate to allow wrapping, responsive text size */}
                <h5 className="text-base sm:text-lg font-semibold text-white">
                  {song.title}
                </h5>
                {/* Artist: Removed truncate, responsive text size */}
                <p className="text-sm text-gray-400">
                  {song.artist}
                </p>
              </div>
              {/* Play/Pause Button */}
              <div className="ml-auto pl-2"> 
                {
                  playingIndex === index && 
                  <audio src={song.audio} autoPlay={playingIndex === index} />
                }
                <button
                  onClick={() => handlePlayPause(index)}
                  className="text-white hover:text-green-400 focus:outline-none text-4xl sm:text-5xl transition-transform duration-200 group-hover:scale-110"
                  aria-label={playingIndex === index ? "Pause" : "Play"}
                >
                  {playingIndex === index ? (
                    <RiPauseCircleFill className="w-7 h-7 md:w-10 md:h-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  ) : (
                    <RiPlayCircleFill className="w-7 h-7 md:w-10 md:h-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div> : "No Face Detected Yet!"}
      </div>
    </div>
  );
};

export default MoodSongs;