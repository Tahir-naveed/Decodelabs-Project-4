# DecodeLabs Project 4 - Full Stack Integration

A modern full-stack web application for user management featuring a responsive frontend and a robust Express.js backend with in-memory database storage.

## 🚀 Features

- **User Management System** - Create, retrieve, and manage users
- **Health Check Endpoint** - Monitor server status
- **In-Memory Database** - Fast, lightweight data storage (no external dependencies)
- **Email Validation** - Prevent duplicate email registrations
- **RESTful API** - Clean and intuitive API design
- **Responsive UI** - Modern, user-friendly interface
- **CORS Enabled** - Secure cross-origin requests
- **Error Handling** - Comprehensive error responses

## 📋 Project Structure

```
Decodelabs-Project-4/
├── server.js          # Express backend server
├── index.html         # Frontend HTML
├── styles.css         # Styling
├── package.json       # Dependencies
├── .env              # Environment variables
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: In-Memory Storage
- **Additional Libraries**: CORS

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Tahir-naveed/Decodelabs-Project-4.git
   cd Decodelabs-Project-4
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (optional)
   ```bash
   # Create a .env file
   PORT=3000
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🚀 Usage

### API Endpoints

#### 1. Get All Users
- **URL**: `/api/users`
- **Method**: `GET`
- **Response**:
  ```json
  {
    "success": true,
    "count": 2,
    "data": [
      {
        "_id": 1,
        "name": "John Smith",
        "email": "john@example.com",
        "role": "Intern",
        "createdAt": "2026-07-10T17:51:01.568Z"
      }
    ]
  }
  ```

#### 2. Create New User
- **URL**: `/api/users`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Body**:
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "Developer"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "data": {
      "_id": 2,
      "name": "Jane Doe",
      "email": "jane@example.com",
      "role": "Developer",
      "createdAt": "2026-07-10T17:52:00.000Z"
    }
  }
  ```

#### 3. Health Check
- **URL**: `/api/health`
- **Method**: `GET`
- **Response**:
  ```json
  {
    "success": true,
    "message": "Full Stack Integration is Live!"
  }
  ```

### Frontend Features

- **Load Users Button** - Fetch and display all users from the server
- **Health Check Button** - Verify server status
- **Add New User Form** - Create users with custom roles
- **Real-time Feedback** - API responses displayed in real-time

## 🎨 Features

### User Creation
1. Enter full name
2. Enter email address
3. (Optional) Customize user role (defaults to "Intern")
4. Click "Create User"

### Data Management
- Users are stored in memory during runtime
- Auto-incrementing user IDs
- Duplicate email prevention
- Timestamp tracking for each user

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
```

## 📝 Scripts

```bash
# Start the server
npm start

# Development mode with auto-reload (requires nodemon)
npm run dev
```

## 🔒 Error Handling

The API provides comprehensive error messages:

- **400 Bad Request** - Missing required fields
- **409 Conflict** - Duplicate email address
- **500 Internal Server Error** - Server-side errors

## 🗂️ Database

### Current Implementation
- **Type**: In-Memory Store
- **Storage**: JavaScript Array
- **Persistence**: Runtime only (data resets on server restart)

### Future Enhancements
- MongoDB integration
- MongoDB Atlas cloud database
- Persistent local storage

## 🚀 Deployment

### Local Deployment
```bash
npm install
npm start
```

### Production Considerations
- Set appropriate environment variables
- Configure CORS for production domains
- Implement database persistence (MongoDB, PostgreSQL, etc.)
- Add authentication/authorization
- Enable rate limiting
- Set up logging and monitoring

## 📚 Dependencies

- **express** (^4.19.2) - Web framework
- **cors** (^2.8.5) - Cross-origin resource sharing
- **dotenv** (^16.4.5) - Environment variable management

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🙋 Support

For support, please open an issue in the GitHub repository or contact the project maintainer.

## 👤 Author

**Tahir Naveed**
- GitHub: [@Tahir-naveed](https://github.com/Tahir-naveed)

## 🎯 Future Enhancements

- [ ] Database persistence (MongoDB/PostgreSQL)
- [ ] User authentication (JWT)
- [ ] Role-based access control (RBAC)
- [ ] User update/delete operations
- [ ] Input validation and sanitization
- [ ] API documentation (Swagger)
- [ ] Unit and integration tests
- [ ] Docker containerization
- [ ] CI/CD pipeline setup
- [ ] Advanced error handling

## 📊 Version History

### v1.0.0 (2026-07-10)
- Initial release
- In-memory database implementation
- RESTful API endpoints
- Responsive frontend interface
- Health check endpoint

---

**Last Updated**: 2026-07-10
