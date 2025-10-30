from fastapi import APIRouter, Depends
from sqlmodel import Session
from ..services.store import StoreService
from ..schemas import RunResponse, RunCreate
from ..models import Run

router = APIRouter(prefix="/sessions")

# Dependency
def get_store_service(session: Session = Depends(get_db)):
    return StoreService(session)

@router.post("/runs", response_model=RunResponse)
def create_run(store: StoreService = Depends(get_store_service)):
    return store.create_run()

@router.get("/runs/{run_id}", response_model=RunResponse)
def get_run(run_id: int, store: StoreService = Depends(get_store_service)):
    return store.get_run(run_id)