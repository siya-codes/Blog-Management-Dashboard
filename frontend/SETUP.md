# Frontend Setup Instructions

## Step 1: Install Node.js Dependencies

Make sure you're in the frontend directory, then install all required packages:

```bash
npm install
```

**Note:** This might take a few minutes as it downloads all dependencies.

## Step 2: Configure API URL (Optional)

If your backend runs on a different port than 8000, create a `.env` file in the frontend directory:

```
VITE_API_URL=http://localhost:8000
```

## Step 3: Start Development Server

```bash
npm run dev
```

The frontend will be available at: `http://localhost:3000`

## Troubleshooting

### "npm: command not found"
- Make sure Node.js is installed
- Download from: https://nodejs.org/
- Verify installation: `node --version` and `npm --version`

### Port Already in Use
- If port 3000 is busy, Vite will automatically suggest another port
- Or manually set port in `vite.config.js`

### Build Errors
- Delete `node_modules` folder
- Delete `package-lock.json` file
- Run `npm install` again

### API Connection Errors
- Make sure backend is running on port 8000
- Check browser console for errors
- Verify CORS settings in backend allow `http://localhost:3000`

