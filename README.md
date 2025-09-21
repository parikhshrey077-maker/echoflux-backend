# EchoFlux AI Backend

AI-powered stock trading backend with real-time features.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your API keys
   ```

3. Run the server:
   ```bash
   npm run dev
   ```

## Features

- Real-time stock data
- AI-powered analysis using Google Gemini
- WebSocket support for live updates
- Portfolio management
- Automated trading capabilities
- Technical analysis indicators

## API Endpoints

- `GET /api/stocks/:ticker` - Get stock data
- `GET /api/stocks/:ticker/analysis` - Get AI analysis
- `POST /api/portfolio/:portfolioId` - Create/update portfolio
- `GET /api/portfolio/:portfolioId/analysis` - Analyze portfolio
- `GET /api/trading/positions` - Get trading positions
- `POST /api/trading/execute` - Execute trades

## Environment Variables

See `.env.example` for all required environment variables.

## License

MIT
