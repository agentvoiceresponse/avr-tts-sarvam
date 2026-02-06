# Agent Voice Response with Sarvam TTS Integration

[![Discord](https://img.shields.io/discord/1347239846632226998?label=Discord&logo=discord)](https://discord.gg/DFTU69Hg74)
[![GitHub Repo stars](https://img.shields.io/github/stars/agentvoiceresponse/avr-tts-sarvam?style=social)](https://github.com/agentvoiceresponse/avr-tts-sarvam)
[![Docker Pulls](https://img.shields.io/docker/pulls/agentvoiceresponse/avr-tts-sarvam?label=Docker%20Pulls&logo=docker)](https://hub.docker.com/r/agentvoiceresponse/avr-tts-sarvam)
[![Ko-fi](https://img.shields.io/badge/Support%20us%20on-Ko--fi-ff5e5b.svg)](https://ko-fi.com/agentvoiceresponse)

This repository demonstrates the integration between **Agent Voice Response (AVR)** and **Sarvam Text-to-Speech (TTS)** API, allowing for real-time speech synthesis in an audio format suitable for telephony applications. The project is built with Node.js and leverages Sarvam for high-quality voice generation.

Sarvam is especially performant for **Indic (Indian) languages** (e.g. Hindi), making it a strong choice for Indian-language voice and chat experiences.

## Features

- **Real-time Text-to-Speech (TTS)**: Convert text to natural-sounding speech using Sarvam API.
- **Streaming Audio**: The audio response is streamed back to the client in real-time using Node.js' stream capabilities, allowing for low-latency voice responses.

## Prerequisites

Before you begin, ensure you have the following:

1. **Node.js** and **npm** installed.
2. An **Sarvam API key** and a **voice ID**.

## Installation

1. Clone the repository:
    ```bash
    git clone https://github.com/agentvoiceresponse/avr-tts-sarvam.git
    cd agent-voice-response-sarvam
    ```

2. Install dependencies:
    ```bash
    npm install
    ```

3. Create a `.env` file in the root directory and add your Sarvam API key and voice ID:
    ```plaintext
    PORT=6052

    SARVAM_API_KEY=your_sarvam_api_key

    SARVAM_TTS_LANGUAGE=en-IN
    SARVAM_TTS_SPEAKER=aditya
    SARVAM_TTS_MODEL=bulbul:v3
    SARVAM_TTS_TEMPERATURE=0.6
    ```

## Usage

To start the application:

```bash
npm start
```

The application will listen on the port specified in the `.env` file (default is `6052`).

### API Endpoint

#### `POST /text-to-speech-stream`

This endpoint accepts a JSON payload containing the text to be converted into speech. The audio is streamed back in WAV format.

- **Request Body**:
    ```json
    {
      "text": "Hello, how can I assist you today?"
    }
    ```

- **Response**:
    The server streams the audio as `audio/wav` with the following characteristics:
    - Mono channel
    - 8kHz sample rate
    - 16-bit linear PCM

### Example Request

```bash
curl -X POST http://localhost:6003/text-to-speech-stream \
     -H "Content-Type: application/json" \
     -d '{"text":"Hello, this is a real-time voice response!"}' \
     --output response.wav
```

## How It Works

1. The application receives a text string through an HTTP POST request.
2. It sends this text to Sarvam' API to synthesize the voice.
3. The audio response is streamed back to the client.

### Code Breakdown

- **Sarvam API Call**: The text is sent to the Sarvam API to generate speech using the provided `SARVAM_TTS_SPEAKER`. 
- **Real-time Streaming**: The audio is streamed back to the client in real-time.

## Error Handling

The application includes basic error handling:
- Missing `text` in the request body results in a `400 Bad Request` response.
- Issues with the Sarvam API result in a `500 Internal Server Error` response.

## Support & Community

*   **GitHub:** [https://github.com/agentvoiceresponse](https://github.com/agentvoiceresponse) - Report issues, contribute code.
*   **Discord:** [https://discord.gg/DFTU69Hg74](https://discord.gg/DFTU69Hg74) - Join the community discussion.
*   **Docker Hub:** [https://hub.docker.com/u/agentvoiceresponse](https://hub.docker.com/u/agentvoiceresponse) - Find Docker images.
*   **NPM:** [https://www.npmjs.com/~agentvoiceresponse](https://www.npmjs.com/~agentvoiceresponse) - Browse our packages.
*   **Wiki:** [https://wiki.agentvoiceresponse.com/en/home](https://wiki.agentvoiceresponse.com/en/home) - Project documentation and guides.

## Support AVR

AVR is free and open-source.
Any support is entirely voluntary and intended as a personal gesture of appreciation.
Donations do not provide access to features, services, or special benefits, and the project remains fully available regardless of donations.

<a href="https://ko-fi.com/agentvoiceresponse" target="_blank"><img src="https://ko-fi.com/img/githubbutton_sm.svg" alt="Support us on Ko-fi"></a>

## License

MIT License - see the [LICENSE](LICENSE.md) file for details.