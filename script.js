
// const API_URL = "https://localhost:5156/api/invoice";

// document.addEventListener('DOMContentLoaded', function () {
//     fetch(API_URL)
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error("Network response was not ok");
//             }
//             return response.json();
//         })
//         .then(data => {
//             let html = '<ul>';

//             if (data.items && data.items.length > 0) {
//                 data.items.forEach(item => {
//                     html += `<li>${item.name} - $${item.price}</li>`;
//                 });
//             } else {
//                 html += '<li>No items found</li>';
//             }

//             html += '</ul>';
//             document.getElementById('invoice-container').innerHTML = html;
//         })
//         .catch(error => {
//             console.error("Failed to load invoice:", error);
//         });
// });



const API_URL = "http://localhost:5156/api/invoice";

document.addEventListener('DOMContentLoaded', function () {

    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then(data => {

            const container = document.getElementById('invoice-container');
            const totalContainer = document.getElementById('total-container');

            if (!data.items || data.items.length === 0) {
                container.innerHTML = "<p>No items found.</p>";
                return;
            }

            let total = 0;

            let html = `
                <table>
                    <tr>
                        <th>Item</th>
                        <th>Price</th>
                    </tr>
            `;

            data.items.forEach(item => {
                total += item.price;

                html += `
                    <tr>
                        <td>${item.name}</td>
                        <td>$${item.price.toFixed(2)}</td>
                    </tr>
                `;
            });

            html += `</table>`;

            container.innerHTML = html;
            totalContainer.innerHTML = `<div class="total">Total: $${total.toFixed(2)}</div>`;
        })
        .catch(error => {
            console.error("Failed to load invoice:", error);
            document.getElementById('invoice-container').innerHTML =
                "<p style='color:red;'>Failed to load invoice.</p>";
        });
});