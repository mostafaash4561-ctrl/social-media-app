# Social Media App

A modern social media web app built with React 19, TypeScript and Tailwind CSS. Users can sign up, share posts with images, interact through likes, comments, replies, saves and shares, follow other users, and stay updated with notifications.

The app is a front-end client that talks to the [Route Posts API](https://route-posts.routemisr.com).

## Features

- **Authentication**: register, log in and log out, with JWT stored on the client and protected routes for logged-in and guest-only pages
- **Posts**: create, edit and delete posts with image upload and preview
- **Feed tabs**: Feed, My Posts, Community and Saved
- **Interactions**: like, save/unsave and share posts, and see who liked a post
- **Comments**: add, edit and delete comments, with nested replies
- **Profiles**: your own profile and other users' profiles, with a follow/unfollow button
- **Friend suggestions**: discover people to follow
- **Notifications**: notification list, unread count and mark-all-as-read
- **Settings**: change password
- **Image lightbox** for viewing post images full size
- **Form validation** with React Hook Form and Zod
- **Offline banner** when the network connection drops
- **Custom 404 page**

## Tech Stack

| Category | Tools |
| --- | --- |
| Framework | React 19, TypeScript, Vite |
| Styling | Tailwind CSS 4, Flowbite, React Icons |
| Routing | React Router 7 |
| Data fetching | TanStack Query (React Query), Axios |
| Forms and validation | React Hook Form, Zod |
| Auth | jwt-decode |
| UI helpers | SweetAlert2, React Loader Spinner, React Helmet, react-use |
| Tooling | ESLint, typescript-eslint |
| Deployment | Vercel |

## Project Structure

```
social-media-app/
├── public/
├── src/
│   ├── Components/     # Reusable UI (Post, Comment, Navbar, ProfileCard, ...)
│   ├── Context/        # AuthContext
│   ├── Hooks/          # Custom hooks (useImagePicker, useUnreadCount, ...)
│   ├── Logic/          # Helpers (notifications, posts, suggestions, ...)
│   ├── Pages/          # Route pages (Home, Login, Profile, Settings, ...)
│   ├── Schemas/        # Zod validation schemas
│   ├── Types/          # TypeScript types
│   ├── App.tsx         # Router and providers
│   └── main.tsx
├── index.html
├── vercel.json         # SPA rewrite rules
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

```bash
git clone https://github.com/<your-username>/social-media-app.git
cd social-media-app
npm install
```

### Run in development

```bash
npm run dev
```

Then open the local URL printed in the terminal (usually `http://localhost:5173`).

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Routes

| Path | Access | Page |
| --- | --- | --- |
| `/login`, `/register` | Guests only | Authentication |
| `/`, `/home` | Logged in | Feed |
| `/profile` | Logged in | Your profile |
| `/users/:id` | Logged in | Another user's profile |
| `/postdetails/:id` | Logged in | Single post with comments |
| `/notifications` | Logged in | Notifications |
| `/suggestions` | Logged in | Friend suggestions |
| `/settings` | Logged in | Change password |
| `*` | Everyone | 404 page |

## Deployment

The project includes a `vercel.json` that rewrites all routes to `index.html`, so client-side routing works on refresh. Import the repo into Vercel and deploy with the default Vite settings.

## License

This project is for learning and portfolio purposes.