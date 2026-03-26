A full-featured Blog REST API with CRUD operations, comments, tagging, slug-based routing, and JWT authentication.

## ✨ Features
- Create / Read / Update / Delete blog posts
- Slug-based post URLs (auto-generated)
- Nested comments (add & delete)
- Tag & category filtering
- Full-text search
- Pagination
- View counter per post
- JWT authentication

## 🛠 Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + bcryptjs
- **Slug**: slugify

## 📁 Project Structure
```
02-blog-api/
├── src/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── post.controller.js
│   ├── middleware/
│   │   └── auth.middleware.js
│   ├── models/
│   │   ├── post.model.js
│   │   └── user.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── post.routes.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

## 🚀 Setup & Run
```bash
npm install
cp .env.example .env
# Edit .env with your values
npm run dev
```

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |

### Posts
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/posts` | List all posts | ❌ |
| GET | `/api/posts/:slug` | Get single post | ❌ |
| POST | `/api/posts` | Create post | ✅ |
| PUT | `/api/posts/:id` | Update post | ✅ |
| DELETE | `/api/posts/:id` | Delete post | ✅ |
| POST | `/api/posts/:id/comments` | Add comment | ✅ |
| DELETE | `/api/posts/:id/comments/:cId` | Delete comment | ✅ |

## 🔍 Query Parameters (GET /api/posts)
```
?search=nodejs       → Full-text search
?tag=javascript      → Filter by tag
?category=Tutorial   → Filter by category
?page=1&limit=10     → Pagination
```

## 📋 Request Examples

### Create Post
```json
POST /api/posts
Authorization: Bearer <token>
{
  "title": "Getting Started with Node.js",
  "content": "Node.js is a JavaScript runtime...",
  "tags": ["nodejs", "javascript", "backend"],
  "category": "Tutorial",
  "published": true
}
```
