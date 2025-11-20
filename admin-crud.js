// CRUD Functions for Admin Panel

// Modal Functions
function openModal(mode) {
    const modal = document.getElementById('employeeModal') || document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');

    if (mode === 'add') {
        modalTitle.textContent = 'Nuevo Empleado';
        document.getElementById('employeeForm').reset();
    }

    modal.classList.add('show');
}

function closeModal() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.classList.remove('show'));
}

// Employee Functions
function viewEmployee(id) {
    alert(`Ver detalles del empleado #${id}`);
    // Aquí implementarías la lógica para mostrar detalles
}

function editEmployee(id) {
    openModal('edit');
    document.getElementById('modalTitle').textContent = 'Editar Empleado';
    // Aquí cargarías los datos del empleado en el formulario
    alert(`Editando empleado #${id}`);
}

function deleteEmployee(id) {
    if (confirm('¿Estás seguro de eliminar este empleado?')) {
        alert(`Empleado #${id} eliminado`);
        // Aquí implementarías la lógica de eliminación
    }
}

// Client Functions
function viewClient(id) {
    alert(`Ver detalles del cliente #${id}`);
}

function editClient(id) {
    openModal('edit');
    document.getElementById('modalTitle').textContent = 'Editar Cliente';
    alert(`Editando cliente #${id}`);
}

function deleteClient(id) {
    if (confirm('¿Estás seguro de eliminar este cliente?')) {
        alert(`Cliente #${id} eliminado`);
    }
}

// Product Functions
function viewProduct(id) {
    alert(`Ver detalles del producto #${id}`);
}

function editProduct(id) {
    openModal('edit');
    document.getElementById('modalTitle').textContent = 'Editar Producto';
    alert(`Editando producto #${id}`);
}

function deleteProduct(id) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
        alert(`Producto #${id} eliminado`);
    }
}

// Service Functions
function viewService(id) {
    alert(`Ver detalles del servicio #${id}`);
}

function editService(id) {
    openModal('edit');
    document.getElementById('modalTitle').textContent = 'Editar Servicio';
    alert(`Editando servicio #${id}`);
}

function deleteService(id) {
    if (confirm('¿Estás seguro de eliminar este servicio?')) {
        alert(`Servicio #${id} eliminado`);
    }
}

// Search Function
document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('searchInput');

    if (searchInput) {
        searchInput.addEventListener('input', function (e) {
            const searchTerm = e.target.value.toLowerCase();
            const table = document.querySelector('.crud-table tbody');
            const rows = table.getElementsByTagName('tr');

            for (let row of rows) {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            }
        });
    }

    // Form Submit
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Datos guardados exitosamente');
            closeModal();
        });
    });

    // Close modal on outside click
    window.addEventListener('click', function (e) {
        if (e.target.classList.contains('modal')) {
            closeModal();
        }
    });
});
