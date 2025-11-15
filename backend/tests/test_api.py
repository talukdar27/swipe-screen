from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"

def test_bad_project_missing_topics_422():
    payload = {
        "project": {
            "category": "coding"
            # topics missing -> 422 by design
        },
        "students": []
    }
    r = client.post("/rank-students", json=payload)
    assert r.status_code == 422
    assert "topics" in str(r.json()).lower()

def test_rank_students_happy_path_and_percent_and_paging():
    payload = {
        "project": {
            "category": "coding",
            "topics": ["React", "TypeScript", "Tailwind CSS", "REST APIs"]
        },
        "students": [
            {
                "student_id": 123,
                "category": "coding",
                "skills": ["React", "JavaScript", "Tailwind CSS", "GraphQL", "Node.js"],
                "past_experience": [
                    {"type": "project", "tags": ["React", "Tailwind CSS", "Firebase"]},
                    {"type": "job", "tags": ["JavaScript", "REST APIs", "Express.js"]}
                ]
            },
            {
                "student_id": 456,
                "category": "design",
                "skills": ["Figma", "Illustrator"],
                "past_experience": [{"type": "project", "tags": ["UI/UX", "Prototyping"]}]
            }
        ],
        "max_results": 10,
        "offset": 0,
        "exclude_student_ids": []
    }
    r = client.post("/rank-students", json=payload)
    assert r.status_code == 200
    data = r.json()
    # only category-matching students included
    assert len(data) == 1
    s = data[0]
    assert s["student_id"] == 123
    assert "final_match_score" in s
    assert "final_match_percent" in s
    # our canonical example score is 0.575 -> ~57 percent after rounding
    assert s["final_match_percent"] == 57

def test_exclude_ids_and_offset():
    payload = {
        "project": {
            "category": "coding",
            "topics": ["React", "TypeScript"]
        },
        "students": [
            {"student_id": 1, "category": "coding", "skills": ["React"], "past_experience": []},
            {"student_id": 2, "category": "coding", "skills": ["React", "TypeScript"], "past_experience": []},
            {"student_id": 3, "category": "coding", "skills": [], "past_experience": []},
        ],
        "exclude_student_ids": [2],  # hide #2 even if highest score
        "offset": 0,
        "max_results": 10
    }
    r = client.post("/rank-students", json=payload)
    assert r.status_code == 200
    data = r.json()
    # student 2 excluded
    ids = [d["student_id"] for d in data]
    assert 2 not in ids
    # ensure remaining are sorted (1 should outrank 3 given some skills)
    assert ids[0] == 1
