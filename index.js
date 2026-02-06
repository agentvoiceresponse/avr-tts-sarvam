/**
 * index.js
 * Sarvam Text-to-Speech Service
 * This service converts text to speech using Sarvam API and streams the audio in chunks.
 * @author  AgentVoiceResponse
 * @see https://www.agentvoiceresponse.com
 */

const express = require('express');
const { SarvamAIClient } = require("sarvamai");

require('dotenv').config();

// Initialize Express app
const app = express();
app.use(express.json());

/**
 * Converts text to speech using Sarvam API and streams the audio in chunks
 * @param {express.Request} req - Express request object containing text in body
 * @param {express.Response} res - Express response object for streaming audio
 */
const handleTextToSpeech = async (req, res) => {
  const { text } = req.body;

  // Validate input
  if (!text) {
    return res.status(400).json({ message: 'Text is required' });
  }

  // Set response headers for audio streaming
  res.setHeader('Content-Type', 'audio/basic');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {

    const client = new SarvamAIClient({ apiSubscriptionKey: process.env.SARVAM_API_KEY });
    const response = await client.textToSpeech.convert({
      text,
      target_language_code: process.env.SARVAM_TTS_LANGUAGE || "en-IN",
      speaker: process.env.SARVAM_TTS_SPEAKER || "aditya",
      model:  process.env.SARVAM_TTS_MODEL || "bulbul:v3",
      temperature: process.env.SARVAM_TTS_TEMPERATURE || 0.6,
      speech_sample_rate: 8000,
      output_audio_codec: "linear16"
    });

    for await (const chunk of response.audios) {
      res.write(Buffer.from(chunk, 'base64'));
    }
    res.end();

  } catch (error) {
    console.error('TTS processing error:', error);
    res.status(500).json({
      message: 'Error processing text-to-speech request',
      error: error.message
    });
  }
}

// Define routes
app.post('/text-to-speech-stream', handleTextToSpeech);

// Start server
const port = process.env.PORT || DEFAULT_PORT;
app.listen(port, () => {
  console.log(`Sarvam TTS service listening on port ${port}`);
});
