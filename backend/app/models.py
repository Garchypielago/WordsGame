from sqlmodel import SQLModel, Field
from datetime import datetime
from typing import Optional

class Run(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    completed: bool = Field(default=False)
    score: int = Field(default=0)
    
class Session(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    run_id: int = Field(foreign_key="run.id")
    started_at: datetime = Field(default_factory=datetime.utcnow)
    active: bool = Field(default=True)