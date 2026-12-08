from fastapi import FastAPI, UploadFile, File, HTTPException
from pathlib import Path
import shutil
from pydantic import BaseModel, Field

app = FastAPI(
    title="ScoutVision API",
    description="Initial API (0)",
    version="1.0.0"
)


TEMP_DIR = Path("temp")
TEMP_DIR.mkdir(exist_ok=True)


# matchdata class made for user input (POST)
class MatchData(BaseModel):
    team: str = Field(min_length=2, max_length=30)
    number: int = Field(gt = 0, lt = 100)
    position: str = Field(min_length=2, max_length=30)

@app.post('/videos/upload')
def upload_video(video: UploadFile = File(...)):
    if not video.filename.lower().endswith(".mp4", ".avi", ".mov"):
        raise HTTPException(status_code = 400, detaiL = "Unsupported video format")
    
    file_path = TEMP_DIR / Path(video.filename).name

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(video.file, buffer)

        return {
            "message": "Video uploaded successfully",
            "filename": video.filename,
            "saved_to": str(file_path)
        }

# home page 
@app.get('/home')
def home():
    return {
        "message": "Welcome to ScoutVision",
        "API Status" : "running!"}

# user input (team, number and position)
@app.post("/matches")
def matches (match: MatchData):

    return {"message": "Match received successfully",
            "team": match.team,
            "number": match.number,
            "position": match.position}
