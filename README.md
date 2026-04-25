# Employee Management System 🏢

A full-stack **Employee Management System** built with **React.js** (frontend), **Spring Boot** (backend), and **MySQL** database. Supports full CRUD operations.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, React Router v6, Axios, Bootstrap 5 |
| Backend | Spring Boot 3, Spring Data JPA, Hibernate |
| Database | MySQL 8 |
| Build Tools | Maven, npm |

---

## 📁 Project Structure

```
employee-management-system/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/ems/backend/
│   │       │   ├── controller/    ← REST Controllers
│   │       │   ├── model/         ← Entity classes
│   │       │   ├── repository/    ← JPA Repositories
│   │       │   └── service/       ← Business logic
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/    ← React components
│       ├── services/      ← Axios API calls
│       ├── App.js
│       └── index.js
├── .gitignore
└── README.md
```

---

## ✅ Features

- View list of all employees
- Add new employee (with form validation)
- Update existing employee
- Delete employee (with confirmation)
- RESTful API with Spring Boot
- MySQL database integration

---

## ⚙️ Getting Started

### Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+ and npm
- MySQL 8+

---

### 🗃️ Database Setup

Open MySQL and run:

```sql
CREATE DATABASE employee_db;
```

---

### 🔧 Backend Setup

1. Navigate to backend:
```bash
cd backend
```

2. Update `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
spring.jpa.hibernate.ddl-auto=update
```

3. Run the backend:
```bash
mvn spring-boot:run
```

Backend runs at: `http://localhost:8080`

---

### 💻 Frontend Setup

1. Navigate to frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the app:
```bash
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/{id}` | Get employee by ID |
| POST | `/api/employees` | Create new employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |

---

## 🚀 Future Improvements

- Authentication & Role-based Access (Admin/User)
- Search and Pagination
- Unit & Integration Tests
- Better UI with animations

---

## 📝 License

This project is licensed under the MIT License.
