from datetime import datetime, timezone
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    JSON,
    DateTime,
    ForeignKey,
)
from sqlalchemy.orm import relationship
from app.db.base_class import Base


class Problem(Base):
    __tablename__ = "problems"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(160), unique=True, index=True, nullable=False)
    title = Column(String(200), nullable=False)
    difficulty = Column(String(20), index=True, nullable=False)  # Easy, Medium, Hard
    category = Column(String(100), index=True, nullable=False)
    tags = Column(JSON, nullable=False, default=list)
    description = Column(Text, nullable=False)
    constraints = Column(JSON, nullable=False, default=list)
    examples = Column(JSON, nullable=False, default=list)
    starter_code = Column(JSON, nullable=False, default=dict)  # {"python": ..., "javascript": ..., "java": ...}
    test_cases = Column(JSON, nullable=False, default=list)
    time_limit_ms = Column(Integer, nullable=False, default=2000)
    memory_limit_mb = Column(Integer, nullable=False, default=256)
    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    submissions = relationship("Submission", back_populates="problem")


class Submission(Base):
    __tablename__ = "submissions"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("student.id", ondelete="CASCADE"), index=True, nullable=False)
    problem_id = Column(Integer, ForeignKey("problems.id", ondelete="CASCADE"), index=True, nullable=False)
    language = Column(String(32), nullable=False)
    code = Column(Text, nullable=False)
    status = Column(String(40), nullable=False)  # Accepted, Wrong Answer, Runtime Error, Time Limit Exceeded
    passed_cases = Column(Integer, nullable=False, default=0)
    total_cases = Column(Integer, nullable=False, default=0)
    runtime_ms = Column(Integer, nullable=True)
    memory_kb = Column(Integer, nullable=True)
    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    problem = relationship("Problem", back_populates="submissions")
