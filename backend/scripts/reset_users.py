"""One-time cleanup script to wipe all user data while preserving reference catalogs.

Deletes rows from user-related database tables in safe foreign-key order (when
PostgreSQL is reachable) and clears the temporary file-backed auth store used
by the OTP auth endpoints. Catalog tables (`skill`, `jobrole`) are preserved.
"""
import json
import sys
import tempfile
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from sqlalchemy import inspect, text

AUTH_STORE_PATH = Path(tempfile.gettempdir()) / "skillforge_auth_store.json"

# User tables ordered child-first for safe foreign-key deletion.
# Includes optional tables referenced by future migrations if they exist.
USER_TABLES_IN_ORDER = [
    "submissions",
    "assessments",
    "studentskill",
    "student_skills",
    "academic_records",
    "activity_logs",
    "interviews",
    "otp_codes",
    "student",
    "students",
]

# Reference/catalog tables that must NEVER be deleted.
PRESERVED_TABLES = [
    "problems",
    "skill",
    "skills",
    "jobrole",
    "job_roles",
]


def reset_postgres() -> None:
    try:
        from app.db.session import SessionLocal, engine
        from app.models.student import Student
        from app.models.skill import Skill, StudentSkill
        from app.models.career import JobRole

        inspector = inspect(engine)
        existing_tables = set(inspector.get_table_names())
    except Exception as exc:
        print(f"[DB] Skipping PostgreSQL cleanup (unavailable): {exc}")
        return

    db = SessionLocal()
    try:
        # Delete user-related rows in safe FK order
        for table_name in USER_TABLES_IN_ORDER:
            if table_name in existing_tables:
                result = db.execute(text(f'DELETE FROM "{table_name}"'))
                print(f"[DB] Deleted {result.rowcount} rows from '{table_name}'")

        db.commit()

        # Report remaining row counts
        student_count = db.query(Student).count() if "student" in existing_tables else 0
        student_skill_count = (
            db.query(StudentSkill).count() if "studentskill" in existing_tables else 0
        )
        skill_count = db.query(Skill).count() if "skill" in existing_tables else 0
        job_role_count = db.query(JobRole).count() if "jobrole" in existing_tables else 0

        print(f"[DB] Remaining counts:")
        print(f"  students: {student_count}")
        print(f"  student_skills: {student_skill_count}")
        print(f"  skills (catalog preserved): {skill_count}")
        print(f"  job_roles (catalog preserved): {job_role_count}")

        for table_name in PRESERVED_TABLES:
            if table_name in existing_tables and table_name not in ("skill", "jobrole"):
                count = db.execute(text(f'SELECT COUNT(*) FROM "{table_name}"')).scalar()
                print(f"  {table_name} (preserved): {count}")
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


def reset_auth_store() -> None:
    empty_store = {
        "otp_store": {},
        "temp_token_store": {},
        "students_db": {},
    }
    if AUTH_STORE_PATH.exists():
        try:
            existing = json.loads(AUTH_STORE_PATH.read_text(encoding="utf-8"))
            prev_users = len(existing.get("students_db", {}))
            prev_otps = len(existing.get("otp_store", {}))
            print(
                f"[AuthStore] Clearing {prev_users} users and {prev_otps} OTPs "
                f"from {AUTH_STORE_PATH}"
            )
        except Exception as exc:
            print(f"[AuthStore] Resetting unreadable store ({exc})")
    AUTH_STORE_PATH.write_text(json.dumps(empty_store), encoding="utf-8")
    print("[AuthStore] students_db: 0")


if __name__ == "__main__":
    reset_postgres()
    reset_auth_store()
    print("User reset complete.")
