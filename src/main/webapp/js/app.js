const API_URL = 'api/employees';

async function loadEmployees() {
    const response = await fetch(API_URL);
    const employees = await response.json();
    const tableBody = document.getElementById('employeeTableBody');
    const tableContainer = document.getElementById('employeeListContainer');
    const emptyState = document.getElementById('emptyState');

    if (employees.length === 0) {
        tableContainer.classList.add('d-none');
        emptyState.classList.remove('d-none');
        return;
    }

    tableContainer.classList.remove('d-none');
    emptyState.classList.add('d-none');
    tableBody.innerHTML = '';

    employees.forEach(emp => {
        const row = `
            <tr>
                <td>${emp.firstName}</td>
                <td>${emp.lastName}</td>
                <td>${emp.email}</td>
                <td>
                    <a href="employee-form.html?id=${emp.id}" class="btn btn-info btn-sm">Update</a>
                    <button onclick="deleteEmployee(${emp.id})" class="btn btn-danger btn-sm">Delete</button>
                </td>
            </tr>
        `;
        tableBody.insertAdjacentHTML('beforeend', row);
    });
}

async function loadEmployee(id) {
    const response = await fetch(`${API_URL}/${id}`);
    if (response.ok) {
        const emp = await response.json();
        document.getElementById('employeeId').value = emp.id;
        document.getElementById('firstName').value = emp.firstName;
        document.getElementById('lastName').value = emp.lastName;
        document.getElementById('email').value = emp.email;
    }
}

const employeeForm = document.getElementById('employeeForm');
if (employeeForm) {
    employeeForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('employeeId').value;
        const employee = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value
        };

        const method = id ? 'PUT' : 'POST';
        const url = id ? `${API_URL}/${id}` : API_URL;

        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(employee)
        });

        if (response.ok) {
            window.location.href = 'index.html';
        } else {
            alert('Error saving employee. Check if email is unique.');
        }
    });
}

async function deleteEmployee(id) {
    if (confirm('Are you sure you want to delete this employee?')) {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (response.ok) {
            loadEmployees();
        }
    }
}
