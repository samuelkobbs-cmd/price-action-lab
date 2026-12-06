# PRICE ACTION LAB

A Next.js starter for a forex price-action learning platform with historical candle replay.

## Requirements
- Node.js 20.9+
- A Twelve Data API key: https://twelvedata.com/

## Run locally
1. Extract this folder.
2. Open a terminal in the project folder.
3. Install dependencies: `npm install`
4. Copy `.env.example` to `.env.local`.
5. Put your Twelve Data key in `.env.local` as `TWELVE_DATA_API_KEY=...`.
6. Start the app: `npm run dev`
7. Open http://localhost:3000

The API key is only read by the server route. Do not put it in a `NEXT_PUBLIC_` variable or commit `.env.local` to GitHub.

## Deploy to GitHub and Vercel
1. Create a new empty GitHub repository named `price-action-lab`.
2. In this folder run `git init`, `git add .`, `git commit -m "Initial Price Action Lab build"`, `git branch -M main`, `git remote add origin YOUR_GITHUB_REPOSITORY_URL`, and `git push -u origin main`.
3. Import the repository in Vercel.
4. In Vercel Project Settings → Environment Variables, add `TWELVE_DATA_API_KEY` with your provider key.
5. Deploy. Add the same variable for Preview and Production if you want both environments to load data.

## Historical data notes
The first integration uses Twelve Data's `/time_series` endpoint and requests up to 500 candles. Availability and request limits depend on your Twelve Data plan and symbol/interval. The chart starts with the first 80 candles visible; replay reveals later candles one at a time. Candle timestamps are interpreted as UTC.

## Next development milestones
- Add illustrated lessons and lesson quizzes.
- Add chart drawing tools and saved annotations.
- Add a replay date/session selector and keyboard controls.
- Add Supabase authentication, progress tracking and a trading journal.
- Add a strategy tester with explicit assumptions, spread and risk controls.

## Attribution
This project uses TradingView Lightweight Charts. Follow its current attribution requirements: https://tradingview.github.io/lightweight-charts/docs
