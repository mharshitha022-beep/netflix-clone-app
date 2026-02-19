# Netflix-Style Movie Streaming App

A production-ready Netflix-inspired movie streaming frontend built with React, Vite, and Tailwind CSS. Features authentication, OMDB API integration, and a polished dark-theme UI.

## Tech Stack

- **React 19** + **Vite 7**
- **Tailwind CSS 4**
- **React Router DOM**
- **Axios**
- **Context API** (Auth state)
- **LocalStorage** (token persistence)
- **OMDB API** (movie data)

## Features

- **Authentication**: Signup and Login with validation, protected routes
- **Home Page**: Hero banner + genre rows (Popular, Action, Comedy, Drama, Sci-Fi)
- **Movie Details**: Full details, ratings, Add to My List
- **My List**: Recently watched movies (saved to localStorage)
- **Search**: Debounced search with OMDB API
- **Toast Notifications**: Success/error feedback
- **404 Page**: Custom not-found page
- **Lazy Loading**: Code-split pages for performance

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a `.env` file (or use the provided API key):

```env
VITE_OMDB_API_KEY=b5a32810
VITE_OMDB_BASE_URL=https://www.omdbapi.com
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/      # Reusable UI components
├── context/         # Auth & Toast contexts
├── hooks/           # Custom hooks (useDebounce, useMyList)
├── pages/           # Route pages
├── services/        # API & auth services
└── utils/           # Constants, validation
```

## Default Credentials

The app uses localStorage to simulate a backend. Sign up with any email (valid format) and password (min 6 characters) to create an account.

## License

MIT
