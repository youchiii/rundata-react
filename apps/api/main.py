from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional, Literal

app = FastAPI()

class Event(BaseModel):
    id: str
    kind: Literal["shot", "goal"]
    start: str
    end: str
    team: Optional[str] = None
    player: Optional[str] = None

mock_events: List[Event] = [
    Event(id="evt_1", kind="shot", start="00:10:30.5", end="00:10:32.0", team="Team A", player="Player 1"),
    Event(id="evt_2", kind="goal", start="00:25:15.0", end="00:25:18.5", team="Team B", player="Player 9"),
    Event(id="evt_3", kind="shot", start="00:40:05.2", end="00:40:06.8", team="Team A", player="Player 3"),
]

@app.get("/")
def read_root():
    return {"Hello": "World"}

@app.get("/api/events", response_model=List[Event])
def get_events(matchId: Optional[str] = None):
    # matchId is not used for now, just returning all mock events
    return mock_events