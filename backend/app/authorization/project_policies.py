from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.project import Project
from app.models.project_member import ProjectMember


def is_project_member(
    user_id: int,
    project: Project,
    db: Session,
) -> bool:
    # Project owner is also allowed.
    if project.owner_id == user_id:
        return True

    membership = db.scalar(
        select(ProjectMember).where(
            ProjectMember.project_id == project.id,
            ProjectMember.user_id == user_id,
        )
    )

    return membership is not None


def can_view_project(
    user_id: int,
    project: Project,
    db: Session,
) -> bool:
    return is_project_member(user_id, project, db)


def can_update_project(
    user_id: int,
    project: Project,
) -> bool:
    return project.owner_id == user_id


def can_delete_project(
    user_id: int,
    project: Project,
) -> bool:
    return project.owner_id == user_id


def can_create_task(
    user_id: int,
    project: Project,
    db: Session,
) -> bool:
    return is_project_member(user_id, project, db)


def can_add_project_member(
    user_id: int,
    project: Project,
) -> bool:
    return project.owner_id == user_id

def can_remove_project_member(user_id, project):
    return project.owner_id == user_id