# AI Interview Agent 🚀

An AI-powered interview preparation platform built using the **MERN Stack** that helps users practice real-world technical and HR interviews. The application analyzes uploaded resumes, generates personalized interview questions, and provides AI-powered feedback to improve interview performance.

The platform also includes Google Authentication, a credit-based system, and secure online payments, providing users with a complete SaaS-style interview preparation experience.

## ✨ Features

- **Google Authentication:** Secure user registration and login using Firebase Authentication.
- **Resume Upload:** Upload resumes in PDF format for AI-powered analysis.
- **AI-Generated Questions:** Generate personalized interview questions based on resume details, skills, and experience.
- **Technical Interviews:** Practice technical questions based on your skills and technologies.
- **HR Interviews:** Prepare for HR interviews with personalized questions.
- **AI-Powered Feedback:** Receive intelligent feedback and suggestions to improve interview performance.
- **Credit Management:** Credit-based system to manage interview sessions.
- **Online Payments:** Purchase additional interview credits using Razorpay.
- **Responsive UI:** Modern and responsive user interface for different screen sizes.
- **Smooth Animations:** Interactive animations and transitions using Framer Motion.

## 🛠️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Framer Motion
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs

### Authentication & Payments
- Firebase Authentication
- Razorpay Payment Gateway

### AI & Other Tools
- AI API Integration
- PDF Resume Parsing
- Git & GitHub
- npm

## 📁 Project Structure

```text
AI-Interview-Agent/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── package.json
│
├── .gitignore
└── README.md
```

*Note: The folder structure may vary depending on the actual implementation.*

## ⚙️ Installation & Setup Guide

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Navigate to the Project Directory

```bash
cd AI-Interview-Agent
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the `server` directory and configure the required environment variables.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string

CLIENT_URL=http://localhost:5173

FIREBASE_PROJECT_ID=your_firebase_project_id

AI_API_KEY=your_ai_api_key

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Create a separate frontend `.env` file if your application requires frontend environment variables.

Example:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
```

**Important:** These are placeholder values only. Replace them with your own credentials. Never upload actual API keys, passwords, database credentials, or secret keys to GitHub.

### 6. Start the Backend Server

```bash
cd server
npm run dev
```

### 7. Start the Frontend Application

Open another terminal:

```bash
cd client
npm run dev
```

### 8. Open the Application

Visit the following URL in your browser:

```text
http://localhost:5173
```

*Note: The commands and environment variable names should be adjusted according to your actual project configuration.*

## 🔐 Security

- Environment variables are used to manage sensitive configurations.
- Firebase Authentication is used for secure user authentication.
- Backend APIs should validate authentication tokens.
- Razorpay payments should be verified on the server.
- Uploaded files should be validated before processing.
- Sensitive configuration files should be excluded from version control using `.gitignore`.

## 🚀 Future Improvements

- Voice-based AI interview practice.
- Real-time interview simulation.
- Advanced interview performance analytics.
- Support for multiple programming languages.
- Personalized learning recommendations.
- Interview history and progress tracking.

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

## 📄 License

This project is intended for educational and development purposes. You can add an appropriate open-source license to the repository if you wish to distribute it.

---

**Developed with ❤️ using the MERN Stack and AI Technologies.**
