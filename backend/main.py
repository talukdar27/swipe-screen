from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator
from typing import List, Dict, Any, Optional, Set

from ai_rec import rank_students_for_project, rank_projects_for_student
from demo_data import STUDENTS, PROJECTS

app = FastAPI(title="Student-Project Matching API", version="1.3.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # tighten for prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --------- Schemas ---------

class Project(BaseModel):
    category: str
    topics: List[str]

    @field_validator("topics")
    @classmethod
    def ensure_topics_non_empty(cls, v: List[str]):
        if not isinstance(v, list) or len(v) == 0:
            raise ValueError("Field 'topics' must be a non-empty list of strings.")
        if not all(isinstance(t, str) and t.strip() for t in v):
            raise ValueError("All 'topics' entries must be non-empty strings.")
        return v


class PastExperience(BaseModel):
    type: str
    tags: List[str]


class Student(BaseModel):
    student_id: int
    category: str
    skills: List[str]
    past_experience: List[PastExperience]


class MatchRequest(BaseModel):
    project: Project
    students: List[Student]
    # No threshold (you asked to show everything, sorted)
    max_results: Optional[int] = None   # optional page size
    offset: Optional[int] = 0           # optional start index
    exclude_student_ids: Optional[List[int]] = None  # swiped/seen


# --------- Routes ---------

@app.get("/")
def root():
    return {"message": "API running. Visit /docs for Swagger UI."}

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/rank-students")
def rank_students(request: MatchRequest) -> List[Dict[str, Any]]:
    project_dict = request.project.model_dump()
    students_dicts = [s.model_dump() for s in request.students]

    # Exclude already swiped/seen
    exclude: Set[int] = set(request.exclude_student_ids or [])
    pool = [s for s in students_dicts if s.get("student_id") not in exclude]

    # Rank
    ranked = rank_students_for_project(project_dict, pool)

    # Add percent field for UI (0–100, rounded)
    for s in ranked:
        s["final_match_percent"] = round(s["final_match_score"] * 100)

    # Simple paging
    start = max(request.offset or 0, 0)
    end = start + request.max_results if request.max_results is not None else None
    return ranked[start:end]

@app.get("/demo/students")
def demo_students():
    return STUDENTS

@app.get("/demo/projects")
def demo_projects():
    return PROJECTS

@app.get("/demo/rank-students")
def demo_rank_students(
    project_id: int = Query(..., description="Project ID from /demo/projects"),
    max_results: Optional[int] = None,
    offset: Optional[int] = 0,
    exclude_student_ids: Optional[str] = Query(None, description="Comma-separated student IDs"),
):
    proj = next((p for p in PROJECTS if p["project_id"] == project_id), None)
    if not proj:
        raise HTTPException(status_code=404, detail="Project not found")

    exclude = set()
    if exclude_student_ids:
        exclude = set(int(x) for x in exclude_student_ids.split(",") if x.strip())

    pool = [s for s in STUDENTS if s["student_id"] not in exclude]
    ranked = rank_students_for_project(proj, pool)
    for s in ranked:
        s["final_match_percent"] = round(s["final_match_score"] * 100)

    start = max(offset or 0, 0)
    end = start + max_results if max_results is not None else None
    return ranked[start:end]

@app.get("/demo/rank-projects")
def demo_rank_projects(
    student_id: int = Query(..., description="Student ID from /demo/students"),
    max_results: Optional[int] = None,
    offset: Optional[int] = 0,
    exclude_project_ids: Optional[str] = Query(None, description="Comma-separated project IDs"),
):
    student = next((s for s in STUDENTS if s["student_id"] == student_id), None)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")

    exclude = set()
    if exclude_project_ids:
        exclude = set(int(x) for x in exclude_project_ids.split(",") if x.strip())

    pool = [p for p in PROJECTS if p["project_id"] not in exclude]
    ranked = rank_projects_for_student(pool, student)
    for p in ranked:
        p["final_match_percent"] = round(p["final_match_score"] * 100)

    start = max(offset or 0, 0)
    end = start + max_results if max_results is not None else None
    return ranked[start:end]

