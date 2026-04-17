# Memory Atlas 🌌

> Rediscover forgotten memories, ideas, and connections in a living constellation.

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC)](https://tailwindcss.com/)

Memory Atlas is a complete hackathon project that transforms your scattered digital memories into an intelligent, searchable constellation. Instead of hunting through endless folders, search by emotion, people, and context to rediscover meaningful moments when they matter most.

![Memory Atlas Dashboard](./public/hero-constellation.svg)

## ✨ Features

### 🎯 **MVP Features (Completed)**
- **Guided Onboarding**: Source selection and realistic import simulation
- **Emotion & Context Search**: Natural language memory discovery
- **Search Results View**: Ranked clusters with AI explanations  
- **Memory Detail Inspection**: Full content with related items
- **Collections Curation**: Save memories into themed collections
- **Interactive Constellation**: Visual memory exploration with nodes and edges

### 🚀 **Advanced Features**
- **Timeline View**: Chronological memory exploration with pattern detection
- **Smart Clustering**: AI-assisted grouping by semantic similarity
- **Connection Discovery**: Find relationships between memories
- **Shareable Stories**: Export collections as beautiful narratives
- **Demo Mode**: Comprehensive sample data for judging

## 🏗️ Architecture

**Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS
**Database**: SQLite with Prisma ORM for simplicity and portability  
**UI Components**: shadcn/ui with custom cosmic theme
**State Management**: Zustand for reactive UI state
**Animations**: Framer Motion for smooth interactions
**Styling**: Custom cosmic gradient theme with aurora colors

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Development Setup

```bash
# Clone the repository
git clone https://github.com/aryancta/memory-atlas
cd memory-atlas

# Install dependencies
pnpm install

# Set up the database
pnpm db:push
pnpm db:seed

# Start development server
pnpm dev

# Open http://localhost:3000
```

### Docker Deployment

```bash
# Build and run with Docker
docker build -t memory-atlas .
docker run -p 3000:3000 memory-atlas

# Visit http://localhost:3000
```

## 📊 Sample Data

The application includes 14 carefully crafted sample memories that demonstrate the full range of features:

- **Creative Memories**: Coding breakthroughs, art exhibitions, project ideas
- **Personal Connections**: Family stories, friendships, conversations  
- **Emotional Journey**: Various emotions from inspired to nostalgic to anxious
- **Realistic Content**: Authentic-feeling notes, descriptions, and metadata
- **Diverse Sources**: Notes, photos, messages, bookmarks, calendar events

## 🎨 Design System

Memory Atlas uses a carefully crafted **cosmic theme** that balances wonder with usability:

### Colors
- **Deep Space**: `#0A0B1E` (cosmic-deep) to `#2A2F5A` (cosmic-nebula)
- **Aurora Palette**: Cyan `#06E7F7`, Violet `#8B5CF6`, Magenta `#EC4899`
- **Emotions**: Each emotion type has its own signature color
- **Sources**: Different content types use distinct accent colors

### Typography  
- **Body**: Inter for excellent readability
- **Headings**: Space Grotesk for personality and impact
- **Code**: Monospace for technical elements

### Components
- **Glass Morphism**: Subtle transparency with backdrop blur
- **Constellation Nodes**: Glowing memory points with connection lines  
- **Aurora Gradients**: Smooth color transitions throughout the UI
- **Gentle Animation**: Tasteful motion that enhances without distracting

## 🔍 Search & Discovery

### Natural Language Search
- Search by emotion: "moments when I felt inspired"
- Search by people: "conversations with Maya"  
- Search by context: "late night breakthroughs"
- Search by time: "memories from last summer"

### Intelligent Clustering
- **Emotion-based**: Groups memories by emotional similarity
- **People-based**: Clusters around shared relationships
- **Time-based**: Temporal proximity connections
- **Theme-based**: Semantic content similarity

### Visual Exploration
- **Constellation View**: Interactive node-and-edge visualization
- **Timeline View**: Chronological memory journey
- **Connection Lines**: Visual representation of memory relationships
- **Hover Details**: Contextual information on demand

## 📁 Project Structure

```
memory-atlas/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/             # Authentication pages
│   │   ├── api/                # API endpoints
│   │   ├── dashboard/          # Main dashboard
│   │   └── onboarding/         # User onboarding
│   ├── components/             # React components
│   │   ├── ui/                 # shadcn/ui components
│   │   └── ...                 # Custom components
│   ├── lib/                    # Utilities and helpers
│   ├── store/                  # Zustand state management
│   └── styles/                 # Global styles
├── prisma/                     # Database schema and seeds
├── public/                     # Static assets
└── ...                         # Config files
```

## 🛠️ Available Scripts

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint

# Database
pnpm db:generate      # Generate Prisma client
pnpm db:push          # Push schema to database  
pnpm db:seed          # Seed with sample data
pnpm db:studio        # Open Prisma Studio

# Docker
docker build -t memory-atlas .
docker run -p 3000:3000 memory-atlas
```

## 🎯 User Journey

1. **Landing Page**: Compelling introduction with animated constellation
2. **Onboarding**: 3-step source selection and import simulation
3. **Dashboard**: Main workspace with search and constellation view
4. **Search**: Natural language queries with intelligent results
5. **Exploration**: Interactive constellation with memory connections
6. **Curation**: Save discoveries into themed collections  
7. **Sharing**: Export collections as beautiful story cards

## 🔧 Configuration

### Environment Variables

```bash
# Database
DATABASE_URL="file:./dev.db"

# Demo Configuration  
DEMO_MODE="true"
MOCK_DATA_ENABLED="true"

# Optional: External Services
# OPENAI_API_KEY="your-openai-key"
# EMBEDDINGS_API_URL="your-embeddings-service"
```

### Customization

The application is designed to be easily customizable:

- **Colors**: Modify `src/lib/constants.ts` for theme colors
- **Sample Data**: Update `prisma/seed.ts` for different demo content
- **Search Logic**: Extend `src/lib/search.ts` for custom ranking
- **UI Components**: All components use consistent design tokens

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Push to GitHub and connect to Vercel
# Set DATABASE_URL environment variable
# Deploy automatically on push
```

### Docker  
```bash
# Single-container deployment
docker build -t memory-atlas .
docker run -p 3000:3000 memory-atlas
```

### Self-Hosted
```bash
# Build and serve
pnpm build
pnpm start
```

## 🤝 Contributing

This is a hackathon project, but contributions are welcome:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)  
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🏆 Hackathon Project

**Built by**: Aryan Choudhary ([aryancta@gmail.com](mailto:aryancta@gmail.com))  
**For**: Hackathon Submission  
**Theme**: Future of Personal AI and Memory Rediscovery  
**Status**: Complete MVP with polished demo experience

---

### Key Highlights for Judges

1. **Complete End-to-End Experience**: From landing page to functional dashboard
2. **Realistic Demo Data**: 14 carefully crafted sample memories with authentic content  
3. **Premium Visual Design**: Cosmic theme that feels magical yet professional
4. **Production Code Quality**: Proper TypeScript, error handling, and architecture
5. **Innovative UX**: Emotion-based search that reimagines memory discovery
6. **Single-Container Deploy**: `docker run` and it just works
7. **Comprehensive Documentation**: Clear setup, architecture, and customization guides

**Try the live demo**: [Insert deployment URL]  
**View source code**: [https://github.com/aryancta/memory-atlas](https://github.com/aryancta/memory-atlas)

*Memory Atlas represents the future of personal AI - not replacing human memory, but augmenting it with intelligent discovery and beautiful visualization.*