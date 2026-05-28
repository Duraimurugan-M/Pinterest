# Pinterest Project

A full-stack Pinterest-inspired MERN application with a polished React/Vite frontend and modular Express/MongoDB backend.

## Stack

Frontend:
- React with Vite
- TailwindCSS
- React Router DOM
- TanStack Query
- Zustand
- Axios
- Framer Motion
- React Hot Toast
- React Icons
- Lenis
- React Masonry CSS
- Three.js with React Three Fiber

Backend:
- Node.js and Express
- MongoDB Atlas with Mongoose
- JWT auth in HTTP-only cookies
- Cloudinary image uploads
- Multer memory storage
- MVC structure with centralized errors

## Project Structure

```txt
pinterest-project/
  frontend/
  backend/
```

## Environment

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Create `backend/.env`:

```env
APP_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/pinterest-project
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
CLOUDINARY_UPLOAD_ENABLED=false
DNS_SERVERS=8.8.8.8,8.8.4.4,1.1.1.1
```

`CLOUDINARY_UPLOAD_ENABLED=false` stores uploaded images locally in `backend/uploads` for local development. Set it to `true` only after adding real Cloudinary credentials.

## Features

- Cookie-based JWT authentication with register, login, logout, and current-user session restore.
- Pinterest-style masonry feed with infinite scroll, skeletons, lazy images, category filters, search, and tag filters.
- Drag-and-drop upload page with image preview, client-side compression, progress feedback, and local/Cloudinary upload support.
- Post details with large preview, likes, saves, comments, and related posts.
- Profile page with editable user info, created pins, saved pins, and responsive tabs.
- Premium dark/light theme with localStorage persistence.
- Route-level code splitting, React Query caching, optimistic interactions, and reusable component primitives.
- Backend pagination, lean queries, indexed models, central async handling, validation, rate limiting, Helmet, XSS cleanup, and Mongo operator sanitization.

## Screenshots

Add screenshots for:
- Home feed
- Upload flow
- Post details
- Profile library
- Dark and light mode

## Run Locally

Install dependencies from both app folders if needed:

```bash
cd frontend && npm install
cd ../backend && npm install
```

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend:

```bash
cd frontend
npm run dev
```

Frontend runs on `http://localhost:5173`.
Backend runs on `http://localhost:5000`.

## API Endpoints

Auth:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Users:
- `PATCH /api/users/me`
- `GET /api/users/me/library`

Posts:
- `GET /api/posts`
- `GET /api/posts/:id`
- `POST /api/posts`
- `PATCH /api/posts/:id`
- `DELETE /api/posts/:id`
- `PATCH /api/posts/:id/like`
- `PATCH /api/posts/:id/save`
- `POST /api/posts/:id/comment`
- `GET /api/posts/search`

Post query parameters:
- `page`
- `limit`
- `category`
- `tag`
- `createdBy`
- `savedBy`
- `exclude`

## Error Handling

Set `APP_ENV=development` to return developer-friendly errors with stack traces and validation details.

Set `APP_ENV=production` to return readable user-facing errors without stack traces.

## Deployment

Frontend on Vercel:
- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Add `VITE_API_URL` pointing to the Render backend URL.

Backend on Render:
- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Add all backend environment variables from `backend/.env.example`.
- Set `APP_ENV=production`.
- Set `CLIENT_URL` to your Vercel frontend URL.
- Set `CLOUDINARY_UPLOAD_ENABLED=true` and provide Cloudinary credentials for production uploads.

The backend includes `render.yaml`, and the frontend includes `vercel.json`.
