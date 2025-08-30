import React, { useRef, useEffect } from 'react';
import * as faceapi from 'face-api.js';
import { RiFocus3Line } from '@remixicon/react';
import axios from 'axios';
import { useState } from 'react';

const FacialExpression = ({ setSongs }) => {
  const videoRef = useRef();
  const [mood, setMood] = useState(null);

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = '/models';
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    };

    const startVideo = () => {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          if(videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => console.error(err));
    };

    loadModels().then(startVideo);
  }, []);

  const detectMood = async () => {
    if (!videoRef.current) return;
    
    console.log('Detecting mood...');
    const detections = await faceapi
      .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();
      
    if (detections.length === 0 || !detections[0]?.expressions) {
      console.log('No face detected or no expressions found');
      return;
    }
    
    // Original logic to find the most probable expression
    let mostProbableExpression = 0;
    let _expression = '';
    for (const expression of Object.keys(detections[0].expressions)) {
      if (detections[0].expressions[expression] > mostProbableExpression) {
        mostProbableExpression = detections[0].expressions[expression];
        _expression = expression;
      }
    }
    axios.get(`${import.meta.env.VITE_API_BASE_URL}?mood=${_expression}`)
    .then(res => {
      console.log(res);
      setMood(_expression);
      setSongs(res.data.songs);
    })
    .catch(err => {
      console.error(err.message);
    })
  };

  return (
    <div className='flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 w-full'>
      {/* Styled Video Player */}
      <div className="relative w-full max-w-md mx-auto aspect-video rounded-lg overflow-hidden shadow-lg border-2 border-slate-700">
        <video
          ref={videoRef}
          autoPlay
          muted
          className='w-full h-full object-cover'
        />
      </div>

      {/* Styled Button */}
      <div className='flex flex-col items-center justify-center w-full max-w-md'>
        <button 
        onClick={detectMood} 
        className='flex items-center justify-center gap-3 px-6 py-3 w-full md:w-auto bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-bold text-lg transition-all duration-300 transform active:scale-95'
        >
          <RiFocus3Line className="w-6 h-6" />
          Detect Mood
        </button>

        <p className='mt-4 text-center text-slate-400'>
          Click the button to analyze your facial expressions and detect your mood.
          Make sure your camera is enabled and you are in a well-lit area for best results.
        </p>
        <h2 className='px-4 py-2 rounded-md font-bold bg-green-500 mt-4 font-mono text-md tracking-wide shadow-md'>{mood ? mood.toUpperCase() : "No Face Detected"}</h2>
      </div>
      
    </div>
  );
};

export default FacialExpression;