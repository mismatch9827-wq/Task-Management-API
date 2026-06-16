from pymongo import MongoClient
client = MongoClient("mongodb://localhost:27017/")
database = client["task_management"]
tasks_collection = database["tasks"]