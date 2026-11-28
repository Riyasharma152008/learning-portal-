"""Registration checks and login tokens (Step 4)."""
import re
from functools import wraps

from flask import current_app, g, jsonify, request
from itsdangerous import BadSignature, SignatureExpired, URLSafeTimedSerializer

import models

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
TOKEN_MAX_AGE = 60 * 60 * 24 * 7  # 7 days


def _serializer():
    return URLSafeTimedSerializer(current_app.config["SECRET_KEY"], salt="learnpath-auth")


def make_token(user_id):
    return _serializer().dumps({"uid": user_id})


def validate_register(data):
    """Return (clean_data, errors). Errors is empty when the input is valid."""
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    errors = {}
    if not name:
        errors["name"] = "Enter your name."
    elif len(name) > 60:
        errors["name"] = "Name must be 60 characters or fewer."
    if not EMAIL_RE.match(email):
        errors["email"] = "Enter a valid email address."
    if len(password) < 6:
        errors["password"] = "Password must be at least 6 characters."

    return {"name": name, "email": email, "password": password}, errors


def login_required(view):
    """Protect a route. Expects the header: Authorization: Bearer <token>."""
    @wraps(view)
    def wrapper(*args, **kwargs):
        header = request.headers.get("Authorization", "")
        if not header.startswith("Bearer "):
            return jsonify(error="Log in to continue."), 401
        try:
            payload = _serializer().loads(header[7:], max_age=TOKEN_MAX_AGE)
        except SignatureExpired:
            return jsonify(error="Your session has expired. Log in again."), 401
        except BadSignature:
            return jsonify(error="Invalid session. Log in again."), 401

        user = models.get_user(payload["uid"])
        if not user:
            return jsonify(error="Account not found. Log in again."), 401

        g.user = user
        return view(*args, **kwargs)
    return wrapper