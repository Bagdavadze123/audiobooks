# Audiobook Haven

A clean, calm audiobook platform for classic literature and children's stories. Built with React, Tailwind CSS, and Express.js.

## Features

- **Beautiful UI** - Warm, inviting design with cream, sage, and terracotta colors
- **Audio Player** - Persistent bottom player with play/pause, seek, skip, and volume controls
- **User Authentication** - Register and login with JWT-based sessions
- **Admin Dashboard** - Add, edit, and delete audiobooks (first registered user becomes admin)
- **Category Filtering** - Browse by Classic Literature or Children's Stories
- **Responsive Design** - Works on desktop and mobile

## Screenshots

| Home | Browse | Story Detail |
|------|--------|--------------|
| Hero section with featured stories | Filter by category | Play audiobooks |

## Tech Stack

- **Frontend**: React 18, React Router, Tailwind CSS
- **Backend**: Express.js, JWT, bcrypt
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/audiobook-mvp.git
cd audiobook-mvp

# Install dependencies
npm install

# Start development servers (frontend + backend)
npm run dev
```

The app will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

### Adding Audiobooks

1. **Register an account** - The first user becomes admin
2. **Go to Admin Dashboard** - Click your profile → Admin Dashboard
3. **Add your audio files**:
   - Place `.mp3` files in `public/audio/`
   - Place cover images in `public/covers/`
4. **Create a new story** - Fill in the form with paths like `/audio/my-book.mp3`

## Project Structure

```
audiobook-mvp/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── AudioPlayer.jsx
│   │   ├── CategoryPill.jsx
│   │   ├── Layout.jsx
│   │   └── StoryCard.jsx
│   ├── context/          # React context providers
│   │   └── AuthContext.jsx
│   ├── hooks/            # Custom React hooks
│   │   └── useAudioPlayer.js
│   ├── pages/            # Page components
│   │   ├── Admin.jsx
│   │   ├── Categories.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Story.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── server/
│   └── index.js          # Express backend
├── public/
│   ├── audio/            # Audio files go here
│   └── covers/           # Cover images go here
└── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Sign in
- `GET /api/auth/me` - Get current user

### Stories
- `GET /api/stories` - List all stories
- `GET /api/stories/:id` - Get single story
- `POST /api/stories` - Add story (admin)
- `PUT /api/stories/:id` - Update story (admin)
- `DELETE /api/stories/:id` - Delete story (admin)

## Configuration

### Environment Variables

Create a `.env` file for production:

```env
JWT_SECRET=your-secure-secret-key
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both frontend and backend |
| `npm run dev:client` | Start frontend only |
| `npm run dev:server` | Start backend only |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## License

MIT
