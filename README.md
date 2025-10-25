# Onchain Social Pay

Frictionless, social payments and interaction rewards on Base for Farcaster.

## Features

- **P2P Payments**: Send tokens instantly to any Farcaster FID or Basename
- **Group Payments**: Create payment pools and split expenses with friends
- **Rewards System**: Earn tokens for engaging with content and actions
- **Gas Sponsorship**: All transactions sponsored via Coinbase Paymaster
- **Social Integration**: Built for Farcaster with MiniKit

## Tech Stack

- Next.js 15 with App Router
- React 19
- OnchainKit for Base integration
- MiniKit for Farcaster features
- Tailwind CSS with Coinbase theme
- TypeScript

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` from `.env.local.example`:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
app/
├── components/          # React components
│   ├── Providers.tsx   # OnchainKit & React Query providers
│   ├── ThemeProvider.tsx
│   ├── ConnectWallet.tsx
│   ├── P2PSendCard.tsx
│   ├── GroupPaymentCard.tsx
│   └── RewardsCard.tsx
├── layout.tsx          # Root layout
├── page.tsx            # Home page
└── globals.css         # Global styles with Coinbase theme

public/
└── .well-known/
    └── farcaster.json  # Mini App manifest
```

## Deployment

Deploy to Vercel:

```bash
npm run build
```

Make sure to set environment variables in your deployment platform.

## License

MIT
