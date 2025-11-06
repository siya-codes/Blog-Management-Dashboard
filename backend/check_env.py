import os
from dotenv import load_dotenv

# Load .env from current directory
env_path = os.path.join(os.getcwd(), '.env')
print("Looking for:", env_path)
load_dotenv(dotenv_path=env_path)

print("DATABASE_URL =", os.getenv("DATABASE_URL"))
