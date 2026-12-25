from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

from app.api.endpoints.auth import otp_store, students_db, _save_store


def test_send_and_verify_otp():
    test_email = "test.student@skillforge.ai"

    # Ensure clean state for this test email
    students_db.pop(test_email, None)
    otp_store.pop(test_email, None)
    _save_store()

    try:
        # 1. Send OTP
        response = client.post("/api/v1/auth/send-otp", json={"email": test_email})
        assert response.status_code == 200
        data = response.json()
        assert data["success"] is True
        assert data["message"] == "OTP sent to your email"
        assert "dev_otp" not in data

        # Get generated OTP directly from internal store for testing
        dev_otp = otp_store[test_email]["otp"]

        # 2. Verify OTP for new user -> returns temp_token for onboarding
        verify_res = client.post("/api/v1/auth/verify-otp", json={"email": test_email, "otp": dev_otp})
        assert verify_res.status_code == 200
        verify_data = verify_res.json()
        assert verify_data["registered"] is False
        assert verify_data["temp_token"]
        assert verify_data["email"] == test_email

        # 3. Complete onboarding -> returns full access_token
        onboarding_res = client.post(
            "/api/v1/auth/complete-onboarding",
            json={
                "email": test_email,
                "temp_token": verify_data["temp_token"],
                "name": "Test Student",
                "college": "KL University",
                "branch": "B.Tech AI & Data Science",
                "semester": "4-1",
                "cgpa": 8.5,
                "target_role": "Machine Learning Engineer",
                "study_hours": 3,
                "skills": [{"name": "Python", "category": "Programming", "level": "Intermediate"}],
            },
        )
        assert onboarding_res.status_code == 200
        token_data = onboarding_res.json()
        assert "access_token" in token_data
        assert token_data["token_type"] == "bearer"
        token = token_data["access_token"]

        # 4. Access protected /me endpoint and verify strict zero-state
        headers = {"Authorization": f"Bearer {token}"}
        me_res = client.get("/api/v1/auth/me", headers=headers)
        assert me_res.status_code == 200
        me_data = me_res.json()
        assert me_data["authenticated"] is True
        student = me_data["student"]
        assert student["email"] == test_email
        assert student["xp"] == 0
        assert student["streak_days"] == 0
        assert student["assessments_completed"] == 0
        assert student["assessments"] == []
        assert student["submissions"] == []
        assert student["interviews"] == []
        assert len(student["skills"]) == 1
        assert student["skills"][0]["name"] == "Python"
        assert student["skills"][0]["demonstrated_score"] is None
        assert student["skills"][0]["status"] == "Unverified"
    finally:
        students_db.pop(test_email, None)
        otp_store.pop(test_email, None)
        _save_store()
