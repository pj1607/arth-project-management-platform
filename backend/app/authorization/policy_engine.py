from fastapi import HTTPException, status
from sqlalchemy.orm import Session


from app.authorization.project_policies import (
    can_view_project,
    can_update_project,
    can_delete_project,
    can_create_task,
    can_add_project_member,
     can_remove_project_member,
)

from app.authorization.task_policies import (
    can_update_task,
    can_delete_task,
    can_complete_task,
)

from app.models.project import Project
from app.models.task import Task


def authorize(
    user_id: int,
    action: str,
    resource: Project | Task,
    db: Session,
) -> None:

    allowed = False

    if action == "view_project" and isinstance(resource, Project):
        allowed = can_view_project(user_id, resource, db)

    elif action == "update_project" and isinstance(resource, Project):
        allowed = can_update_project(user_id, resource)

    elif action == "delete_project" and isinstance(resource, Project):
        allowed = can_delete_project(user_id, resource)

    elif action == "create_task" and isinstance(resource, Project):
        allowed = can_create_task(user_id, resource, db)

    elif action == "update_task" and isinstance(resource, Task):
        allowed = can_update_task(user_id, resource)

    elif action == "delete_task" and isinstance(resource, Task):
        allowed = can_delete_task(user_id, resource, db)

    elif action == "complete_task" and isinstance(resource, Task):
        allowed = can_complete_task(user_id, resource)
    elif action == "add_project_member" and isinstance(resource, Project):
        allowed = can_add_project_member(user_id, resource)
    elif action == "remove_project_member" and isinstance(resource, Project):
        allowed = can_remove_project_member(user_id, resource)

    if not allowed:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"Permission denied: cannot perform '{action}'",
        )