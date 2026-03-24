# findthekryptonite

**Uncover your competitors' vulnerabilities with AI-powered intelligence.**

[findthekryptonite.com](https://findthekryptonite.com)

## Overview

**findthekryptonite** is a state-of-the-art competitive intelligence platform that leverages advanced AI models (Gemini, ChatGPT, and Claude) to provide deep insights into any business. By simply entering a competitor's URL, users receive a comprehensive intelligence brief covering:

- **Positioning & Messaging**: Extract core strategies and value propositions.
- **Target Audience**: Identify primary segments and buyer personas.
- **Key Features**: Analyze product depth and differentiation.
- **Pricing Signals**: Decode pricing models and strategic positioning.
- **Weaknesses & Gaps**: Discover strategic vulnerabilities.
- **How to Beat Them**: Get a tactical playbook to dominate the market.

## Features

- **Multi-Model Intelligence**: Choose between Gemini, OpenAI, or Claude for your analysis, or let the "Auto" mode select the best available model.
- **Resilient AI Pipeline**: Built-in fallback mechanisms ensure analysis succeeds even if specific AI providers hit rate limits.
- **Dynamic Examples**: Stay updated with AI-suggested trending companies to analyze.
- **Premium Design**: A high-performance, responsive interface with real-time analysis progress.

## Getting Started

### Prerequisites

- Node.js (v18+)
- API keys for Gemini, OpenAI, and/or Anthropic (Claude)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/findthekryptonite.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   Create a `.env` file in the root directory and add your API keys:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_key
   VITE_OPENAI_API_KEY=your_openai_key
   VITE_ANTHROPIC_API_KEY=your_anthropic_key
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Development

- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Preview**: `npm run preview`

## License

MIT
