# Blog Management Dashboard

A full-stack Blog Management Dashboard built with React.js and FastAPI. This application allows users to create, view, edit, and delete blog posts with proper authentication and authorization.

## Features

- **User Authentication**: Register and login with JWT-based authentication
- **Blog Post Management**: Create, view, edit, and delete blog posts
- **Author Protection**: Users can only edit/delete their own posts
- **Public Post View**: View all blog posts on the home page
- **My Posts Dashboard**: View and manage your own posts
- **Search Functionality**: Search posts by title or content
- **Responsive Design**: Clean and modern UI with Tailwind CSS

## Tech Stack

### Frontend
- React.js 18
- React Router DOM
- React Query (TanStack Query)
- Tailwind CSS
- Axios
- Vite

### Backend
- Python 3.8+
- FastAPI
- SQLAlchemy (ORM)
- MySQL
- JWT (JSON Web Tokens)
- Passlib (bcrypt for password hashing)

## Project Structure

```
Blog Management Dashboard/
├── backend/
│   ├── main.py           # FastAPI application entry point
│   ├── database.py       # Database connection and session management
│   ├── models.py         # SQLAlchemy models (User, Post)
│   ├── schemas.py        # Pydantic schemas for request/response validation
│   ├── auth.py           # Authentication utilities (JWT, password hashing)
│   ├── setup_db.py       # Database setup script
│   ├── requirements.txt  # Python dependencies
│   └── .env.example      # Environment variables template
│
├── frontend/
│   ├── src/
│   │   ├── pages/        # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CreatePost.jsx
│   │   │   └── EditPost.jsx
│   │   ├── components/   # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   └── PostCard.jsx
│   │   ├── utils/        # Utility functions
│   │   │   ├── api.js
│   │   │   └── auth.js
│   │   ├── App.jsx       # Main App component with routing
│   │   └── main.jsx      # React entry point
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
│
└── README.md
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Python 3.8+** (for backend)
- **Node.js 16+** and **npm** (for frontend)
- **MySQL Server** (for database)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "Blog Management Dashboard"
```

### 2. Backend Setup

#### 2.1 Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

#### 2.2 Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` with your MySQL credentials:

```env
DATABASE_URL=mysql+pymysql://root:your_password@localhost:3306/blogdb
JWT_SECRET_KEY=your-secret-key-change-this-in-production-use-a-random-string
JWT_ALGORITHM=HS256
JWT_EXPIRATION_HOURS=24
```

**Important**: Replace `your_password` with your actual MySQL root password and set a strong `JWT_SECRET_KEY`.

#### 2.3 Set Up MySQL Database

**Option A: Using the setup script**

```bash
python setup_db.py
```

**Option B: Manual setup**

1. Start MySQL server
2. Open MySQL command line or MySQL Workbench
3. Create the database:

```sql
CREATE DATABASE blogdb;
```

#### 2.4 Run the Backend Server

```bash
# From the backend directory
uvicorn main:app --reload --port 8000
```

The backend API will be available at `http://localhost:8000`

**Note**: The database tables (`users` and `posts`) will be created automatically when you first run the FastAPI application.

### 3. Frontend Setup

#### 3.1 Install Dependencies

Open a new terminal window:

```bash
cd frontend
npm install
```

#### 3.2 Configure API URL (Optional)

If your backend runs on a different port, create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:8000
```

#### 3.3 Run the Frontend Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Usage

1. **Register a New Account**
   - Navigate to `/register`
   - Fill in username, email, and password
   - After registration, you'll be automatically logged in

2. **Login**
   - Navigate to `/login`
   - Enter your username and password

3. **View All Posts**
   - The home page (`/`) shows all blog posts
   - Use the search bar to filter posts by title or content

4. **Create a Post**
   - After logging in, go to "My Posts" or click "Create Post"
   - Fill in the title and content
   - Click "Create Post"

5. **Manage Your Posts**
   - Navigate to "My Posts" to see all your posts
   - Click "Edit" to modify a post
   - Click "Delete" to remove a post
   - Only you can edit or delete your own posts

## API Endpoints

### Authentication
- `POST /register` - Register a new user
- `POST /login` - Login and get JWT token
- `GET /me` - Get current user information

### Posts
- `GET /posts` - Get all posts (with optional `search` query parameter)
- `GET /posts/my-posts` - Get posts created by current user (requires authentication)
- `GET /posts/{id}` - Get a specific post by ID
- `POST /posts` - Create a new post (requires authentication)
- `PUT /posts/{id}` - Update a post (requires authentication, only author can edit)
- `DELETE /posts/{id}` - Delete a post (requires authentication, only author can delete)

## Database Schema

### Users Table
- `id` (INT, Primary Key)
- `username` (VARCHAR(50), Unique)
- `email` (VARCHAR(100), Unique)
- `hashed_password` (VARCHAR(255))
- `created_at` (DATETIME)

### Posts Table
- `id` (INT, Primary Key)
- `title` (VARCHAR(200))
- `content` (TEXT)
- `author_id` (INT, Foreign Key → users.id)
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

## Environment Variables

### Backend (.env)
- `DATABASE_URL`: MySQL connection string
- `JWT_SECRET_KEY`: Secret key for JWT token signing
- `JWT_ALGORITHM`: JWT algorithm (default: HS256)
- `JWT_EXPIRATION_HOURS`: Token expiration time in hours

### Frontend (.env) - Optional
- `VITE_API_URL`: Backend API URL (default: http://localhost:8000)

## Troubleshooting

### Backend Issues

1. **Database Connection Error**
   - Ensure MySQL server is running
   - Verify DATABASE_URL in `.env` is correct
   - Check MySQL user permissions

2. **Import Errors**
   - Ensure all dependencies are installed: `pip install -r requirements.txt`
   - Verify Python version is 3.8+

3. **JWT Errors**
   - Ensure JWT_SECRET_KEY is set in `.env`
   - Check token expiration settings

### Frontend Issues

1. **API Connection Error**
   - Ensure backend server is running on port 8000
   - Check CORS settings in `backend/main.py`
   - Verify `VITE_API_URL` in frontend `.env` if configured

2. **Build Errors**
   - Delete `node_modules` and `package-lock.json`, then run `npm install` again
   - Ensure Node.js version is 16+

## Security Notes

- **JWT Secret Key**: Use a strong, random secret key in production
- **Password Hashing**: Passwords are hashed using bcrypt
- **Authorization**: Posts can only be edited/deleted by their authors
- **CORS**: Currently configured for development. Update CORS settings for production

## License

This project is created for assignment purposes.

## Contact

For questions or issues, please refer to the project repository.

