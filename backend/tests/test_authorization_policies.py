
import pytest
from fastapi import HTTPException

from app.authorization.policy_engine import authorize
from app.models.project import Project
from app.models.project_member import ProjectMember
from app.models.task import Task, TaskStatus
from app.models.user import User
from app.core.security import hash_password


def create_user(db, email):
    user = User(
        name=email.split("@")[0],
        email=email,
        password_hash=hash_password("Password123!"),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def create_project(db, owner_id):
    project = Project(
        name="Test Project",
        description="PBAC test project",
        owner_id=owner_id,
    )
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


def add_member(db, project_id, user_id):
    member = ProjectMember(
        project_id=project_id,
        user_id=user_id,
    )
    db.add(member)
    db.commit()
    return member


def create_task(db, project_id, creator_id, assignee_id=None):
    task = Task(
        project_id=project_id,
        creator_id=creator_id,
        assignee_id=assignee_id,
        title="Test Task",
        description="Task description",
        status=TaskStatus.TODO,
    )
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


def test_project_visibility(db):
    owner = create_user(db, "owner1@test.com")
    member = create_user(db, "member1@test.com")
    outsider = create_user(db, "outsider1@test.com")

    project = create_project(db, owner.id)
    add_member(db, project.id, member.id)

    authorize(owner.id, "view_project", project, db)
    authorize(member.id, "view_project", project, db)

    with pytest.raises(HTTPException) as error:
        authorize(outsider.id, "view_project", project, db)

    assert error.value.status_code == 403


def test_only_owner_can_update_or_delete_project(db):
    owner = create_user(db, "owner2@test.com")
    member = create_user(db, "member2@test.com")

    project = create_project(db, owner.id)
    add_member(db, project.id, member.id)

    authorize(owner.id, "update_project", project, db)
    authorize(owner.id, "delete_project", project, db)

    for action in ["update_project", "delete_project"]:
        with pytest.raises(HTTPException) as error:
            authorize(member.id, action, project, db)

        assert error.value.status_code == 403


def test_only_project_members_can_create_tasks(db):
    owner = create_user(db, "owner3@test.com")
    member = create_user(db, "member3@test.com")
    outsider = create_user(db, "outsider3@test.com")

    project = create_project(db, owner.id)
    add_member(db, project.id, member.id)

    authorize(owner.id, "create_task", project, db)
    authorize(member.id, "create_task", project, db)

    with pytest.raises(HTTPException):
        authorize(outsider.id, "create_task", project, db)


def test_task_update_allowed_for_creator_or_assignee(db):
    owner = create_user(db, "owner4@test.com")
    creator = create_user(db, "creator4@test.com")
    assignee = create_user(db, "assignee4@test.com")
    outsider = create_user(db, "outsider4@test.com")

    project = create_project(db, owner.id)
    task = create_task(db, project.id, creator.id, assignee.id)

    authorize(creator.id, "update_task", task, db)
    authorize(assignee.id, "update_task", task, db)

    with pytest.raises(HTTPException):
        authorize(outsider.id, "update_task", task, db)


def test_only_owner_can_delete_todo_task(db):
    owner = create_user(db, "owner5@test.com")
    creator = create_user(db, "creator5@test.com")

    project = create_project(db, owner.id)
    task = create_task(db, project.id, creator.id)

    authorize(owner.id, "delete_task", task, db)

    with pytest.raises(HTTPException):
        authorize(creator.id, "delete_task", task, db)

    task.status = TaskStatus.IN_PROGRESS
    db.commit()

    with pytest.raises(HTTPException):
        authorize(owner.id, "delete_task", task, db)


def test_task_completion_requires_assignee_and_complete_information(db):
    owner = create_user(db, "owner6@test.com")
    assignee = create_user(db, "assignee6@test.com")

    project = create_project(db, owner.id)

    valid_task = create_task(
        db, project.id, owner.id, assignee.id
    )
    authorize(assignee.id, "complete_task", valid_task, db)

    valid_task.assignee_id = None
    db.commit()

    with pytest.raises(HTTPException):
        authorize(assignee.id, "complete_task", valid_task, db)

    valid_task.assignee_id = assignee.id
    valid_task.description = ""
    db.commit()

    with pytest.raises(HTTPException):
        authorize(assignee.id, "complete_task", valid_task, db)

import pytest
from fastapi import HTTPException

from app.authorization.policy_engine import authorize
from app.models.project import Project
from app.models.project_member import ProjectMember
from app.models.task import Task, TaskStatus
from app.models.user import User
from app.core.security import hash_password


def create_user(db, email):
    user = User(
        name=email.split("@")[0],
        email=email,
        password_hash=hash_password("Password123!"),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def create_project(db, owner_id):
    project = Project(
        name="Test Project",
        description="PBAC test project",
        owner_id=owner_id,
    )
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


def add_member(db, project_id, user_id):
    member = ProjectMember(
        project_id=project_id,
        user_id=user_id,
    )
    db.add(member)
    db.commit()
    return member


def create_task(db, project_id, creator_id, assignee_id=None):
    task = Task(
        project_id=project_id,
        creator_id=creator_id,
        assignee_id=assignee_id,
        title="Test Task",
        description="Task description",
        status=TaskStatus.TODO,
    )
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


def test_project_visibility(db):
    owner = create_user(db, "owner1@test.com")
    member = create_user(db, "member1@test.com")
    outsider = create_user(db, "outsider1@test.com")

    project = create_project(db, owner.id)
    add_member(db, project.id, member.id)

    authorize(owner.id, "view_project", project, db)
    authorize(member.id, "view_project", project, db)

    with pytest.raises(HTTPException) as error:
        authorize(outsider.id, "view_project", project, db)

    assert error.value.status_code == 403


def test_only_owner_can_update_or_delete_project(db):
    owner = create_user(db, "owner2@test.com")
    member = create_user(db, "member2@test.com")

    project = create_project(db, owner.id)
    add_member(db, project.id, member.id)

    authorize(owner.id, "update_project", project, db)
    authorize(owner.id, "delete_project", project, db)

    for action in ["update_project", "delete_project"]:
        with pytest.raises(HTTPException) as error:
            authorize(member.id, action, project, db)

        assert error.value.status_code == 403


def test_only_project_members_can_create_tasks(db):
    owner = create_user(db, "owner3@test.com")
    member = create_user(db, "member3@test.com")
    outsider = create_user(db, "outsider3@test.com")

    project = create_project(db, owner.id)
    add_member(db, project.id, member.id)

    authorize(owner.id, "create_task", project, db)
    authorize(member.id, "create_task", project, db)

    with pytest.raises(HTTPException):
        authorize(outsider.id, "create_task", project, db)


def test_task_update_allowed_for_creator_or_assignee(db):
    owner = create_user(db, "owner4@test.com")
    creator = create_user(db, "creator4@test.com")
    assignee = create_user(db, "assignee4@test.com")
    outsider = create_user(db, "outsider4@test.com")

    project = create_project(db, owner.id)
    task = create_task(db, project.id, creator.id, assignee.id)

    authorize(creator.id, "update_task", task, db)
    authorize(assignee.id, "update_task", task, db)

    with pytest.raises(HTTPException):
        authorize(outsider.id, "update_task", task, db)


def test_only_owner_can_delete_todo_task(db):
    owner = create_user(db, "owner5@test.com")
    creator = create_user(db, "creator5@test.com")

    project = create_project(db, owner.id)
    task = create_task(db, project.id, creator.id)

    authorize(owner.id, "delete_task", task, db)

    with pytest.raises(HTTPException):
        authorize(creator.id, "delete_task", task, db)

    task.status = TaskStatus.IN_PROGRESS
    db.commit()

    with pytest.raises(HTTPException):
        authorize(owner.id, "delete_task", task, db)


def test_task_completion_requires_assignee_and_complete_information(db):
    owner = create_user(db, "owner6@test.com")
    assignee = create_user(db, "assignee6@test.com")

    project = create_project(db, owner.id)

    valid_task = create_task(
        db, project.id, owner.id, assignee.id
    )
    authorize(assignee.id, "complete_task", valid_task, db)

    valid_task.assignee_id = None
    db.commit()

    with pytest.raises(HTTPException):
        authorize(assignee.id, "complete_task", valid_task, db)

    valid_task.assignee_id = assignee.id
    valid_task.description = ""
    db.commit()

    with pytest.raises(HTTPException):
        authorize(assignee.id, "complete_task", valid_task, db)
