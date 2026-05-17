# SocialPost — n8n AI Content Generator

A React app that connects to your n8n webhook to generate LinkedIn and Instagram posts from a topic and tone.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

Open `.env` and set:

```
REACT_APP_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/your-webhook-id
REACT_APP_N8N_EMAIL=your-email@example.com
REACT_APP_N8N_PASSWORD=your-password
```

> ⚠️ Never commit your `.env` file. It's already in `.gitignore`.

### 3. Start the app

```bash
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000).

---

## n8n Webhook — Expected Format

### Request (sent by the app)

```json
{
  "topic": "How AI is transforming customer support in 2025",
  "tone": "professional"
}
```

### Response (expected from your workflow)

Your n8n workflow should return a JSON response with the generated posts:

```json
{
  "linkedin": "Your LinkedIn post content here...",
  "instagram": "Your Instagram post content here..."
}
```

The app also recognises these alternative field names:
- `linkedinPost` / `instagramPost`
- `linkedin_post` / `instagram_post`

---

## Available Tones

| Tone | Description |
|------|-------------|
| Professional | Authoritative, polished, and business-ready |
| Casual | Friendly, relaxed, and conversational |
| Inspirational | Uplifting, motivating, and empowering |
| Humorous | Witty, lighthearted, and entertaining |
| Educational | Informative, clear, and value-driven |
| Storytelling | Narrative-driven, vivid, and engaging |

---

## Build for Production

```bash
npm run build
```

Outputs to the `build/` folder, ready to deploy on Netlify, Vercel, or any static host.
