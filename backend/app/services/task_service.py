from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.authorization.policy_engine import authorize
from app.models.project import Project
from app.models.project_member import ProjectMember
from app.models.task import Task, TaskPriority, TaskStatus
from app.models.user import User
from app.schemas.task import TaskCreate, TaskUpdate


def validate_assignee(
    db: Session,
    project: Project,
    assignee_id: int | None
) -> None:
    if assignee_id is None:
        return

    assignee = db.get(User, assignee_id)

    if assignee is None:
        raise HTTPException(status_code=404, detail="Assignee not found")

    if assignee_id == project.owner_id:
        return

    membership = db.scalar(
        select(ProjectMember).where(
            ProjectMember.project_id == project.id,
            ProjectMember.user_id == assignee_id
        )
    )

    if membership is None:
        raise HTTPException(
            status_code=400,
            detail="Assignee must be a member of this project"
        )


def create_task(
    db: Session,
    user: User,
    project_id: int,
    data: TaskCreate
) -> Task:
    project = db.get(Project, project_id)

    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")

    authorize(user.id, "create_task", project, db)

    validate_assignee(db, project, data.assignee_id)

    task = Task(
        project_id=project.id,
        creator_id=user.id,
        assignee_id=data.assignee_id,
        title=data.title,
        description=data.description,
        priority=data.priority,
        due_date=data.due_date,
    )

    db.add(task)
    db.commit()
    db.refresh(task)

    return task


def list_project_tasks(
    db: Session,
    user: User,
    project_id: int,
    search: str | None = None,
    status: TaskStatus | None = None,
    priority: TaskPriority | None = None,
    skip: int = 0,
    limit: int = 10
) -> list[Task]:
    project = db.get(Project, project_id)

    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")

    authorize(user.id, "view_project", project, db)

    query = select(Task).where(Task.project_id == project_id)

    if search:
        query = query.where(
            Task.title.ilike(f"%{search}%")
            | Task.description.ilike(f"%{search}%")
        )

    if status:
        query = query.where(Task.status == status)

    if priority:
        query = query.where(Task.priority == priority)

    query = query.order_by(Task.created_at.desc())
    query = query.offset(skip).limit(limit)

    return list(db.scalars(query).all())


def get_task(db: Session, user: User, task_id: int) -> Task:
    task = db.get(Task, task_id)

    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    project = db.get(Project, task.project_id)

    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")

    authorize(user.id, "view_project", project, db)

    return task


def update_task(
    db: Session,
    user: User,
    task_id: int,
    data: TaskUpdate
) -> Task:
    task = db.get(Task, task_id)

    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    authorize(user.id, "update_task", task, db)

    project = db.get(Project, task.project_id)

    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")

    update_data = data.model_dump(exclude_unset=True)
    if update_data.get("status") == TaskStatus.COMPLETED:
        authorize(user.id, "complete_task", task, db)

    if "assignee_id" in update_data:
        validate_assignee(db, project, update_data["assignee_id"])

    for field, value in update_data.items():
        setattr(task, field, value)

    db.commit()
    db.refresh(task)

    return task


def delete_task(db: Session, user: User, task_id: int) -> None:
    task = db.get(Task, task_id)

    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    authorize(user.id, "delete_task", task, db)

    db.delete(task)
    db.commit()


def complete_task(db: Session, user: User, task_id: int) -> Task:
    task = db.get(Task, task_id)

    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    authorize(user.id, "complete_task", task, db)

    task.status = TaskStatus.COMPLETED

    db.commit()
    db.refresh(task)

    return task