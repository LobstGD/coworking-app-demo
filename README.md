# 🏢 Coworking Demo Platform

A full-stack web application for managing and booking coworking spaces across different cities.  
Built with **React** (frontend) and **Spring Boot** (backend), the project demonstrates a modern design, clean architecture, and secure business logic.

---

## ✨ Features

### 🖥️ Frontend
- 🎨 **Modern responsive UI** with animations and clean layout  
- 🧭 **Filtering system** by city, type, and price  
- 🔍 **Search & sorting** options for coworking spaces  
- 🏷️ **Tariff plans** with dynamic pricing display  
- 📅 **Booking system** for reserving coworking spaces  
- 🧾 **Coworking creation form** with detailed information fields  
- 🔐 **Authentication & security** for user actions  
- 🌐 Built with **React**, **CSS3**, **Flexbox/Grid**, and **Axios**

### ⚙️ Backend
- 🚀 **RESTful API** using **Spring Boot**  
- 🗄️ **JPA + Hibernate** for ORM and database management  
- 🔐 **Role-based access control (RBAC)** for users  
- 🧩 **Relations between entities** (Users, Coworkings, Reviews, Tariffs, Images)  
- 🧱 **PostgreSQL/MySQL** compatible  
- 🧰 Uses **Lombok**, **Jackson**, and **Jakarta Persistence API**

---

## 🧠 Architecture

coworking-demo/
├── frontend/ # React application (UI + logic)
└── backend/ # Spring Boot REST API

Communication happens through REST endpoints (JSON), ensuring a clean separation between client and server.

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend | React, JavaScript (ES6+), Axios, CSS3 |
| Backend | Spring Boot, JPA/Hibernate, Lombok |
| Database | PostgreSQL / MySQL |
| Build Tools | Maven, npm |
| Security | Spring Security (JWT / role-based) |
| Version Control | Git + GitHub |

---

## 🚀 Getting Started

### Prerequisites
Make sure you have installed:
- [Node.js](https://nodejs.org/)
- [Java 17+](https://adoptium.net/)
- [Maven](https://maven.apache.org/)
- [PostgreSQL](https://www.postgresql.org/) or MySQL

---

### 🧩 Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
Backend runs by default on http://localhost:8080

🎨 Frontend Setup
bash
cd frontend
npm install
npm start
Frontend runs by default on http://localhost:3000

🔒 Security
The system supports:

User authentication and authorization

Role management (e.g., Admin, User)

Secure endpoints for coworking management

Data validation and error handling

🧾 Main Entities
Users — with roles, credentials, and contact info

Coworkings — main entity with name, location, type, and details

Tariffs — pricing options per coworking

Reviews — user-generated ratings and feedback

Images — coworking gallery

🪄 Future Improvements
🧠 Integration with external booking APIs

📱 PWA (mobile-friendly) version

☁️ Docker and CI/CD deployment

💬 Real-time chat between users and owners

🤝 Contributing
Feel free to fork this repository and submit pull requests.
Suggestions and improvements are always welcome!

📜 License
This project is released under the MIT License.

💡 Author
- denisjr229@gmail.com
