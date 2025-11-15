import os
from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
PORT = int(os.getenv("PORT", 5000))

# Initialize MongoDB connection only if MONGO_URI is provided
client = None
db = None

if MONGO_URI:
    try:
        client = MongoClient(MONGO_URI)
        db = client["portfolio"]
    except Exception as e:
        print(f"Failed to connect to MongoDB: {e}")
        client = None
        db = None

settings = {"db": db, "port": PORT}
