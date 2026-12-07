# API Sentinel 🚀

**API Sentinel** is a full-stack API monitoring application that continuously monitors APIs, tracks their availability, measures response times, and provides performance statistics.

## ✨ Features

- **User Authentication:** Secure JWT-based login.
- **Dashboard:** View total APIs, active APIs, inactive APIs, total checks, successful checks, failed checks, and uptime percentage.
- **API Management:** Add, edit, and delete monitored APIs.
- **Manual API Checks:** Trigger API health checks whenever needed.
- **Automated Monitoring:** Schedule API checks using Celery.
- **API Check History:** View previous API monitoring results.
- **Pagination:** Navigate through API check history.
- **Search and Filters:** Find APIs and filter monitoring records.
- **Statistics and Charts:** Visualize API performance and uptime.
- **Email Alerts:** Receive notifications about API failures.
- **Responsive UI:** Access the application across different screen sizes.

## 🛠️ Technologies Used

### Frontend
- React
- Vite
- Redux Toolkit
- React Router
- Axios
- CSS

### Backend
- Python
- Django
- Django REST Framework
- PostgreSQL
- JWT Authentication
- Celery
- Redis

## 📁 Project Structure

```text
api-sentinel-frontend/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   │   ├── auth/
│   │   ├── apis/
│   │   └── dashboard/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```

## ⚙️ Frontend Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the frontend folder:

```bash
cd api-sentinel-frontend
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the application:

```text
http://localhost:5173
```

## 🏗️ Production Build

```bash
npm run build
```

## 🔗 Backend Connection

The frontend communicates with the Django REST Framework backend through:

```text
http://127.0.0.1:8000/api/
```

The Django backend, PostgreSQL database, Redis, Celery worker, and Celery Beat must be configured and running for the corresponding backend features.

## 👩‍💻 Project

**API Sentinel — API Monitoring and Health Tracking System**

A full-stack project built using React and Django REST Framework.