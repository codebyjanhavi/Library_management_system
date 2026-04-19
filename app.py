from flask import Flask, render_template, request, jsonify
import mysql.connector
from datetime import datetime 

app = Flask(__name__)

# ================= DATABASE CONNECTION =================
db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root",
    database="library_db"
)

cursor = db.cursor(dictionary=True)

# ================= LOGIN =================
@app.route('/')
def login_page():
    return render_template('login.html')


@app.route('/login', methods=['POST'])
def login():
    data = request.json
    user_id = data['userId']
    password = data['password']

    cursor.execute(
        "SELECT * FROM users WHERE user_id=%s AND password=%s",
        (user_id, password)
    )
    user = cursor.fetchone()

    if user:
        return jsonify({"status": "success"})
    return jsonify({"status": "fail"})


# ================= DASHBOARD =================
@app.route('/dashboard')
def dashboard():
    cursor.execute("SELECT COUNT(*) AS total_books FROM books")
    total_books = cursor.fetchone()['total_books']

    cursor.execute("SELECT COUNT(*) AS total_members FROM members")
    total_members = cursor.fetchone()['total_members']

    cursor.execute("SELECT COUNT(*) AS issued_books FROM issued_books")
    issued_books = cursor.fetchone()['issued_books']

    pending_returns = issued_books

    return render_template(
        'dashboard.html',
        total_books=total_books,
        total_members=total_members,
        issued_books=issued_books,
        pending_returns=pending_returns
    )


@app.route('/members-page')
def members_page():
    cursor.execute("SELECT * FROM members")
    members = cursor.fetchall()
    return render_template("members.html", members=members)

# ================= ADD BOOK =================
@app.route('/add-book')
def add_book_page():
    return render_template('add-book.html')


@app.route('/add-book', methods=['POST'])
def add_book():
    data = request.json

    cursor.execute(
        "INSERT INTO books (book_name, author, category, copies) VALUES (%s,%s,%s,%s)",
        (data['bookName'], data['authorName'], data['categories'], data['copies'])
    )
    db.commit()

    return jsonify({"status": "success"})


# ================= BOOKS PAGE =================
@app.route('/books')
def books_page():
    cursor.execute("SELECT * FROM books")
    books = cursor.fetchall()
    return render_template("books.html", books=books)


# ================= ADD MEMBER =================
@app.route('/add-member')
def add_member_page():
    return render_template('add-members.html')


@app.route('/add-member', methods=['POST'])
def add_member():
    data = request.json

    cursor.execute("""
        INSERT INTO members (member_id, name, email, phone, age, dob, gender, address)
        VALUES (%s,%s,%s,%s,%s,%s,%s,%s)
    """, (
        data['employeeId'],
        data['fullName'],
        data['email'],
        data['mobile'],
        data['age'],
        data['dob'],
        data['gender'],
        data['address']
    ))

    db.commit()
    return jsonify({"status": "success"})


# ================= ISSUE BOOK PAGE =================
@app.route('/issue-book')
def issue_book_page():
    return render_template('issue-book.html')


# ================= ISSUE BOOK (SAVE) =================
@app.route('/issue-book', methods=['POST'])
def issue_book():
    data = request.json

    cursor.execute("""
        INSERT INTO issued_books (borrower_name, book_name, author_name, from_date, to_date)
        VALUES (%s, %s, %s, %s, %s)
    """, (
        data['borrowerName'],
        data['bookName'],
        data['authorName'],
        data['fromDate'],
        data['toDate']
    ))

    db.commit()
    return jsonify({"status": "success"})


# ================= GET ALL ISSUED BOOKS =================
@app.route('/issued-books')
def all_issued_books():
    cursor.execute("""
        SELECT 
            id,
            borrower_name,
            book_name,
            author_name,
            DATE_FORMAT(from_date, '%Y-%m-%d') AS from_date,
            DATE_FORMAT(to_date, '%Y-%m-%d') AS to_date
        FROM issued_books
    """)
    
    data = cursor.fetchall()

    today = datetime.today().date()

    for row in data:
        due_date = datetime.strptime(row['to_date'], "%Y-%m-%d").date()

        diff = (today - due_date).days
        if diff > 0:
            row['fine'] = diff * 10
            row['late'] = True
        else:
            row['fine'] = 0
            row['late'] = False

        # keep format clean
        row['from_date'] = str(row['from_date'])
        row['to_date'] = str(row['to_date'])

    return jsonify(data)

# ================= GET ISSUED BOOKS BY MEMBER =================
@app.route('/issued-books/<member_id>')
def issued_books_by_member(member_id):
    cursor.execute("""
        SELECT 
            book_name,
            DATE(from_date) AS from_date,
            DATE(to_date) AS to_date
        FROM issued_books
        WHERE borrower_name = %s
    """, (member_id,))
    
    data = cursor.fetchall()
    return jsonify(data)


# ================= GET MEMBERS =================
@app.route('/members')
def get_members():
    cursor.execute("SELECT * FROM members")
    data = cursor.fetchall()
    return jsonify(data)


# ================= GET MEMBER PAGE =================
@app.route('/get-member')
def get_member_page():
    return render_template('get-member.html')


# ================= RETURN PAGE =================
@app.route('/return')
def return_page():
    return render_template('return.html')


# ================= RETURN BOOK =================
@app.route('/return-book/<int:id>', methods=['DELETE'])
def return_book(id):
    cursor.execute("DELETE FROM issued_books WHERE id=%s", (id,))
    db.commit()
    return jsonify({"status": "success"})



# ================= RUN =================
if __name__ == "__main__":
    app.run(debug=True)