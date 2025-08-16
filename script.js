// Get elements
const dashboardContainer = document.querySelector('.dashboard-container');
const inventoryTable = document.querySelector('#inventory-table');
const requestsTable = document.querySelector('#requests-table');
const notificationsList = document.querySelector('#notifications-list');
const addItemBtn = document.querySelector('#add-item-btn');

// Sample data for demonstration purposes
const inventoryData = [
  { id: 1, name: 'Basketball', quantity: 5, condition: 'Good' },
  { id: 2, name: 'Soccer Ball', quantity: 3, condition: 'Fair' },
  { id: 3, name: 'Tennis Racket', quantity: 2, condition: 'Excellent' },
];

const requestsData = [
  { id: 1, studentName: 'John Doe', itemName: 'Basketball', status: 'Pending' },
  { id: 2, studentName: 'Jane Doe', itemName: 'Soccer Ball', status: 'Approved' },
  { id: 3, studentName: 'Bob Smith', itemName: 'Tennis Racket', status: 'Denied' },
];

const notificationsData = [
  { id: 1, message: 'Item borrowed: Basketball' },
  { id: 2, message: 'Item returned: Soccer Ball' },
  { id: 3, message: 'Item overdue: Tennis Racket' },
];

// Function to render inventory table
function renderInventoryTable() {
  const tbody = inventoryTable.querySelector('tbody');
  tbody.innerHTML = '';
  inventoryData.forEach((item) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.quantity}</td>
      <td>${item.condition}</td>
      <td>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Function to render requests table
function renderRequestsTable() {
  const tbody = requestsTable.querySelector('tbody');
  tbody.innerHTML = '';
  requestsData.forEach((request) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${request.studentName}</td>
      <td>${request.itemName}</td>
      <td>${request.status}</td>
      <td>
        <button class="approve-btn">Approve</button>
        <button class="deny-btn">Deny</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Function to render notifications list
function renderNotificationsList() {
  notificationsList.innerHTML = '';
  notificationsData.forEach((notification) => {
    const listItem = document.createElement('li');
    listItem.textContent = notification.message;
    notificationsList.appendChild(listItem);
  });
}

// Function to add new item to inventory
function addItem() {
  const itemName = prompt('Enter item name:');
  const quantity = prompt('Enter quantity:');
  const condition = prompt('Enter condition:');
  const newItem = { id: inventoryData.length + 1, name: itemName, quantity, condition };
  inventoryData.push(newItem);
  renderInventoryTable();
}

// Event listeners
addItemBtn.addEventListener('click', addItem);

// Initial rendering
renderInventoryTable();
renderRequestsTable();
renderNotificationsList();