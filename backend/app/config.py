from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./wordsgame.db"
    ENEMY_TICK_INTERVAL: int = 4  # seconds
    
    class Config:
        env_file = ".env"

settings = Settings()