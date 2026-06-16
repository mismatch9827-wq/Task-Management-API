from typing import Optional

from pydantic import BaseModel


class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    priority: Optional[str] = None
    deadline: Optional[str] = None
    completed: bool = False


class TaskResponse(BaseModel):
    id: str
    title: str
    description: Optional[str] = None
    priority: Optional[str] = None
    deadline: Optional[str] = None
    completed: bool = False


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    priority: Optional[str] = None
    deadline: Optional[str] = None
    completed: Optional[bool] = None

