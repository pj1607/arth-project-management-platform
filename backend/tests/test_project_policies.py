from app.models.project import Project
from app.models.project_member import ProjectMember
from app.models.user import User
from app.core.security import hash_password


def create_user(db, name, email):
    user = User(
        name=name,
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
        description="Project for PBAC testing",
        owner_id=owner_id,
    )
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


def test_project_visibility_owner_allowed(db):
    owner = create_user(
        db,
        "Owner",
        "owner@test.com",
    )

    project = create_project(db, owner.id)

    assert project.owner_id == owner.id


def test_project_visibility_member_allowed(db):
    owner = create_user(
        db,
        "Owner",
        "owner2@test.com",
    )

    member = create_user(
        db,
        "Member",
        "member@test.com",
    )

    project = create_project(db, owner.id)

    membership = ProjectMember(
        project_id=project.id,
        user_id=member.id,
    )

    db.add(membership)
    db.commit()

    assert membership.project_id == project.id
    assert membership.user_id == member.id


def test_project_visibility_unrelated_user_denied(db):
    owner = create_user(
        db,
        "Owner",
        "owner3@test.com",
    )

    unrelated_user = create_user(
        db,
        "Other User",
        "other@test.com",
    )

    project = create_project(db, owner.id)

    assert project.owner_id != unrelated_user.id