"""Table queries for every model (Step 2)."""
from database import get_db


def _one(sql, args=()):
    row = get_db().execute(sql, args).fetchone()
    return dict(row) if row else None


def _all(sql, args=()):
    return [dict(r) for r in get_db().execute(sql, args).fetchall()]


def _write(sql, args=()):
    db = get_db()
    cur = db.execute(sql, args)
    db.commit()
    return cur


# ---------- Users ----------
def create_user(name, email, password_hash):
    return _write(
        "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
        (name, email, password_hash),
    ).lastrowid


def get_user(user_id):
    return _one("SELECT * FROM users WHERE id = ?", (user_id,))


def get_user_by_email(email):
    return _one("SELECT * FROM users WHERE email = ?", (email,))


# ---------- Courses and lessons ----------
def list_courses():
    return _all("""
        SELECT c.id, c.title, c.description, c.instructor, c.duration,
               COUNT(l.id) AS lesson_count
        FROM courses c
        LEFT JOIN lessons l ON l.course_id = c.id
        GROUP BY c.id
        ORDER BY c.id
    """)


def get_course(course_id):
    return _one(
        "SELECT id, title, description, instructor, duration FROM courses WHERE id = ?",
        (course_id,),
    )


def get_lessons(course_id):
    # Titles only: lesson content is shown after enrollment.
    return _all(
        "SELECT id, title, lesson_order FROM lessons WHERE course_id = ? ORDER BY lesson_order",
        (course_id,),
    )


def get_lesson(lesson_id):
    return _one("""
        SELECT l.id, l.course_id, l.title, l.content, l.lesson_order,
               c.title AS course_title
        FROM lessons l
        JOIN courses c ON c.id = l.course_id
        WHERE l.id = ?
    """, (lesson_id,))


# ---------- Enrollments ----------
def is_enrolled(user_id, course_id):
    return _one(
        "SELECT 1 FROM enrollments WHERE user_id = ? AND course_id = ?",
        (user_id, course_id),
    ) is not None


def enroll(user_id, course_id):
    _write("INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)", (user_id, course_id))


def my_courses(user_id):
    rows = _all("""
        SELECT c.id, c.title, c.instructor, c.duration, e.enrolled_date
        FROM enrollments e
        JOIN courses c ON c.id = e.course_id
        WHERE e.user_id = ?
        ORDER BY c.id
    """, (user_id,))
    for row in rows:
        row.update(progress_summary(user_id, row["id"]))
    return rows


# ---------- Progress ----------
def is_lesson_completed(user_id, lesson_id):
    return _one(
        "SELECT 1 FROM progress WHERE user_id = ? AND lesson_id = ? AND completed = 1",
        (user_id, lesson_id),
    ) is not None


def complete_lesson(user_id, lesson_id):
    # INSERT OR IGNORE keeps repeat requests harmless.
    _write(
        "INSERT OR IGNORE INTO progress (user_id, lesson_id, completed) VALUES (?, ?, 1)",
        (user_id, lesson_id),
    )


def progress_summary(user_id, course_id):
    total = _one("SELECT COUNT(*) AS n FROM lessons WHERE course_id = ?", (course_id,))["n"]
    done = _one("""
        SELECT COUNT(*) AS n
        FROM progress p
        JOIN lessons l ON l.id = p.lesson_id
        WHERE p.user_id = ? AND l.course_id = ? AND p.completed = 1
    """, (user_id, course_id))["n"]
    percent = round(done / total * 100) if total else 0
    return {"lessons_done": done, "lesson_count": total, "progress": percent}