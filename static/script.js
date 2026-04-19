// ================== LOGIN ==================
function login() {
    const userId = document.getElementById("userId").value;
    const password = document.getElementById("password").value;

    if (!userId || !password) {
        alert("Please fill all fields");
        return;
    }

    fetch("/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ userId, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === "success") {
            window.location.href = "/dashboard";
        } else {
            alert("Invalid credentials");
        }
    })
    .catch(() => alert("Server error"));
}


// ================== ADD BOOK ==================
function initAddBookForm() {
    const form = document.getElementById("addBookForm");
    if (!form) return;

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const data = {
            bookName: document.getElementById("bookName").value,
            authorName: document.getElementById("authorName").value,
            categories: document.getElementById("categories").value,
            copies: document.getElementById("copies").value
        };

        fetch("/add-book", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        })
        .then(() => {
            alert("Book Added Successfully");
            form.reset();
        });
    });
}


// ================== ADD MEMBER ==================

function initAddMemberForm() {
    const form = document.getElementById("addMemberForm");
    if (!form) return;

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const data = {
            employeeId: document.getElementById("employeeId").value,
            fullName: document.getElementById("fullName").value,
            mobile: document.getElementById("mobile").value,
            email: document.getElementById("email").value,
            age: document.getElementById("age").value,
            dob: document.getElementById("dob").value,
            gender: document.getElementById("gender").value,
            address: document.getElementById("address").value
        };

        fetch("/add-member", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        })
        .then(() => {
            alert("Member Added Successfully");
            form.reset();
        });
    });
}

function filterTable() {
    const input = document.getElementById("borrowerSearch").value.toLowerCase();
    const rows = document.querySelectorAll("#returnTableBody tr");

    rows.forEach(row => {
        const borrower = row.cells[1].textContent.toLowerCase();

        if (borrower.includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}


// ================== ISSUE BOOK ==================
console.log("Issue Book JS Loaded");


function initIssueBookForm() {
    const form = document.getElementById("issueBookForm");

    if (!form) {
        console.log("Form not found");
        return;
    }

    console.log("Issue Book JS Loaded");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        console.log("Form Submitted");

        const data = {
            borrowerName: document.getElementById("borrowerName").value,
            bookName: document.getElementById("bookName").value,
            authorName: document.getElementById("authorName").value,
            fromDate: document.getElementById("fromDate").value,
            toDate: document.getElementById("toDate").value
        };

        fetch("/issue-book", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        })
        .then(res => res.json())
        .then(response => {
            console.log("Saved to DB:", response);

            // 🔥 IMPORTANT FIX → reload full table from DB
            loadIssueTable();

            alert("Book Issued Successfully");
            form.reset();
        })
        .catch(err => console.error(err));
    });
}

function loadIssueTable() {
    const table = document.getElementById("issueTableBody");
    if (!table) return;

    fetch("/issued-books")
    .then(res => res.json())
    .then(data => {
        table.innerHTML = "";

        data.forEach(book => {
            table.innerHTML += `
                <tr>
                    <td>${book.borrower_name}</td>
                    <td>${book.book_name}</td>
                    <td>${book.author_name}</td>
                    <td>${book.from_date}</td>
                    <td>${book.to_date}</td>
                </tr>
            `;
        });
    });
}

// ================== LOAD MEMBERS ==================
function loadMembers() {
    const select = document.getElementById("memberSelect");
    if (!select) return;

    fetch("/members")
    .then(res => res.json())
    .then(data => {
        select.innerHTML = '<option value="">Choose a member</option>';

        data.forEach(member => {
            const option = document.createElement("option");
            option.value = member.member_id;
            option.textContent = member.name + " (" + member.member_id + ")";
            select.appendChild(option);
        });
    });
}

function returnBook(id) {
    fetch(`/return-book/${id}`, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(() => {
        alert("Book Returned Successfully");

        // 🔥 reload updated table
        loadReturnBooks();
    })
    .catch(err => console.error(err));
}


// ================== SHOW MEMBER DETAILS ==================
function selectMemberFromDropdown() {
    const select = document.getElementById("memberSelect");
    const memberId = select.value;

    if (!memberId) return;

    fetch("/members")
    .then(res => res.json())
    .then(data => {
        const member = data.find(m => m.member_id == memberId);
        if (!member) return;

        document.getElementById("memberName").textContent = member.name;
        document.getElementById("memberId").textContent = member.member_id;
        document.getElementById("memberEmail").textContent = member.email;
        document.getElementById("memberPhone").textContent = member.phone;
        document.getElementById("memberAge").textContent = member.age;
        document.getElementById("memberDOB").textContent = member.dob;
        document.getElementById("memberGender").textContent = member.gender;
        document.getElementById("memberAddress").textContent = member.address;

        document.getElementById("profileSection").style.display = "flex";
        document.getElementById("infoCardsSection").style.display = "grid";
        document.getElementById("issuedSection").style.display = "block";
    });
}

function loadReturnBooks() {
    const table = document.getElementById("returnTableBody");
    if (!table) return;

    fetch("/issued-books")
    .then(res => res.json())
    .then(data => {
        table.innerHTML = "";

        data.forEach(book => {

            // 🔥 GET TODAY DATE (YYYY-MM-DD)
            const todayObj = new Date();
            const today = todayObj.toISOString().split("T")[0];

            // 🔥 CONVERT BOTH DATES TO DAYS NUMBER
            function toDays(dateStr) {
                const [y, m, d] = dateStr.split("-").map(Number);
                return Math.floor(new Date(y, m - 1, d).getTime() / (1000 * 60 * 60 * 24));
            }

            const todayDays = toDays(today);
            const dueDays = toDays(book.to_date);

            const diffDays = todayDays - dueDays;

            console.log("Today:", today);
            console.log("Due:", book.to_date);
            console.log("Days Late:", diffDays);

            let fine = 0;
            let isLate = false;

            if (diffDays > 0) {
                fine = diffDays * 10;
                isLate = true;
            }

            table.innerHTML += `
                <tr>
                    <td>${book.book_name}</td>

                    <td style="${isLate ? 'color:red; font-weight:bold;' : ''}">
                        ${book.borrower_name}
                    </td>

                    <td>${book.from_date}</td>
                    <td>${book.to_date}</td>

                    <td style="${isLate ? 'color:red;' : ''}">
                        ₹${fine}
                    </td>

                    <td>
                        <button onclick="returnBook(${book.id})" 
                           style="
                                background-color: ${book.late ? 'red' : 'green'};
                                color: white;
                                border: none;
                                padding: 6px 12px;
                                border-radius: 5px;
                                cursor: pointer;
                                                "
                                >
                            Return
                         </button>
                    </td>
                </tr>
            `;
        });
    });
}
// ================== INIT ==================
document.addEventListener("DOMContentLoaded", function() {
    initAddBookForm();
    initAddMemberForm();
    initIssueBookForm();
    loadMembers();
    loadIssueTable();
    loadReturnBooks(); 
});