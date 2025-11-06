# Quick Start Guide

## Prerequisites Check
- [ ] Python 3.8+ installed
- [ ] Node.js 16+ and npm installed
- [ ] MySQL Server installed and running

## Step-by-Step Setup

### 1. Backend Setup (Terminal 1)

```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Create .env file (copy from .env.example)
# Edit .env with your MySQL credentials:
# DATABASE_URL=mysql+pymysql://root:YOUR_PASSWORD@localhost:3306/blogdb
# JWT_SECRET_KEY=your-random-secret-key-here

# Setup database (optional - can also create manually)
python setup_db.py

# Start backend server
uvicorn main:app --reload --port 8000
```

Backend should now be running at `http://localhost:8000`

### 2. Frontend Setup (Terminal 2)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend should now be running at `http://localhost:3000`

### 3. Verify Setup

1. Open browser to `http://localhost:3000`
2. You should see the home page with "All Blog Posts"
3. Click "Register" to create an account
4. After registration, you'll be logged in automatically
5. Create a post to test the full functionality

## Troubleshooting

**Backend won't start:**
- Check MySQL is running: `mysql --version`
- Verify DATABASE_URL in `.env` is correct
- Ensure port 8000 is not in use

**Frontend won't start:**
- Delete `node_modules` and run `npm install` again
- Check Node.js version: `node --version` (should be 16+)
- Ensure port 3000 is not in use

**Database connection errors:**
- Verify MySQL server is running
- Check username/password in DATABASE_URL
- Ensure database `blogdb` exists (run `setup_db.py`)

**API connection errors:**
- Ensure backend is running on port 8000
- Check browser console for CORS errors
- Verify backend CORS settings allow `http://localhost:3000`

## Next Steps After Setup

1. Register a new user account
2. Create your first blog post
3. View all posts on the home page
4. Edit/delete your posts from "My Posts" dashboard
5. Test search functionality
6. Try logging out and logging back in

## Testing the Features

- ✅ User Registration
- ✅ User Login
- ✅ View All Posts (Home page)
- ✅ Create Post (requires login)
- ✅ View My Posts (Dashboard)
- ✅ Edit Post (only author can edit)
- ✅ Delete Post (only author can delete)
- ✅ Search Posts (by title or content)
- ✅ Protected Routes (redirects to login if not authenticated)

