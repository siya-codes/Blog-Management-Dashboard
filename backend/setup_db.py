"""
Database setup script
Run this script to create the database and tables
"""
import pymysql
import os
from dotenv import load_dotenv

load_dotenv()

# Parse DATABASE_URL
DATABASE_URL = os.getenv("DATABASE_URL", "mysql+pymysql://root:password@localhost:3306/blogdb")

# Extract connection details
# Format: mysql+pymysql://username:password@host:port/database
url_parts = DATABASE_URL.replace("mysql+pymysql://", "").split("/")
db_name = url_parts[1] if len(url_parts) > 1 else "blogdb"
auth_parts = url_parts[0].split("@")
host_port = auth_parts[1] if len(auth_parts) > 1 else "localhost:3306"
host = host_port.split(":")[0]
port = int(host_port.split(":")[1]) if ":" in host_port else 3306
user_pass = auth_parts[0].split(":")
username = user_pass[0] if len(user_pass) > 0 else "root"
password = user_pass[1] if len(user_pass) > 1 else "password"

print(f"Connecting to MySQL server...")
print(f"Host: {host}, Port: {port}, User: {username}")

try:
    # Connect to MySQL server (without database)
    conn = pymysql.connect(
        host=host,
        port=port,
        user=username,
        password=password
    )
    
    cursor = conn.cursor()
    
    # Create database if it doesn't exist
    cursor.execute(f"CREATE DATABASE IF NOT EXISTS {db_name}")
    print(f"Database '{db_name}' created or already exists.")
    
    cursor.close()
    conn.close()
    
    print("Database setup completed successfully!")
    print("\nNote: Tables will be created automatically when you run the FastAPI application.")
    
except pymysql.Error as err:
    print(f"Error: {err}")
    print("\nPlease make sure:")
    print("1. MySQL server is running")
    print("2. Credentials in .env file are correct")
    print("3. MySQL user has permission to create databases")
except Exception as err:
    print(f"Error: {err}")
    print("\nPlease make sure:")
    print("1. MySQL server is running")
    print("2. Credentials in .env file are correct")
    print("3. All Python dependencies are installed (run: pip install -r requirements.txt)")

