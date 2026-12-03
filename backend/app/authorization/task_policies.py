from sqlalchemy import select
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
    if task.status != TaskStatus.TODO:
        return False

    project = db.scalar(
        select(Project).where(Project.id == task.project_id)
    )

    if not project:
        return False

    return project.owner_id == user_id


def can_complete_task(user_id, task):
    return (
        task.assignee_id == user_id
        and bool(task.title.strip())
        and bool(task.description and task.description.strip())
    )