import express from 'express';
import multer from 'multer';
import uploadFile from "../services/storage.service.js";
import songModel from "../models/song.model.js";

const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() }); // ye memoryStorage() RAM me store karega utne wqt ke liye

router.post('/songs', upload.single('audio'), async (req, res) => { // yha audio iss liye hai kyuki form data me 'audio' name se hi song ko bhej rha hu!!
  const { title, artist, artwork, mood } = req.body;
  const filedata = await uploadFile(req.file);
  
  const song = await songModel.create({
    title,
    artist,
    artwork,
    mood,
    audio: filedata.url,
  });

  console.log(song);

  res.status(201).json({
    message: "Song Created Successfully",
    success: true,
    song: song, 
  });
});

router.get('/songs', async (req, res) => {
  const { mood } = req.query;
  try {
    const songs = await songModel.find({ mood });
    res.status(200).json({
      message: "Songs Fetched Successfully!✅",
      songs,
    })
  } catch (error) {
    
  }
});

export default router;