
const search = document.getElementById("search");

search.addEventListener("input", function () {

    const value = search.value.toLowerCase();

    const rows = document.querySelectorAll("#employeeList tr");

    rows.forEach(function (row) {

        const employee = row.textContent.toLowerCase();

        row.style.display = employee.includes(value)
            ? ""
            : "none";

    });

});
