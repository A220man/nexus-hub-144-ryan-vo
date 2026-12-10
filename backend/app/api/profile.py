from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Any

from backend.app.core.database import get_db
from backend.app.models.job import Profile
from backend.app.schemas.profile import ProfileSave, ProfileResponse

router = APIRouter(prefix="/api", tags=["profile"])


@router.post("/profile/save", response_model=ProfileResponse)
def save_profile(
    payload: ProfileSave,
    db: Session = Depends(get_db),
):
    """Unified autosave for profile sections."""
    user_id = payload.user_id or "anonymous"

    existing = db.query(Profile).filter(Profile.user_id == user_id).first()
    if existing:
        for field, value in payload.model_dump(exclude_unset=True).items():
            setattr(existing, field, value)
        existing.updated_at = datetime.now(timezone.utc)
        db.add(existing)
    else:
        existing = Profile(
            user_id=user_id,
            **payload.model_dump(exclude_unset=True),
        )
        db.add(existing)

    db.commit()
    db.refresh(existing)
    return ProfileResponse.model_validate(existing)
