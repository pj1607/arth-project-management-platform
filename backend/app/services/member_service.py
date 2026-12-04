from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.authorization.policy_engine import authorize
from app.models.project import Project
from app.models.project_member import ProjectMember
from app.models.user import User


def add_project_member(
    db: Session,
    requester: User,
    project_id: int,
    email: str,
) -> ProjectMember:
    project = db.get(Project, project_id)

    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    authorize(
        user_id=requester.id,
        action="add_project_member",
        resource=project,
        db=db,
    )

    user = db.scalar(
        select(User).where(User.email == email.lower())
    )

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    if user.id == project.owner_id:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Project owner is already part of the project",
        )

    existing_member = db.scalar(
        select(ProjectMember).where(
            ProjectMember.project_id == project_id,
            ProjectMember.user_id == user.id,
        )
    )

    if existing_member:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="User is already a project member",
        )

    member = ProjectMember(
        project_id=project_id,
        user_id=user.id,
    )

    db.add(member)
    db.commit()
    db.refresh(member)

    return member

def remove_project_member(
    db: Session,
    requester: User,
    project_id: int,
    user_id: int,
) -> None:
    project = db.get(Project, project_id)

    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    authorize(
        user_id=requester.id,
        action="remove_project_member",
        resource=project,
        db=db,
    )

    if user_id == project.owner_id:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Project owner cannot be removed",
        )

    member = db.scalar(
        select(ProjectMember).where(
            ProjectMember.project_id == project_id,
            ProjectMember.user_id == user_id,
        )
    )

    if not member:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project member not found",
        )

    db.delete(member)
    db.commit()
    
def list_project_members(
    db: Session,
    requester: User,
    project_id: int,
) -> list[dict]:
    project = db.get(Project, project_id)

    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project not found",
        )

    authorize(
        user_id=requester.id,
        action="view_project",
        resource=project,
        db=db,
    )

    statement = (
        select(ProjectMember, User)
        .join(User, User.id == ProjectMember.user_id)
        .where(ProjectMember.project_id == project_id)
        .order_by(ProjectMember.joined_at.asc())
    )

    rows = db.execute(statement).all()

    return [
        {
            "id": member.id,
            "project_id": member.project_id,
            "user_id": user.id,
            "name": user.name,
            "email": user.email,
            "joined_at": member.joined_at,
        }
        for member, user in rows
    ]