// ==============================
// LẤY CÁC PHẦN TỬ HTML
// ==============================

const monthSelect = document.getElementById("month");
const yearSelect = document.getElementById("year");
const calendar = document.getElementById("calendar");
const todayBtn = document.getElementById("todayBtn");
const printBtn = document.getElementById("printBtn");
const excelBtn = document.getElementById("excelBtn");

// ==============================
// DANH SÁCH NHÂN VIÊN
// ==============================

let employees = JSON.parse(localStorage.getItem("employees"));

if (!employees) {
    employees = [];

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );
}
// Thêm lại hàm này
    function saveEmployees() {
        localStorage.setItem(
            "employees",
            JSON.stringify(employees)
        );
    }

// ==============================
// DANH SÁCH CA
// ==============================
const shifts = [
    { code: "OFF", label: "OFF | 00:00 - 00:00" },

    { code: "5401", label: "5401 | 08:30 - 12:30" },
    { code: "5402", label: "5402 | 09:00 - 13:00" },
    { code: "5403", label: "5403 | 08:00 - 17:00" },
    { code: "5404", label: "5404 | 22:00 - 06:00" },
    { code: "5405", label: "5405 | 04:00 - 12:30" },
    { code: "5406", label: "5406 | 04:30 - 13:00" },
    { code: "5407", label: "5407 | 05:00 - 13:30" },
    { code: "5408", label: "5408 | 05:30 - 14:00" },
    { code: "5409", label: "5409 | 06:00 - 14:30" },
    { code: "5410", label: "5410 | 06:30 - 15:00" },
    { code: "5411", label: "5411 | 07:00 - 15:30" },
    { code: "5412", label: "5412 | 07:30 - 16:00" },
    { code: "5413", label: "5413 | 08:00 - 16:30" },
    { code: "5414", label: "5414 | 08:30 - 17:00" },
    { code: "5415", label: "5415 | 09:00 - 17:30" },
    { code: "5416", label: "5416 | 09:30 - 18:00" },
    { code: "5417", label: "5417 | 10:00 - 18:30" },
    { code: "5418", label: "5418 | 10:30 - 19:00" },
    { code: "5419", label: "5419 | 11:00 - 19:30" },
    { code: "5420", label: "5420 | 11:30 - 20:00" },
    { code: "5421", label: "5421 | 12:00 - 20:30" },
    { code: "5422", label: "5422 | 12:30 - 21:00" },
    { code: "5423", label: "5423 | 13:00 - 21:30" },
    { code: "5424", label: "5424 | 13:30 - 22:00" },
    { code: "5425", label: "5425 | 14:00 - 22:30" },
    { code: "5426", label: "5426 | 14:30 - 23:00" },
    { code: "5427", label: "5427 | 15:00 - 23:30" },
    { code: "5428", label: "5428 | 15:30 - 00:00" },
    { code: "5429", label: "5429 | 08:30 - 17:30" },
    { code: "5430", label: "5430 | 09:00 - 18:00" },
    { code: "5431", label: "5431 | 03:00 - 11:30" },
    { code: "5432", label: "5432 | 03:30 - 12:00" },
    { code: "5433", label: "5433 | 04:00 - 20:00" },
    { code: "5434", label: "5434 | 04:00 - 21:00" },
    { code: "5435", label: "5435 | 04:00 - 22:00" },
    { code: "5436", label: "5436 | 05:00 - 20:00" },
    { code: "5437", label: "5437 | 05:00 - 21:00" },
    { code: "5438", label: "5438 | 05:00 - 22:00" },
    { code: "5439", label: "5439 | 06:00 - 22:00" },
    { code: "5440", label: "5440 | 02:00 - 10:00" },
    { code: "5441", label: "5441 | 21:00 - 05:00" },
    { code: "5444", label: "5444 | 08:30 - 18:00" },
    { code: "5445", label: "5445 | 04:00 - 12:30" },
    { code: "5446", label: "5446 | 04:00 - 12:30" },
    { code: "5447", label: "5447 | 04:00 - 12:30" },
    { code: "5448", label: "5448 | 04:00 - 12:30" },
    { code: "5449", label: "5449 | 00:00 - 00:00" },
    { code: "5450", label: "5450 | 07:00 - 21:00" },
    { code: "5451", label: "5451 | 08:00 - 17:45" },
    { code: "5452", label: "5452 | 08:30 - 18:15" },
    { code: "5453", label: "5453 | 04:00 - 08:00" },
    { code: "5454", label: "5454 | 05:00 - 09:00" },
    { code: "5455", label: "5455 | 06:00 - 10:00" },
    { code: "5456", label: "5456 | 07:00 - 11:00" },
    { code: "5457", label: "5457 | 08:00 - 12:00" },
    { code: "5458", label: "5458 | 09:00 - 13:00" },
    { code: "5459", label: "5459 | 10:00 - 14:00" },
    { code: "5460", label: "5460 | 11:00 - 15:00" },
    { code: "5461", label: "5461 | 12:00 - 16:00" },
    { code: "5462", label: "5462 | 13:00 - 17:00" },
    { code: "5463", label: "5463 | 14:00 - 18:00" },
    { code: "5464", label: "5464 | 15:00 - 19:00" },
    { code: "5465", label: "5465 | 16:00 - 20:00" },
    { code: "5466", label: "5466 | 17:00 - 21:00" },
    { code: "5467", label: "5467 | 18:00 - 22:00" },
    { code: "5468", label: "5468 | 04:00 - 10:00" },
    { code: "5469", label: "5469 | 05:00 - 11:00" },
    { code: "5470", label: "5470 | 06:00 - 12:00" },
    { code: "5471", label: "5471 | 07:00 - 13:00" },
    { code: "5472", label: "5472 | 08:00 - 14:00" },
    { code: "5473", label: "5473 | 09:00 - 15:00" },
    { code: "5474", label: "5474 | 10:00 - 16:00" },
    { code: "5475", label: "5475 | 11:00 - 17:00" },
    { code: "5476", label: "5476 | 12:00 - 18:00" },
    { code: "5477", label: "5477 | 13:00 - 19:00" },
    { code: "5478", label: "5478 | 14:00 - 20:00" },
    { code: "5479", label: "5479 | 15:00 - 21:00" },
    { code: "5480", label: "5480 | 16:00 - 22:00" },
    { code: "5482", label: "5482 | 07:15 - 17:00" },
    { code: "5483", label: "5483 | 16:30 - 20:30" },
    { code: "5485", label: "5485 | 12:15 - 22:00" },
    { code: "5486", label: "5486 | 07:30 - 14:30" },
    { code: "5487", label: "5487 | 08:00 - 15:00" },
    { code: "5488", label: "5488 | 14:30 - 21:30" },
    { code: "5489", label: "5489 | 15:00 - 22:00" },

    { code: "54LD", label: "54LD | 08:00 - 17:45" },
    { code: "55S2", label: "55S2 | 07:00 - 15:00" },
    { code: "55S3", label: "55S3 | 18:00 - 02:00" },
    { code: "55T2", label: "55T2 | 13:00 - 21:00" },
    { code: "55T5", label: "55T5 | 08:00 - 16:00" }

];

const shiftList = document.createElement("datalist");

shiftList.id = "shiftList";

shifts.forEach(shift => {

    const option = document.createElement("option");

    option.value = shift.code;

    option.label = shift.label;

    shiftList.appendChild(option);

});

document.body.appendChild(shiftList);
// ==============================
// THỨ TRONG TUẦN
// ==============================

const weekNames = [
    "T2",
    "T3",
    "T4",
    "T5",
    "T6",
    "T7",
    "CN"
];
// ==============================
// TẠO DANH SÁCH THÁNG
// ==============================
const STORAGE_KEY = "workSchedule";
for (let i = 1; i <= 12; i++) {

    const option = document.createElement("option");

    option.value = i;

    option.textContent = i;

    monthSelect.appendChild(option);

}

// ==============================
// TẠO DANH SÁCH NĂM
// ==============================

for (let i = 2024; i <= 2035; i++) {

    const option = document.createElement("option");

    option.value = i;

    option.textContent = i;

    yearSelect.appendChild(option);

}
// ==============================
// THÁNG HIỆN TẠI
// ==============================

const today = new Date();

monthSelect.value = today.getMonth() + 1;

yearSelect.value = today.getFullYear();
// ==============================
// SỰ KIỆN
// ==============================

monthSelect.addEventListener("change", renderCalendar);

yearSelect.addEventListener("change", renderCalendar);

todayBtn.addEventListener("click", () => {

    monthSelect.value = today.getMonth() + 1;

    yearSelect.value = today.getFullYear();

    renderCalendar();

});

printBtn.addEventListener("click", () => {

    window.print();

});
excelBtn.addEventListener("click", exportExcel);
// ==============================
// HIỂN THỊ LẦN ĐẦU
// ==============================

// ==============================
// HIỂN THỊ LỊCH
// ==============================

function renderCalendar() {

    calendar.innerHTML = "";

    const month = parseInt(monthSelect.value);

    const year = parseInt(yearSelect.value);

    // Ngày đầu tháng

    const firstDay = new Date(year, month - 1, 1);

    // Thứ của ngày đầu tháng

    let startDay = firstDay.getDay();

    if (startDay === 0) {

        startDay = 7;

    }

    // Lùi về thứ Hai đầu tiên

    const firstMonday = new Date(firstDay);

    firstMonday.setDate(firstMonday.getDate() - (startDay - 1));

    // Ngày cuối tháng

    const lastDay = new Date(year, month, 0);

    // Bắt đầu sinh lịch

    let current = new Date(firstMonday);

    while (true) {

        createWeek(current, month);

        current.setDate(current.getDate() + 7);

        if (current > lastDay && current.getDay() === 1) {

            break;

        }

    }

}
// ==============================
// TẠO 1 BẢNG CHO MỖI TUẦN
// ==============================

function createWeek(startDate, currentMonth){

    const weekDiv = document.createElement("div");
    weekDiv.className = "week";

    const table = document.createElement("table");

    // ==========================
    // HEADER
    // ==========================

    const headerRow = document.createElement("tr");

    const firstCell = document.createElement("th");
    firstCell.className = "employee-header  ";
    firstCell.textContent = "Nhân viên";

    headerRow.appendChild(firstCell);

    let temp = new Date(startDate);

    for(let i = 0; i < 7; i++){

        const th = document.createElement("th");

        // Nếu ngày không thuộc tháng đang chọn
        if((temp.getMonth() + 1) !== currentMonth){

            th.classList.add("outside");

        }

        // Nếu là hôm nay
        if(
            temp.getDate() === today.getDate() &&
            temp.getMonth() === today.getMonth() &&
            temp.getFullYear() === today.getFullYear()
        ){
            th.classList.add("today");
        }

        const name = document.createElement("div");
        name.className = "day-name";
        name.textContent = weekNames[i];

        const date = document.createElement("div");
        date.className = "day-date";
        date.textContent =
            temp.getDate() + "/" + (temp.getMonth() + 1);

        const noteBtn = document.createElement("span");

            noteBtn.textContent = " 📝";

            noteBtn.className = "note-btn";

        const noteKey =
            temp.getFullYear() + "_" +
            (temp.getMonth()+1) + "_" +
            temp.getDate();

        noteBtn.onclick = () => {

            const text = prompt(
                "Nhập ghi chú",
                notes[noteKey] || ""
            );

            if(text === null) return;

            notes[noteKey] = text;

            saveNotes(notes);

            renderCalendar();

        };

        if(notes[noteKey]){

            noteBtn.style.color = "red";

            noteBtn.title = notes[noteKey];

        }

        date.appendChild(noteBtn);
        th.appendChild(name);
        th.appendChild(date);

        headerRow.appendChild(th);

        temp.setDate(temp.getDate() + 1);

    }

    table.appendChild(headerRow);
        // ==========================
    // DÒNG NHÂN VIÊN
    // ==========================

employees.forEach(emp=>{

        const tr = document.createElement("tr");

        // Tên nhân viên

        const tdName = document.createElement("td");
        tdName.className = "employee";

        const span = document.createElement("span");
        span.textContent = emp.name;

        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️";
        editBtn.className = "edit-btn";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";
        deleteBtn.className = "delete-btn";

        // Sửa tên
        editBtn.onclick = () => {

            const newName = prompt("Nhập tên mới:", emp.name);

            if (!newName || newName.trim() === "") return;

            const index = employees.findIndex(e => e.id === emp.id);

            if (index !== -1) {
                employees[index].name = newName.trim();
}

            saveEmployees();

            renderCalendar();
        };

        // Xóa nhân viên
        deleteBtn.onclick = () => {

            if (!confirm("Bạn có chắc muốn xóa nhân viên này?")) return;

            const index = employees.findIndex(e => e.id === emp.id);

            employees.splice(index, 1);

            saveEmployees();

            renderCalendar();
        };

        tdName.appendChild(span);
        tdName.appendChild(editBtn);
        tdName.appendChild(deleteBtn);

        tr.appendChild(tdName);

        let day = new Date(startDate);

        for(let i = 0; i < 7; i++){

            const td = document.createElement("td");

            if((day.getMonth() + 1) !== currentMonth){

                td.classList.add("outside");

            }
            const select = document.createElement("input");

            select.type = "text";

            select.className = "shift-input";

            select.placeholder = "Mã ca";

            const listId = "shiftList";

            select.setAttribute("list", listId);

            const key =
                emp.id + "_" +
                day.getFullYear() + "_" +
                (day.getMonth()+1) + "_" +
                day.getDate();
            if(schedule[key]){
    select.value = schedule[key];
}

    select.addEventListener("input", () => {

        const value = select.value.toUpperCase();

        const found = shifts.find(s => s.code === value);

        if(found){

            schedule[key] = found.code;

        }else{

            delete schedule[key];

        }

        saveData(schedule);

        updateColor(select);

});

    // Cập nhật màu ngay khi tạo
    updateColor(select);

            td.appendChild(select);

            tr.appendChild(td);

            day.setDate(day.getDate() + 1);

        }

        table.appendChild(tr);

    });
        weekDiv.appendChild(table);

    calendar.appendChild(weekDiv);

}
function loadData(){

    const data = localStorage.getItem(STORAGE_KEY);

    if(data){

        return JSON.parse(data);

    }

    return {};

}
function saveData(data){

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
    );

}
let schedule = loadData();

const NOTE_KEY = "workNotes";

function loadNotes(){

    const data = localStorage.getItem(NOTE_KEY);

    return data ? JSON.parse(data) : {};

}

function saveNotes(notes){

    localStorage.setItem(
        NOTE_KEY,
        JSON.stringify(notes)
    );

}

let notes = loadNotes();

renderCalendar();

function updateColor(select){

    select.classList.remove("s","c","off");

    if(select.value === "S"){

        select.classList.add("s");

    }
    else if(select.value === "C"){

        select.classList.add("c");

    }
    else if(select.value === "OFF"){

        select.classList.add("off");

    }

}

const addBtn = document.getElementById("addEmployeeBtn");

if(addBtn){

    addBtn.onclick = () => {

        const input = document.getElementById("employeeInput");

        const name = input.value.trim();

        if(name === ""){

            alert("Vui lòng nhập tên nhân viên!");

            input.focus();

            return;
        }

        // Không cho trùng tên
        if(employees.some(emp => emp.name === name)){

            alert("Nhân viên đã tồn tại!");

            return;
        }

        employees.push({
            id: Date.now(),
            name: name
        });

        saveEmployees();

        input.value = "";

        renderCalendar();
    };

}
const input = document.getElementById("employeeInput");

if(input){

    input.addEventListener("keypress",function(e){

        if(e.key === "Enter"){

            document.getElementById("addEmployeeBtn").click();

        }

    });

}
function exportExcel(){

    const month = parseInt(monthSelect.value);
    const year = parseInt(yearSelect.value);

    let data = [];

    let header = ["Nhân viên"];

    const days = new Date(year, month, 0).getDate();

    for(let d = 1; d <= days; d++){

        header.push(d + "/" + month);

    }

    data.push(header);

    employees.forEach(emp=>{

        let row = [];

        row.push(emp.name);

        for(let d = 1; d <= days; d++){

            const key =
                emp.id + "_" +
                year + "_" +
                month + "_" +
                d;

            row.push(schedule[key] || "");

        }

        data.push(row);

    });

    const ws = XLSX.utils.aoa_to_sheet(data);

    const wb = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        wb,
        ws,
        "Phân ca"
    );

    XLSX.writeFile(
        wb,
        "Lich_Phan_Ca_" +
        month +
        "_" +
        year +
        ".xlsx"
    );

}