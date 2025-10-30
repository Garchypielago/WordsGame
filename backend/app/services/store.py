from sqlmodel import Session, select
from ..models import Run, Session as GameSession

class StoreService:
    def __init__(self, db_session: Session):
        self.db = db_session
    
    def create_run(self) -> Run:
        run = Run()
        self.db.add(run)
        self.db.commit()
        self.db.refresh(run)
        return run
        
    def create_session(self, run_id: int) -> GameSession:
        session = GameSession(run_id=run_id)
        self.db.add(session)
        self.db.commit()
        self.db.refresh(session)
        return session
        
    def get_run(self, run_id: int) -> Run:
        return self.db.exec(select(Run).where(Run.id == run_id)).first()