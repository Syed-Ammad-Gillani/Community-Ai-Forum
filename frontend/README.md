# 🤖 Community AI Forum

A full-stack hackathon project built with React, showcasing a modern AI-focused community platform with voting, reputation systems, and AI integration features.

## 🚀 Live Demo

**URL**: https://lovable.dev/projects/5afb1573-bb56-4905-8224-3d420a76b09c

## 🎯 Project Overview

Community AI Forum is a hackathon-ready platform designed for AI enthusiasts to:
- 💬 **Discuss AI topics** with a vibrant community
- 🏆 **Build reputation** through quality contributions
- 🔥 **Vote on content** with an intuitive scoring system
- 🤖 **AI-powered features** for content summarization and draft generation
- 🏅 **Compete on leaderboards** to showcase expertise

## ✨ Features

### 🔐 Authentication System
- **Register/Login** with email and password
- **JWT-based authentication** (frontend ready)
- **Protected routes** with automatic redirects
- **User profiles** with customizable avatars and bios

### 📝 Content Management
- **Create posts** with rich text content and tagging
- **Comment system** with nested discussions
- **Voting mechanism** (upvote/downvote) for posts and comments
- **Real-time reputation** scoring based on community engagement

### 🏆 Gamification
- **Reputation system** rewarding quality contributions
- **Leaderboard** showcasing top contributors
- **Achievement badges** for different milestones
- **Point-based ranking** encouraging participation

### 🤖 AI Integration (Mock)
- **AI Summarization** - Get key takeaways from posts and discussions
- **Draft Generation** - AI-powered content suggestions for new posts
- **Smart tagging** recommendations (future feature)

### 📱 Modern UI/UX
- **Dark/Light theme** support with system preference detection
- **Responsive design** optimized for all devices
- **Modern animations** and smooth transitions
- **Accessible components** following WCAG guidelines

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript for type safety
- **Vite** for lightning-fast development
- **Tailwind CSS** with custom design system
- **Shadcn/ui** for beautiful, accessible components
- **React Router v6** for navigation
- **React Query** for state management

### Design System
- **Custom color palette** optimized for AI/tech themes
- **Gradient backgrounds** and modern aesthetics
- **Semantic color tokens** for consistent theming
- **Beautiful animations** and micro-interactions

### Backend Integration Ready
- **Supabase compatible** for instant backend setup
- **JWT authentication** flow implemented
- **RESTful API** structure defined
- **Real-time features** ready for WebSocket integration

## 📦 Installation & Setup

### Quick Start with Lovable
1. Visit the [Lovable Project](https://lovable.dev/projects/5afb1573-bb56-4905-8224-3d420a76b09c)
2. Start customizing with natural language prompts
3. Deploy instantly with one click

### Local Development
```bash
# Clone the repository
git clone <YOUR_GIT_URL>
cd community-ai-forum

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🗂️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   ├── Header.tsx      # Navigation header
│   ├── Layout.tsx      # Main layout wrapper
│   ├── PostCard.tsx    # Post preview component
│   ├── VoteButtons.tsx # Voting interface
│   └── CommentList.tsx # Comment display
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication state
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
│   ├── auth.ts         # Authentication helpers
│   ├── mockData.ts     # Sample data for demo
│   └── utils.ts        # General utilities
├── pages/              # Route components
│   ├── auth/           # Authentication pages
│   ├── Feed.tsx        # Main post feed
│   ├── CreatePost.tsx  # Post creation
│   ├── PostDetail.tsx  # Individual post view
│   ├── Profile.tsx     # User profiles
│   └── Leaderboard.tsx # Reputation rankings
├── types/              # TypeScript type definitions
└── App.tsx            # Main application component
```

## 🔮 Backend Integration

This frontend is designed to integrate seamlessly with various backend solutions:

### Recommended: Supabase Integration
- **Database**: PostgreSQL with row-level security
- **Authentication**: Built-in user management
- **Real-time**: WebSocket subscriptions for live updates
- **Storage**: File uploads for user avatars

### API Endpoints Expected
```
Authentication:
POST /auth/register
POST /auth/login
POST /auth/logout

Posts:
GET /api/posts
POST /api/posts
GET /api/posts/:id
PUT /api/posts/:id
DELETE /api/posts/:id

Comments:
GET /api/posts/:id/comments
POST /api/posts/:id/comments
PUT /api/comments/:id
DELETE /api/comments/:id

Users:
GET /api/users/:id
PUT /api/users/:id
GET /api/leaderboard

AI Features:
POST /api/ai/summarize
POST /api/ai/draft

Voting:
POST /api/votes
DELETE /api/votes/:id
```

## 🎨 Design Philosophy

### Color System
- **Primary**: Deep tech blue (#3B82F6) for trust and professionalism
- **Accent**: Vibrant cyan (#06B6D4) for AI-related features
- **Success**: Green for upvotes and positive actions
- **Warning**: Amber for reputation and achievements
- **Destructive**: Red for downvotes and errors

### Typography
- **Inter font family** for excellent readability
- **Clear hierarchy** with semantic heading levels
- **Proper contrast ratios** for accessibility

### Animations
- **Smooth transitions** for all interactive elements
- **Hover effects** providing visual feedback
- **Loading states** for better user experience

## 🏆 Hackathon Readiness

This project is specifically designed for hackathon submissions with:

### ✅ Complete Feature Set
- All major community forum features implemented
- Modern, professional UI that impresses judges
- Responsive design working on all devices
- AI integration hooks ready for enhancement

### ✅ Technical Excellence
- Clean, well-structured codebase
- TypeScript for reliability
- Modern React patterns and hooks
- Accessible components following best practices

### ✅ Easy Customization
- Design system for quick theme changes
- Mock data for immediate functionality
- Modular components for feature additions
- Clear documentation for team collaboration

### ✅ Deployment Ready
- Vite optimized for fast builds
- Static site compatible with any host
- Environment configuration ready
- Production optimizations included

## 🚀 Extending the Project

### Adding Real Backend
1. **Connect to Supabase**: Use the project's built-in integration
2. **Replace mock data**: Update API calls in components
3. **Add authentication**: Implement JWT verification
4. **Enable real-time**: Add WebSocket connections

### AI Enhancement Ideas
- **Content moderation** using AI sentiment analysis
- **Smart recommendations** based on user interests
- **Auto-tagging** for posts using NLP
- **Translation features** for global community

### Additional Features
- **Image uploads** for posts and profiles
- **Search functionality** with filters
- **Email notifications** for interactions
- **Mobile app** using React Native

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

## 📞 Support

- **Documentation**: [Lovable Docs](https://docs.lovable.dev/)
- **Community**: Join our Discord for support
- **Issues**: Report bugs on GitHub

---

**Built with ❤️ using Lovable - The fastest way to build web apps**