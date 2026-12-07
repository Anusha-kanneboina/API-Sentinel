# API Sentinel

API Sentinel is a full-stack API monitoring platform that allows users
to register APIs, monitor their availability, review check history, and
view performance statistics from a dashboard.

## Features

-   JWT-based user authentication
-   Add, view, edit, and delete monitored APIs
-   Manually trigger an API health check
-   Scheduled API monitoring with Celery
-   Store API check results, including status codes and response times
-   View API check history with pagination, search, and filters
-   Dashboard with monitoring statistics and charts
-   API-level statistics and overall monitoring overview
-   Email alerts for monitoring failures
-   User-specific API access

## Technology Stack

### Frontend

-   React
-   Vite
-   Redux Toolkit
-   React Router
-   Axios

### Backend

-   Python
-   Django
-   Django REST Framework
-   PostgreSQL
-   JWT authentication
-   Celery for scheduled monitoring
-   Redis as the Celery broker (configure the broker URL for your
    environment)

## Project Structure

``` text
API-Sentinel/
├── backend/
│   ├── config/
│   ├── monitoring/
│   ├── organizations/
│   ├── users/
│   ├── .env.example
│   ├── .gitignore
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── README.md
└── README.md
```

## Getting Started

### Prerequisites

Install the following before running the project:

-   Python 3
-   Node.js and npm
-   PostgreSQL
-   Redis (for Celery background tasks)

### 1. Clone the repository

``` bash
git clone https://github.com/Anusha-kanneboina/API-Sentinel.git
cd API-Sentinel
```

### 2. Set up the backend

Open a terminal in the `backend` directory:

``` bash
cd backend
python -m venv venv
```

Activate the virtual environment.

**Windows PowerShell:**

``` powershell
.\venv\Scripts\Activate.ps1
```

**macOS / Linux:**

``` bash
source venv/bin/activate
```

Install Python dependencies:

``` bash
pip install -r requirements.txt
```

Create your local environment file by copying `.env.example` to `.env`,
then fill in your own values:

``` powershell
Copy-Item .env.example .env
```

Set the environment variables in `backend/.env`:

``` env
SECRET_KEY=replace-with-your-django-secret-key
EMAIL_HOST_USER=your-email-address
EMAIL_HOST_PASSWORD=your-email-app-password
DEFAULT_FROM_EMAIL=your-email-address
```

Configure the PostgreSQL database and any required database environment
settings in `backend/config/settings.py` for your local setup. Make sure
the database exists and PostgreSQL is running.

Apply database migrations:

``` bash
python manage.py migrate
```

Create an administrator account if needed:

``` bash
python manage.py createsuperuser
```

Start the Django development server:

``` bash
python manage.py runserver
```

The backend API is served locally at `http://127.0.0.1:8000/`.

### 3. Start the Celery worker and scheduler

Celery requires Redis to be running and the broker URL to be configured
for your environment.

Open separate terminals, activate the backend virtual environment in
each, and run the worker and scheduler.

**Windows (worker):**

``` powershell
celery -A config worker --pool=solo -l info
```

**Scheduler:**

``` bash
celery -A config beat -l info
```

### 4. Set up the frontend

Open another terminal in the repository root:

``` bash
cd frontend
npm install
npm run dev
```

Vite will print the local frontend URL in the terminal (typically
`http://localhost:5173/`).

Make sure the frontend API configuration points to the running backend
at `http://127.0.0.1:8000/api/`.

## Authentication

The backend uses JSON Web Token (JWT) authentication. Sign in through
the frontend to obtain an access token and use the authenticated
application features.

## Security Notes

-   Never commit your real `.env` file, Django secret key, email app
    password, database password, or other credentials.
-   Use `.env.example` only for placeholder values.
-   Configure production secrets through environment variables.
-   The development server and local URLs shown above are intended for
    local development, not production deployment.

## Future Improvements

Possible extensions include deployment automation, richer monitoring
analytics, notification integrations, and expanded test coverage.

## Author

**Anusha Kanneboina**

GitHub: [Anusha-kanneboina](https://github.com/Anusha-kanneboina)
