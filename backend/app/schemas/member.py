from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr


class MemberCreate(BaseModel):
    email: EmailStr


class MemberResponse(BaseModel):
    id: int
    project_id: int
    user_id: int
    joined_at: datetime

    model_config = ConfigDict(from_attributes=True)
    
    class ProjectMemberListResponse(BaseModel):
        id: int
        project_id: int
        user_id: int
        name: str
        email: EmailStr
        joined_at: datetime