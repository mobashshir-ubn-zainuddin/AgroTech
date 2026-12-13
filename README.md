# AgroTech - An AI based farmer assistive platform with multilingual support along with chabots & voice support

**URL**: https://smartagrotechai.lovable.app

## Technologies used:
- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Python prototypes from SynerPheonix

From the repository root, install the Python dependencies with
`python -m pip install -r requirements.txt`. Set `GOOGLE_API_KEY` in your
environment or local `.env` to run the Gemini examples.

- `python disease_classifier.py` classifies a bundled plant image using a Hugging Face model.
- `python chatbot.py` analyzes the bundled plant and pest images using Gemini.
- `python fertilizer_guidance.py` prompts for crop and soil data and builds a local Chroma index from the bundled CSV.
- `Audior.ipynb` contains voice and translation experiments that use a local microphone and audio playback.

These prototypes run independently of the React app.
