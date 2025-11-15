from typing import Dict, List, Any


def calculate_match_score(project: Dict[str, Any], student: Dict[str, Any]) -> float:
    """
    Calculate a match score between a project and a student.
    Score is between 0 and 1, weighted as:
    70% skillset match, 30% past experience match.
    Requires:
      project["category"] : str
      project["topics"]   : List[str]
    """

    # Step 1 — Category Check (strict gate)
    if project["category"].lower() != student["category"].lower():
        return 0.0

    required_topics = set(project.get("topics", []))
    if not required_topics:
        return 0.0

    # Step 2 — Skillset/Topics Match (student.skills vs project.topics)
    skill_matches = required_topics & set(student.get("skills", []))
    skillset_score = len(skill_matches) / len(required_topics)

    # Step 3 — Past Experience Match (student.past_experience[*].tags vs project.topics)
    past_tags = set()
    for exp in student.get("past_experience", []):
        past_tags.update(exp.get("tags", []))

    experience_matches = past_tags & required_topics
    experience_score = len(experience_matches) / len(required_topics)

    # Step 4 — Weighted Score
    final_score = (0.7 * skillset_score) + (0.3 * experience_score)
    return round(final_score, 3)


def rank_students_for_project(
    project: Dict[str, Any], students: List[Dict[str, Any]]
) -> List[Dict[str, Any]]:
    """
    Sort all students for a given project by their match score.
    Only includes students with category match (score > 0).
    """
    ranked_students = []
    for s in students:
        score = calculate_match_score(project, s)
        if score > 0:
            s_copy = s.copy()
            s_copy["final_match_score"] = score
            ranked_students.append(s_copy)

    return sorted(ranked_students, key=lambda s: s["final_match_score"], reverse=True)

def rank_projects_for_student(
    projects: List[Dict[str, Any]], student: Dict[str, Any]
) -> List[Dict[str, Any]]:
    """
    Sort all projects for a given student by match score.
    Only includes projects where category matches (score > 0).
    """
    ranked_projects = []
    for p in projects:
        score = calculate_match_score(p, student)
        if score > 0:
            p_copy = p.copy()
            p_copy["final_match_score"] = score
            ranked_projects.append(p_copy)

    return sorted(ranked_projects, key=lambda p: p["final_match_score"], reverse=True)
