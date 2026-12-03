from fastapi import HTTPException, status
from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from app.authorization.policy_engine import authorize
from app.models.project import Project
from app.models.project_member import ProjectMember
from app.models.user import User
from app.schemas.project import ProjectCreate, ProjectUpdate


def create_project(
    db: Session,
    user: User,
    data: ProjectCreate,
) -> Project:
    project = Project(
        name=data.name,
        description=data.description,
        owner_id=user.id,
    )

    db.add(project)
    db.commit()
    db.refresh(project)

    return project


def list_projects(
    db: Session,
    user: User,
) -> list[Project]:
    statement = (
        select(Project)
        .outerjoin(
            ProjectMember,
            ProjectMember.project_id == Project.id,
        )
        .where(
            or_(
                Project.owner_id == user.id,
                ProjectMember.user_id == user.id,
            )
        )
        .distinct()
        .order_by(Project.created_at.desc())
    )

    return list(db.scalars(statement).all())


def get_project(
    db: Session,
    user: User,
    project_id: int,
) -> Project:
    project = db.get(Project, project_id)

    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    authorize(
        user_id=user.id,
        action="view_project",
        resource=project,
        db=db,
    )

    return project


def update_project(
    db: Session,
    user: User,
    project_id: int,
    data: ProjectUpdate,
) -> Project:
    project = db.get(Project, project_id)

    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    authorize(
        user_id=user.id,
        action="update_project",
        resource=project,
        db=db,
    )

    update_data = data.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(project, field, value)

    db.commit()
    db.refresh(project)

    return project


def delete_project(
    db: Session,
    user: User,
    project_id: int,
) -> None:
    project = db.get(Project, project_id)

    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    authorize(
        user_id=user.id,
        action="delete_project",
        resource=project,
        db=db,
    )

    db.delete(project)
    db.commit()