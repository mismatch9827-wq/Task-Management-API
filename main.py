from typing import List

from bson import ObjectId
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from database import tasks_collection
from schemas import TaskCreate, TaskResponse, TaskUpdate

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _task_to_response(task: dict) -> dict:
    response = dict(task)
    response["id"] = str(response["_id"])
    response.pop("_id", None)
    return response


@app.post("/tasks/", response_model=TaskResponse)
def create_task(task: TaskCreate):
    task_data = task.model_dump()
    result = tasks_collection.insert_one(task_data)
    return _task_to_response({"_id": result.inserted_id, **task_data})


@app.get("/tasks/", response_model=List[TaskResponse])
def get_tasks():
    tasks = list(tasks_collection.find())
    return [_task_to_response(task) for task in tasks]


@app.get("/tasks/{task_id}", response_model=TaskResponse)
def get_task(task_id: str):
    try:
        obj_id = ObjectId(task_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid id")

    task = tasks_collection.find_one({"_id": obj_id})
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    return _task_to_response(task)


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

    return _task_to_response(updated_task)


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
