function calculateTotal() {
    const table = document.getElementById('productTable');
    const rows = table.getElementsByTagName('tr');
    let total = 0;
    
    for (let i = 1; i < rows.length; i++) {
        const priceCell = rows[i].cells[2];
        const quantityInput = rows[i].cells[3].querySelector('input');
        
        const price = parseFloat(priceCell.innerText) || 0;
        const quantity = parseInt(quantityInput.value) || 0;
        
        total += price * quantity;
    }
    
    document.getElementById('totalAmount').innerText = total.toFixed(2);
}

function generatePDF() {
    const client = document.getElementById('clientSelect').value;
    const total = document.getElementById('totalAmount').innerText;
    const table = document.getElementById('productTable');
    const rows = table.getElementsByTagName('tr');
    const fecha = new Date().toLocaleDateString('es-ES');
    
    let content = 'CUENTA DE COBRO\n';
    content += '=====================================\n\n';
    content += 'Cliente: ' + client + '\n';
    content += 'Fecha: ' + fecha + '\n\n';
    content += '--- PRODUCTOS/SERVICIOS ---\n\n';
    
    for (let i = 1; i < rows.length; i++) {
        const product = rows[i].cells[0].innerText;
        const description = rows[i].cells[1].innerText;
        const price = rows[i].cells[2].innerText;
        const quantity = rows[i].cells[3].querySelector('input').value || 0;
        
        if (quantity > 0) {
            const subtotal = (price * quantity).toFixed(2);
            content += product + '\n';
            content += 'Descripción: ' + description + '\n';
            content += 'Precio: $' + price + ' x Cantidad: ' + quantity + ' = $' + subtotal + '\n\n';
        }
    }
    
    content += '=====================================\n';
    content += 'TOTAL A COBRAR: $' + total + '\n';
    content += '=====================================\n';
    
    // Crear descarga del archivo
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', 'cuenta_de_cobro_' + new Date().getTime() + '.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    
    showSuccess('¡Cuenta de cobro descargada exitosamente!');
}

function addProduct() {
    const table = document.getElementById('productTable');
    const row = table.insertRow();
    
    const cell1 = row.insertCell(0);
    const cell2 = row.insertCell(1);
    const cell3 = row.insertCell(2);
    const cell4 = row.insertCell(3);
    
    cell1.innerHTML = '<input type="text" placeholder="Nombre producto" />';
    cell2.innerHTML = '<input type="text" placeholder="Descripción" />';
    cell3.innerHTML = '<input type="number" placeholder="Precio" step="0.01" />';
    cell4.innerHTML = '<input type="number" value="0" onchange="calculateTotal()" />';
}

function showSuccess(message) {
    const successDiv = document.querySelector('.success');
    successDiv.innerText = message;
    successDiv.style.display = 'block';
    setTimeout(() => {
        successDiv.style.display = 'none';
    }, 3000);
}
