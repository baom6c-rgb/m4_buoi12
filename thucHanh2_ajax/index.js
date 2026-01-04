// =========================
// CREATE NEW SMARTPHONE
// =========================
function addNewSmartPhone() {
    let producer = $('#producer').val();
    let model = $('#model').val();
    let price = $('#price').val();

    let newSmartphone = {
        producer: producer,
        model: model,
        price: price
    };

    $.ajax({
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        type: "POST",
        data: JSON.stringify(newSmartphone),
        url: "http://localhost:8080/api/smartphones",
        success: successHandler
    });

    event.preventDefault();
}



// =========================
// READ LIST (DISPLAY LIST)
// =========================
function successHandler() {
    $.ajax({
        type: "GET",
        url: "http://localhost:8080/api/smartphones",
        success: function (data) {
            let content = '<table id="display-list" border="1"><tr>' +
                '<th>Producer</th>' +
                '<th>Model</th>' +
                '<th>Price</th>' +
                '<th>Edit</th>' +            // ⭐ NEW
                '<th>Delete</th>' +
                '</tr>';

            for (let i = 0; i < data.length; i++) {
                content += getSmartphone(data[i]);
            }

            content += "</table>";

            document.getElementById('smartphoneList').innerHTML = content;
            document.getElementById('smartphoneList').style.display = "block";
            document.getElementById('add-smartphone').style.display = "none";
            document.getElementById('update-smartphone').style.display = "none";   // ⭐ NEW
            document.getElementById('title').style.display = "block";

            document.getElementById('display').style.display = "none";
            document.getElementById('display-create').style.display = "inline-block";
        }
    });
}



// =========================
// SHOW CREATE FORM
// =========================
function displayFormCreate() {
    document.getElementById('smartphoneList').style.display = "none";
    document.getElementById('add-smartphone').style.display = "block";
    document.getElementById('update-smartphone').style.display = "none"; // ⭐ NEW
    document.getElementById('display-create').style.display = "none";
    document.getElementById('title').style.display = "none";
}



// =========================
// RENDER SMARTPHONE ROW
// =========================
function getSmartphone(smartphone) {

    // ⭐ NEW — thêm nút Edit
    return `
        <tr>
            <td>${smartphone.producer}</td>
            <td>${smartphone.model}</td>
            <td>${smartphone.price}</td>

            <td class="btn">
                <button onclick="showUpdateForm(${smartphone.id}, '${smartphone.producer}', '${smartphone.model}', ${smartphone.price})">
                    Edit
                </button>
            </td>

            <td class="btn">
                <button class="deleteSmartphone" onclick="deleteSmartphone(${smartphone.id})">
                    Delete
                </button>
            </td>
        </tr>
    `;
}



// =========================
// DELETE SMARTPHONE
// =========================
function deleteSmartphone(id) {
    $.ajax({
        type: "DELETE",
        url: `http://localhost:8080/api/smartphones/${id}`,
        success: successHandler
    });
}



// =========================
// ⭐ NEW — SHOW UPDATE FORM
// =========================
function showUpdateForm(id, producer, model, price) {

    $("#update-id").val(id);
    $("#update-producer").val(producer);
    $("#update-model").val(model);
    $("#update-price").val(price);

    $("#update-smartphone").show();
    $("#add-smartphone").hide();
    $("#smartphoneList").hide();
    $("#title").hide();
}



// =========================
// ⭐ NEW — UPDATE SMARTPHONE (AJAX PUT)
// =========================
function updateSmartphone() {

    let id = $("#update-id").val();
    let producer = $("#update-producer").val();
    let model = $("#update-model").val();
    let price = $("#update-price").val();

    let updatedPhone = {
        producer: producer,
        model: model,
        price: price
    };

    $.ajax({
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        type: "PUT",
        url: `http://localhost:8080/api/smartphones/${id}`,
        data: JSON.stringify(updatedPhone),
        success: function () {
            $("#update-smartphone").hide();
            successHandler();
        }
    });

    event.preventDefault();
}


function backToList() {
    $("#update-smartphone").hide();
    $("#add-smartphone").hide();
    $("#title").show();
    successHandler(); // load danh sách lại
}
