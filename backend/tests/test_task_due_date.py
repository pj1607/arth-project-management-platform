
def test_task_due_date_create_and_update(client):
    # Register a user
    register_response = client.post(
        "/api/auth/register",
        json={
            "name": "Due Date Tester",
            "email": "due_date@test.com",
            "password": "Password123!",
        },
    )
    assert register_response.status_code == 201

    # Login
    login_response = client.post(
        "/api/auth/login",
        data={
            "username": "due_date@test.com",
            "password": "Password123!",
        },
    )
    assert login_response.status_code == 200

    token = login_response.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Create project
    project_response = client.post(
        "/api/projects",
        json={"name": "Due Date Project"},
        headers=headers,
    )
    assert project_response.status_code == 201
    project_id = project_response.json()["id"]

    # Create task with due date
    task_response = client.post(
        f"/api/projects/{project_id}/tasks",
        json={
            "title": "Complete API testing",
            "description": "Test task due date functionality",
            "due_date": "2026-12-15",
        },
        headers=headers,
    )
    assert task_response.status_code == 201
    task = task_response.json()

    assert task["due_date"] == "2026-12-15"

    # Update task due date
    update_response = client.patch(
        f"/api/tasks/{task['id']}",
        json={"due_date": "2026-12-20"},
        headers=headers,
    )
    assert update_response.status_code == 200
    assert update_response.json()["due_date"] == "2026-12-20"
