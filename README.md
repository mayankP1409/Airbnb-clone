# Airbnb Clone

A full-stack Airbnb-inspired web application built using **Node.js, Express.js, MongoDB, EJS, and Tailwind CSS**. This project recreates the core experience of a vacation rental platform, allowing users to explore property listings and manage their favourite homes.

## Features

- **User Authentication** – User registration and login functionality.
- **Property Listings** – Browse available homes and accommodation listings.
- **Favourites** – Add and remove properties from your favourite list.
- **Session Management** – Maintain user sessions securely.
- **Database Integration** – Store user and property information using MongoDB.
- **Responsive UI** – Styled using Tailwind CSS for a responsive interface.
- **Form Validation** – Validate user inputs using Express Validator.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| EJS | Server-side templating |
| Tailwind CSS | Styling and responsive UI |
| Express Session | Session management |
| Bcrypt | Password hashing |
| Multer | File upload handling |

## Project Structure

```text
Airbnb-clone/
│
├── controllers/       # Application logic
├── models/            # MongoDB models
├── routes/            # Application routes
├── views/             # EJS templates
├── public/            # Static files and CSS
├── uploads/           # Uploaded files (if configured)
├── app.js             # Main application entry point
├── package.json       # Dependencies and scripts
└── .gitignore         # Ignored files
```

*The structure above represents the main application areas; your actual folder structure may contain additional files and folders.*

## Installation and Setup

### 1. Clone the repository

```bash
git clone git@github.com:mayankP1409/Airbnb-clone.git
```

### 2. Navigate to the project directory

```bash
cd Airbnb-clone
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
```

Replace the placeholder values with your own credentials.

### 5. Start the application

```bash
npm start
```

Open your browser and visit:

```text
http://localhost:3000
```

## Environment Variables

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `SESSION_SECRET` | Secret used for session management |

**Important:** Never upload your `.env` file or expose database credentials and secret keys on GitHub.

## Future Improvements

- Advanced property search and filtering.
- Pagination for property listings.
- Property reviews and ratings.
- Booking and reservation functionality.
- Improved UI and user experience.

## Author

**Mayank Vijay Pandya**

- GitHub: [mayankP1409](https://github.com/mayankP1409)
- LinkedIn: [Mayank Pandya](https://www.linkedin.com/in/mayank-pandya-3012542b9/)

---

⭐ If you find this project interesting, feel free to explore the repository!
