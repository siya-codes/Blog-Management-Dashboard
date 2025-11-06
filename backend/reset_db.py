# reset_db.py
import pymysql

# Database connection
connection = pymysql.connect(
    host='127.0.0.1',
    port=3306,
    user='root',
    password='Siyamysql292'
)

try:
    with connection.cursor() as cursor:
        # Drop and recreate database
        cursor.execute("DROP DATABASE IF EXISTS blogdb")
        cursor.execute("CREATE DATABASE blogdb")
        print("✅ Database reset successfully!")
    connection.commit()
finally:
    connection.close()
