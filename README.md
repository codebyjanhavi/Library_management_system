# 📚 Library Management System

A web-based **Library Management System** developed using **Python Flask**, **MySQL**, **HTML**, **CSS**, and **JavaScript** to simplify and automate library operations.

The application enables librarians to efficiently manage books, members, book issuance, and returns through an intuitive and user-friendly interface.

---

## ✨ Features

* 🔐 Secure user authentication
* 📖 Add and manage books
* 👥 Add and manage library members
* 📚 View available books
* 🔍 Search and view member details
* 📤 Issue books to members
* 📥 Return issued books
* 📊 Dashboard for quick access to library operations
* 💾 Persistent data storage using MySQL

---

## 🛠️ Tech Stack

| Category | Technologies                    |
| -------- | ------------------------------- |
| Frontend | HTML, CSS, JavaScript         |
| Backend  | Python, Flask                   |
| Database | MySQL                           |
| Tools    | Visual Studio Code, Git, GitHub |

---

## 📂 Project Structure

```text
Library-Management-System/
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   ├── login.html
│   ├── dashboard.html
│   ├── add-book.html
│   ├── books.html
│   ├── add-members.html
│   ├── members.html
│   ├── get-member.html
│   ├── issue-book.html
│   └── return.html
│
├── app.py
├── requirements.txt
└── README.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash-_
git clone https://github.com/codebyjanhavi/Library_management_system.git
cd Library_management_system
```

### 2. Create and Activate a Virtual Environment

#### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

#### macOS/Linux

```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

If you do not have a `requirements.txt` file, create one with the following content:

```text
Flask
mysql-connector-python
```

---

## 🗄️ Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE library_management;
```

Update the database connection settings in `app.py`:

```python
db = mysql.connector.connect(
    host="localhost",
    user="your_username",
    password="your_password",
    database="library_management"
)
```

Create the required tables:

* `users`
* `books`
* `members`
* `issued_books`

---

## ▶️ Running the Application

Start the Flask development server:

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

---

## 📸 Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Home Page
![Home Page](screenshots/Home_page.png)

### Add Book
![Add Book](screenshots/add-book.png)

### Book List
![Book List](screenshots/book-list.png)

### Add Member
![Add Member](screenshots/add-member.png)

### Get Member
![Get Member](screenshots/get-member.png)

### Issue Book
![Issue Book](screenshots/issue-book.png)

### Issued Books
![Issued Books](screenshots/issued-books.png)


---

## 🚀 Future Enhancements

* Fine calculation for overdue books
* Advanced search and filtering
* Email notifications and reminders
* Barcode or QR code integration
* Report generation in PDF or Excel format
* Role-based access control

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a new feature branch
3. Commit your changes
4. Push the branch
5. Open a pull request

---

## 👩‍💻 Author

**Janhavi Tawrej**

B.Tech Information Technology
Sanjivani College of Engineering, Kopargaon

GitHub: https://github.com/codebyjanhavi

---

## 📄 License

This project is developed for educational purposes only.
