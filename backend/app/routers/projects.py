from fastapi import APIRouter, Depends, Response, status
from sqlalchemy.orm import Session


from app.core.dependencies import get_current_user
from app.database.connection import get_db
from app.models.user import User
from app.schemas.project import (
    ProjectCreate,
    ProjectResponse,
    ProjectUpdate,
)
from app.schemas.member import (
    MemberCreate,
    MemberResponse,
    ProjectMemberListResponse,
)
from app.services.project_service import (
    create_project,
    list_projects,
    get_project,
    update_project,
    delete_project,
)
from app.services.member_service import (
    add_project_member,
    remove_project_member,
    list_project_members,
)


router = APIRouter(
    prefix="/api/projects",
    tags=["Projects"],
)


@router.post(
    "",
    response_model=ProjectResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_new_project(
    data: ProjectCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_project(db, current_user, data)


@router.get("", response_model=list[ProjectResponse])
def get_all_projects(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return list_projects(db, current_user)


@router.get("/{project_id}", response_model=ProjectResponse)
def get_project_details(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_project(db, current_user, project_id)


@router.patch("/{project_id}", response_model=ProjectResponse)
def update_existing_project(
    project_id: int,
    data: ProjectUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return update_project(db, current_user, project_id, data)


@router.delete("/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_existing_project(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    delete_project(db, current_user, project_id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)

@router.get(
    "/{project_id}/members",
    response_model=list[ProjectMemberListResponse],
)
def get_project_members(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return list_project_members(
        db,
        current_user,
        project_id,
    )

@router.post(
    "/{project_id}/members",
    response_model=MemberResponse,
    status_code=status.HTTP_201_CREATED,
)
def add_member(
    project_id: int,
    data: MemberCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return add_project_member(
        db,
        current_user,
        project_id,
        str(data.email).lower(),
    )

@router.delete(
    "/{project_id}/members/{user_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def remove_member(
    project_id: int,
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    remove_project_member(
        db,
        current_user,
        project_id,
        user_id,
    )
    return Response(status_code=status.HTTP_204_NO_CONTENT)