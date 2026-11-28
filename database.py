"""Database connection and schema (Step 2)."""
import json
import os
import sqlite3

from flask import g

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "database", "portal.db")
SAMPLE_PATH = os.path.join(BASE_DIR, "data", "sample_courses.json")

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    instructor TEXT NOT NULL,
    duration TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS lessons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    lesson_order INTEGER NOT NULL,
    UNIQUE (course_id, lesson_order)
);

CREATE TABLE IF NOT EXISTS enrollments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    enrolled_date TEXT NOT NULL DEFAULT (date('now')),
    UNIQUE (user_id, course_id)
);

CREATE TABLE IF NOT EXISTS progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    completed INTEGER NOT NULL DEFAULT 1,
    UNIQUE (user_id, lesson_id)
);
"""


def _connect():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def get_db():
    """One connection per request, stored on Flask's `g`."""
    if "db" not in g:
        g.db = _connect()
    return g.db


def close_db(_exc=None):
    db = g.pop("db", None)
    if db is not None:
        db.close()


def init_db():
    """Create the tables and load sample courses if the database is empty."""
    conn = _connect()
    try:
        conn.executescript(SCHEMA)
        _seed(conn)
        conn.commit()
    finally:
        conn.close()


def _seed(conn):
    if conn.execute("SELECT COUNT(*) FROM courses").fetchone()[0]:
        return
    with open(SAMPLE_PATH, encoding="utf-8") as f:
        data = json.load(f)
    for c in data["courses"]:
        conn.execute(
            "INSERT INTO courses (id, title, description, instructor, duration) VALUES (?, ?, ?, ?, ?)",
            (c["id"], c["title"], c["description"], c["instructor"], c["duration"]),
        )
        for lesson in c["lessons"]:
            conn.execute(
                "INSERT INTO lessons (id, course_id, title, content, lesson_order) VALUES (?, ?, ?, ?, ?)",
                (lesson["id"], c["id"], lesson["title"], lesson["content"], lesson["order"]),
            )


def init_app(app):
    app.teardown_appcontext(close_db)