
def register_and_login(client, name, email):
    client.post(
        "/api/auth/register",
        json={
            "name": name,
            "email": email,
            "password": "Password123!",
        },
    )

    response = client.post(
        "/api/auth/login",
        data={
            "username": email,
            "password": "Password123!",
        },
    )

    assert response.status_code == 200
    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_owner_can_remove_project_member(client):
    owner_headers = register_and_login(
        client, "Owner", "owner_remove@test.com"
    )
    member_headers = register_and_login(
        client, "Member", "member_remove@test.com"
    )

    # Owner creates project
    project_response = client.post(
        "/api/projects",
        json={"name": "Member Removal Project"},
        headers=owner_headers,
    )
    assert project_response.status_code == 201
    project_id = project_response.json()["id"]

    # Owner adds member
    add_response = client.post(
        f"/api/projects/{project_id}/members",
        json={"email": "member_remove@test.com"},
        headers=owner_headers,
    )
    assert add_response.status_code == 201
    member_id = add_response.json()["user_id"]

    # Member cannot remove themselves
    denied_response = client.delete(
        f"/api/projects/{project_id}/members/{member_id}",
        headers=member_headers,
    )
    assert denied_response.status_code == 403

    # Owner removes member
    remove_response = client.delete(
        f"/api/projects/{project_id}/members/{member_id}",
        headers=owner_headers,
    )
    assert remove_response.status_code == 204

    # Removed member can no longer view project
    view_response = client.get(
        f"/api/projects/{project_id}",
        headers=member_headers,
    )
    assert view_response.status_code == 403
