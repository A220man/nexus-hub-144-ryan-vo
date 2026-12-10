from typing import List, Optional
from pydantic import BaseModel, Field


class ProfileSave(BaseModel):
    """Payload for saving profile data via autosave."""
    user_id: str = Field(default="anonymous", description="User identifier; 'anonymous' for opt-in sharing")
    full_name: Optional[str] = None
    email: Optional[str] = None
    experience_years: Optional[str] = None
    education_degree: Optional[str] = None
    certifications: Optional[str] = None
    resume_url: Optional[str] = None
    preferred_locations: Optional[List[str]] = None


class ProfileResponse(BaseModel):
    """Response returned after saving profile."""
    id: int
    user_id: str
    full_name: Optional[str] = None
    email: Optional[str] = None
    experience_years: Optional[str] = None
    education_degree: Optional[str] = None
    certifications: Optional[str] = None
    resume_url: Optional[str] = None
    preferred_locations: List[str] = []
    created_at: Optional[str] = None
    updated_at: Optional[str] = None

    class Config:
        from_attributes = True
