# LearnPath Backend

## Step 1: Scope
- **Users:** students (and an optional admin later).
- **Main workflow:** Register → Log in → Browse courses → Enroll → Study lessons → Mark complete → Track progress.
- **Progress formula:** completed lessons ÷ total lessons × 100, rounded.
- **Out of scope for now:** video hosting, payments, real certificates.

## Setup
    cd backend
    python -m venv venv
    source venv/bin/activate        # Windows: venv\Scripts\activate
    pip install -r requirements.txt
    cp .env.example .env            # then set SECRET_KEY
    python app.py

The database (`database/portal.db`) and sample courses are created automatically on first run.

## API

| Method | Route | Auth | Success | Errors |
|---|---|---|---|---|
| POST | /register | No | 201 | 400 invalid input, 409 email taken |
| POST | /login | No | 200 | 400 missing fields, 401 wrong details |
| GET | /courses | No | 200 | |
| GET | /courses/<id> | No | 200 | 404 |
| POST | /courses/<id>/enroll | Yes | 201 | 401, 404, 409 already enrolled |
| GET | /my-courses | Yes | 200 | 401 |
| GET | /lessons/<id> | Yes | 200 | 401, 403 not enrolled, 404 |
| POST | /lessons/<id>/complete | Yes | 200 | 401, 403 not enrolled, 404 |

Send the token from login/register as: `Authorization: Bearer <token>`

## Example (curl)
    curl -X POST http://localhost:5000/register -H "Content-Type: application/json" \
         -d '{"name":"Priya","email":"priya@example.com","password":"priya123"}'