from typing import List

from bson import ObjectId
from fastapi import FastAPI, HTTPException
from database import tasks_collection
from schemas import TaskCreate, TaskResponse, TaskUpdate

app = FastAPI()

@app.post("/tasks/", response_model=TaskResponse)
def create_task(task: TaskCreate):
    task_data = task.model_dump()
    result = tasks_collection.insert_one(task_data)
    response = task_data.copy()
    response["id"] = str(result.inserted_id)
    return response

@app.get("/tasks/", response_model=List[TaskResponse])
def get_tasks():
    tasks = list(tasks_collection.find())
    for task in tasks:
        task["id"] = str(task["_id"])
        del task["_id"]
    return tasks    




@app.get("/tasks/{id}", response_model=TaskResponse)
def get_task(id: str):
    try:
        obj_id = ObjectId(id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid id")
    task = tasks_collection.find_one({"_id": obj_id})
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    task["id"] = str(task["_id"])
    del task["_id"]
    return task

@app.put("/tasks/{task_id}", response_model=TaskResponse)
def update_task(task_id: str, task: TaskUpdate):
    try:
        obj_id = ObjectId(task_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid id")

    update_data = task.model_dump(exclude_unset=True)
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields provided for update")

    result = tasks_collection.update_one({"_id": obj_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Task not found")

    updated_task = tasks_collection.find_one({"_id": obj_id})
    if not updated_task:
        raise HTTPException(status_code=404, detail="Task not found")

    updated_task["id"] = str(updated_task["_id"])
    del updated_task["_id"]
    return updated_task

@app.delete("/tasks/{task_id}")
def delete_task(task_id: str):
    try:
        obj_id = ObjectId(task_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid id")

    result = tasks_collection.delete_one({"_id": obj_id})

    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Task not found")

    return {"message": "Task deleted successfully"}
    