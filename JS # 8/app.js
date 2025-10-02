// Q # 3

let students = [
    { name: "Jhone", className: 10 },
    { name: "Doe", className: 9 },
    { name: "Mark", className: 10 },
    { name: "James", className: 8 },
    { name: "Ali", className: 7 },
    { name: "Sara", className: 6 },
    { name: "David", className: 5 },
    { name: "Emma", className: 9 },
    { name: "Sophia", className: 10 },
    { name: "Michael", className: 7 }
];

function loadTable() {
    const tbody = document.getElementById('studentBody');
    tbody.innerHTML = '';

    students.forEach((student, idx) => {
        const tr = document.createElement('tr');

        const tdIndex = document.createElement('td');
        tdIndex.textContent = idx;
        tr.appendChild(tdIndex);

        const tdName = document.createElement('td');
        tdName.textContent = student.name;
        tr.appendChild(tdName);

        const tdClass = document.createElement('td');
        tdClass.textContent = student.className;
        tr.appendChild(tdClass);

        const tdAction = document.createElement('td');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'Delete';

        btn.addEventListener('click', () => {
            deleteRow(idx);
        });

        tdAction.appendChild(btn);
        tr.appendChild(tdAction);

        tbody.appendChild(tr);
    });
}

function deleteRow(index) {
    if (index < 0 || index >= students.length) {
        console.warn('Attempted to delete invalid index:', index);
        return;
    }
    students.splice(index, 1);
    loadTable();
}

document.addEventListener('DOMContentLoaded', loadTable);

// chapter # 49 - 52

// 2. Read More logic
function toggleReadMore() {
    const moreText = document.getElementById('moreText');
    if (moreText.classList.contains('hidden')) {
        moreText.classList.remove('hidden');
    }
}

// 3. Student Table logic
const studentForm = document.getElementById('studentForm');
const studentTableBody = document.getElementById('studentTable').querySelector('tbody');
const editForm = document.getElementById('editForm');
let editingRow = null;

studentForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('studentName').value;
    const age = document.getElementById('studentAge').value;

    const row = studentTableBody.insertRow();
    row.innerHTML = `
        <td>${name}</td>
        <td>${age}</td>
        <td>
          <button onclick="editRow(this)">Edit</button>
          <button onclick="deleteRow(this)">Delete</button>
        </td>
      `;
    studentForm.reset();
});

function deleteRow(btn) {
    const row = btn.parentNode.parentNode;
    studentTableBody.removeChild(row);
}

function editRow(btn) {
    editingRow = btn.parentNode.parentNode;
    const name = editingRow.cells[0].innerText;
    const age = editingRow.cells[1].innerText;

    document.getElementById('editName').value = name;
    document.getElementById('editAge').value = age;
    editForm.classList.remove('hidden');
}

editForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const newName = document.getElementById('editName').value;
    const newAge = document.getElementById('editAge').value;

    if (editingRow) {
        editingRow.cells[0].innerText = newName;
        editingRow.cells[1].innerText = newAge;
        editingRow = null;
        editForm.classList.add('hidden');
    }
    editForm.reset();
});

