

const name = document.getElementById('name');
const profession = document.getElementById('profession');
const age = document.getElementById('age');

const addUserBtn = document.getElementById('addUserBtn');
const employeeList = document.getElementById('employeeList');

let newEmployeeId = 1;
let employees = [];

addUserBtn.addEventListener('click', addEmployee);

function addEmployee(){
    const employeeName = name.value.trim();
    const employeeProfession = profession.value.trim();
    const employeeAge = age.value;

    const employeeListContainer = document.getElementById('employeeListContainer');

    document.getElementById('error-message')?.remove();
    document.getElementById('success-message')?.remove();

    if (!employeeName || !employeeProfession || !employeeAge) {
        const errorMessage = document.createElement('p');
        errorMessage.textContent = "Error : Please Make sure All the fields are filled before adding in an employee !";
        errorMessage.id = "error-message";
        errorMessage.className = "alert-text";

        document.body.insertBefore(errorMessage, employeeListContainer);
        return;
    }

    const newEmployee = {
        id : newEmployeeId++,
        name : employeeName,
        profession : employeeProfession,
        age : employeeAge
    };

    employees.push(newEmployee);

    renderEmployees();

    const successMessage = document.createElement('p');
    successMessage.textContent = "Success : Employee Added!";
    successMessage.id = "success-message";
    successMessage.className = "alert-text";

    document.body.insertBefore(successMessage, employeeListContainer);  
    
    name.value = '';
    profession.value = '';
    age.value = '';
}

function renderEmployees(){
    employeeList.innerHTML = '';

    if(employees.length === 0){
        employeeList.innerHTML = `<p class="default-text">You have 0 Employees.</p>`;
        return;
    }

    employees.forEach(emp => {
        const row = document.createElement('div');
        row.className = "employee-item";

        row.innerHTML = `
            <div class="employee-details">
                <p>${emp.id}.</p>
                <p>Name: ${emp.name}</p>
                <p>Profession: ${emp.profession}</p>
                <p>Age: ${emp.age}</p>
            </div>
            <div class="delete-btn-container">
                <button class="delete-btn" data-id="${emp.id}">Delete User</button>
            </div>
        `;

        employeeList.appendChild(row);
    });

    // Add delete functionality
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", deleteEmployee);
    });
}

function deleteEmployee(e) {
    const id = Number(e.target.getAttribute("data-id"));

    employees = employees.filter(emp => emp.id !== id);

    document.getElementById('error-message')?.remove();
    document.getElementById('success-message')?.remove();

    renderEmployees();
}

    







