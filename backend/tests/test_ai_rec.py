import math
from ai_rec import calculate_match_score, rank_students_for_project

def test_perfect_match():
    project = {"category": "coding", "topics": ["React", "TypeScript"]}
    student = {
        "category": "coding",
        "skills": ["React", "TypeScript", "Other"],
        "past_experience": [{"type": "proj", "tags": ["React", "TypeScript"]}],
    }
    score = calculate_match_score(project, student)
    assert math.isclose(score, 1.0, rel_tol=1e-9)

def test_category_mismatch_returns_zero():
    project = {"category": "coding", "topics": ["React"]}
    student = {"category": "design", "skills": ["React"], "past_experience": []}
    assert calculate_match_score(project, student) == 0.0

def test_partial_overlap_matches_example_from_spec():
    project = {
        "category": "coding",
        "topics": ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
    }
    student = {
        "category": "coding",
        "skills": ["React", "JavaScript", "Tailwind CSS", "GraphQL", "Node.js"],
        "past_experience": [
            {"type": "project", "tags": ["React", "Tailwind CSS", "Firebase"]},
            {"type": "job", "tags": ["JavaScript", "REST APIs", "Express.js"]},
        ],
    }
    # Skill matches: 2/4 = 0.5; Experience matches: 3/4 = 0.75
    # Final = 0.7*0.5 + 0.3*0.75 = 0.35 + 0.225 = 0.575 (rounded 3dp still 0.575)
    score = calculate_match_score(project, student)
    assert math.isclose(score, 0.575, rel_tol=1e-9)

def test_no_topics_in_project_yields_zero():
    project = {"category": "coding", "topics": []}
    student = {"category": "coding", "skills": ["React"], "past_experience": []}
    assert calculate_match_score(project, student) == 0.0

def test_ranking_sorts_descending_and_adds_scores():
    project = {"category": "coding", "topics": ["React", "TypeScript"]}
    students = [
        {
            "student_id": 1,
            "category": "coding",
            "skills": ["React"],
            "past_experience": [],
        },  # 1/2 skills; 0/2 exp -> 0.7*0.5 + 0 = 0.35
        {
            "student_id": 2,
            "category": "coding",
            "skills": ["React", "TypeScript"],
            "past_experience": [],
        },  # 2/2 skills; 0/2 exp -> 0.7*1.0 + 0 = 0.7
    ]
    ranked = rank_students_for_project(project, students)
    assert [s["student_id"] for s in ranked] == [2, 1]
    assert ranked[0]["final_match_score"] >= ranked[1]["final_match_score"]
    assert "final_match_score" in ranked[0]
