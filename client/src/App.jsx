import { useState } from "react";
import FacialExpression from "./components/FacialExpression";
import MoodSongs from "./components/MoodSongs";
import { RiLoader4Line } from "@remixicon/react";

const App = () => {
  const [songs, setSongs] = useState(null);

  const handleReset = () => {
    setSongs(null);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-gradient-to-br from-gray-900 via-slate-900 to-zinc-900 text-white p-4">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-green-300 via-blue-400 to-purple-500 text-transparent bg-clip-text">
          MoodMingle AI
        </h1>
        <p className="text-slate-400 mt-2">
          Let's find the perfect soundtrack for your mood.
        </p>
      </header>

      <main className="w-full max-w-4xl bg-black/20 backdrop-blur-sm border border-slate-700/50 rounded-2xl shadow-2xl p-6 md:p-8">
          
          <FacialExpression 
            setSongs={setSongs} 
          />
          <MoodSongs 
            songs={songs} 
            onReset={handleReset} 
          />
      </main>

      <footer className="mt-8 text-sm text-slate-500">
        <p>Powered by FaceAPI.js & React</p>
      </footer>
    </div>
  );
};

export default App;