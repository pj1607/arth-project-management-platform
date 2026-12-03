from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session

from app.models.project import Project
from app.models.project_member import ProjectMember
from app.models.task import Task, TaskStatus
from app.models.user import User


def get_dashboard_stats(db: Session, user: User) -> dict:
    # Projects the user owns or belongs to
    visible_projects = (
        select(Project.id)
        .outerjoin(
            ProjectMember,
            ProjectMember.project_id == Project.id
        )
        .where(
            or_(
                Project.owner_id == user.id,
                ProjectMember.user_id == user.id
            )
        )
        .distinct()
        .subquery()
    )

    total_projects = db.scalar(
        select(func.count()).select_from(visible_projects)
    ) or 0

    total_tasks = db.scalar(
        select(func.count(Task.id)).where(
            Task.project_id.in_(select(visible_projects.c.id))
        )
    ) or 0

    completed_tasks = db.scalar(
        select(func.count(Task.id)).where(
            Task.project_id.in_(select(visible_projects.c.id)),
            Task.status == TaskStatus.COMPLETED
        )
    ) or 0

    active_projects = db.scalar(
        select(func.count(func.distinct(Task.project_id))).where(
            Task.project_id.in_(select(visible_projects.c.id)),
            Task.status != TaskStatus.COMPLETED
        )
    ) or 0

    pending_tasks = total_tasks - completed_tasks

    return {
        "total_projects": total_projects,
        "active_projects": active_projects,
        "total_tasks": total_tasks,
        "completed_tasks": completed_tasks,
        "pending_tasks": pending_tasks
    }