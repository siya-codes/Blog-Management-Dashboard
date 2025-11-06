# Backend Setup Instructions

## Step 1: Install Python Dependencies

First, make sure you're in the backend directory, then install all required packages:

```bash
pip install -r requirements.txt
```

**Note:** If you're using Python 3, you might need to use `pip3` instead of `pip`:
```bash
pip3 install -r requirements.txt
```

**Windows PowerShell Tip:** If you get permission errors, you might need to run:
```powershell
python -m pip install -r requirements.txt
```

## Step 2: Create .env File

Copy the example environment file and edit it with your MySQL credentials:

```bash
# On Windows PowerShell
Copy-Item .env.example .env

# Or manually create .env file with:
# DATABASE_URL=mysql+pymysql://root:your_password@localhost:3306/blogdb
# JWT_SECRET_KEY=your-secret-key-change-this-in-production
# JWT_ALGORITHM=HS256
# JWT_EXPIRATION_HOURS=24
```

**Important:** Replace `your_password` with your actual MySQL root password!

## Step 3: Setup Database (Optional)

Run the database setup script:
```bash
python setup_db.py
```

This will create the `blogdb` database if it doesn't exist.

**Alternative:** You can also create the database manually using MySQL command line or MySQL Workbench:
```sql
CREATE DATABASE blogdb;
```

## Step 4: Start the Server

```bash
uvicorn main:app --reload --port 8000
```

Or using Python module:
```bash
python -m uvicorn main:app --reload --port 8000
```

The API will be available at: `http://localhost:8000`

## Troubleshooting

### "ModuleNotFoundError" or "uvicorn not recognized"
- Make sure you installed dependencies: `pip install -r requirements.txt`
- Try using: `python -m uvicorn main:app --reload --port 8000`

### Database Connection Errors
- Make sure MySQL server is running
- Check your `.env` file has correct MySQL credentials
- Verify MySQL is accessible: try connecting with MySQL Workbench or command line

### Port Already in Use
- If port 8000 is busy, use a different port: `uvicorn main:app --reload --port 8001`
- Update frontend `.env` file with the new port if needed

