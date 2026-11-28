"""LearnPath API: routes and status codes (Step 5)."""
import os

from dotenv import load_dotenv
from flask import Flask, g, jsonify, request
from flask_cors import CORS
from werkzeug.security import check_password_hash, generate_password_hash

import auth
import database
import models

load_dotenv()

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-only-change-me")
CORS(app)  # lets the frontend call the API from another address
database.init_app(app)
database.init_db()  # creates tables and loads sample courses on first run


def error(message, status):
    return jsonify(error=message), status


def json_body():
    data = request.get_json(silent=True)
    return data if isinstance(data, dict) else {}


def public_user(user):
    return {"id": user["id"], "name": user["name"], "email": user["email"]}


@app.errorhandler(404)
def not_found(_e):
    return error("That page does not exist.", 404)


@app.errorhandler(405)
def wrong_method(_e):
    return error("This method is not allowed here.", 405)


# ---------- Accounts ----------
@app.post("/register")
def register():
    data, errors = auth.validate_register(json_body())
    if errors:
        return jsonify(errors=errors), 400
    if models.get_user_by_email(data["email"]):
        return error("This email is already registered. Log in instead.", 409)

    user_id = models.create_user(
        data["name"], data["email"], generate_password_hash(data["password"])
    )
    user = models.get_user(user_id)
    return jsonify(
        message="Account created.",
        user=public_user(user),
        token=auth.make_token(user_id),
    ), 201


@app.post("/login")
def login():
    data = json_body()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    if not email or not password:
        return error("Enter your email and password.", 400)

    user = models.get_user_by_email(email)
    if not user or not check_password_hash(user["password_hash"], password):
        return error("Email or password is incorrect.", 401)

    return jsonify(
        message="Logged in.",
        user=public_user(user),
        token=auth.make_token(user["id"]),
    ), 200


# ---------- Courses ----------
@app.get("/courses")
def list_courses():
    return jsonify(courses=models.list_courses()), 200


@app.get("/courses/<int:course_id>")
def course_details(course_id):
    course = models.get_course(course_id)
    if not course:
        return error("Course not found.", 404)
    course["lessons"] = models.get_lessons(course_id)
    return jsonify(course), 200


@app.post("/courses/<int:course_id>/enroll")
@auth.login_required
def enroll(course_id):
    if not models.get_course(course_id):
        return error("Course not found.", 404)
    if models.is_enrolled(g.user["id"], course_id):
        return error("You are already enrolled in this course.", 409)

    models.enroll(g.user["id"], course_id)
    return jsonify(message="Enrolled successfully.", course_id=course_id), 201


@app.get("/my-courses")
@auth.login_required
def my_courses():
    return jsonify(courses=models.my_courses(g.user["id"])), 200


# ---------- Lessons ----------
@app.get("/lessons/<int:lesson_id>")
@auth.login_required
def lesson_detail(lesson_id):
    lesson = models.get_lesson(lesson_id)
    if not lesson:
        return error("Lesson not found.", 404)
    if not models.is_enrolled(g.user["id"], lesson["course_id"]):
        return error("Enroll in this course to open its lessons.", 403)

    lesson["completed"] = models.is_lesson_completed(g.user["id"], lesson_id)
    return jsonify(lesson), 200


@app.post("/lessons/<int:lesson_id>/complete")
@auth.login_required
def complete_lesson(lesson_id):
    lesson = models.get_lesson(lesson_id)
    if not lesson:
        return error("Lesson not found.", 404)
    if not models.is_enrolled(g.user["id"], lesson["course_id"]):
        return error("Enroll in this course before completing its lessons.", 403)

    models.complete_lesson(g.user["id"], lesson_id)
    summary = models.progress_summary(g.user["id"], lesson["course_id"])
    return jsonify(message="Lesson marked complete.", lesson_id=lesson_id, **summary), 200


if __name__ == "__main__":
    app.run(debug=True, port=5000)