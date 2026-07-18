import hashlib
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.models import User, Role
from app.schemas.schemas import UserCreate, UserLogin, UserResponse, UserBase

router = APIRouter(prefix="/auth", tags=["Authentication"])


def get_password_hash(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()


@router.post("/signup", response_model=UserResponse)
def signup(user_in: UserCreate, db: Session = Depends(get_db)):
    # Check if user already exists
    user = db.query(User).filter(User.email == user_in.email).first()
    if user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists."
        )

    # Find or create role
    role = db.query(Role).filter(Role.name == user_in.role_name).first()
    if not role:
        role = Role(name=user_in.role_name)
        db.add(role)
        db.commit()
        db.refresh(role)

    # Hash the password
    hashed_pwd = get_password_hash(user_in.password)

    new_user = User(
        email=user_in.email,
        password_hash=hashed_pwd,
        full_name=user_in.full_name,
        role_id=role.id,
        department=user_in.department,
        semester=user_in.semester,
        skills=user_in.skills,
        interests=user_in.interests,
        career_goal=user_in.career_goal
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # Attach role_name for response serialization
    new_user.role_name = role.name
    return new_user


@router.post("/login", response_model=UserResponse)
def login(credentials: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == credentials.email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password."
        )

    hashed_input = get_password_hash(credentials.password)
    if user.password_hash != hashed_input:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password."
        )

    user.role_name = user.role.name
    return user


@router.get("/profile/{user_id}", response_model=UserResponse)
def get_profile(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User profile not found."
        )
    user.role_name = user.role.name
    return user


@router.put("/profile/{user_id}", response_model=UserResponse)
def update_profile(user_id: int, profile_update: UserBase, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found."
        )

    # Update fields
    user.full_name = profile_update.full_name
    user.department = profile_update.department
    user.semester = profile_update.semester
    user.skills = profile_update.skills
    user.interests = profile_update.interests
    user.career_goal = profile_update.career_goal

    db.commit()
    db.refresh(user)
    user.role_name = user.role.name
    return user
