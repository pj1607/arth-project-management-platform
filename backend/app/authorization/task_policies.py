
from sqlalchemy.orm import Session

from app.models.project import Project
from app.models.task import Task, TaskStatus


def can_update_task(
    user_id: int,
    task: Task,
) -> bool:
    return (
        task.creator_id == user_id
        or task.assignee_id == user_id
    )


def can_delete_task(
    user_id: int,
    task: Task,
    db: Session,
) -> bool:

    project = db.get(Project, task.project_id)

    print("========== DELETE DEBUG ==========")
    print("Logged-in user ID:", user_id)
    print("Project owner ID:", project.owner_id if project else None)
    print("Task creator ID:", task.creator_id)
    print("Task status:", task.status)
    print("==================================")

    if not project:
        return False

    if task.status != TaskStatus.TODO:
        return False

    return project.owner_id == user_id


def can_complete_task(
    user_id: int,
    task: Task,
) -> bool:
    return (
        task.assignee_id == user_id
        and bool(task.title and task.title.strip())
        and bool(task.description and task.description.strip())
    )
