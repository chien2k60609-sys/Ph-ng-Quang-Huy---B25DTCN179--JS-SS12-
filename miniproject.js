let students = [];

function validateStudent(id, name, age, gpa, status) {

    if (!id) {
        console.log("ID không được trống");
        return false;
    }

    let checkId = students.find(function(s) {
        return s.id === id;
    });

    if (checkId) {
        console.log("ID đã tồn tại");
        return false;
    }

    if (!name) {
        console.log("Tên không được trống");
        return false;
    }

    if (!Number.isInteger(age) || age < 16 || age > 60) {
        console.log("Tuổi phải từ 16-60 (số nguyên)");
        return false;
    }

    if (isNaN(gpa) || gpa < 0 || gpa > 10) {
        console.log("GPA phải từ 0-10");
        return false;
    }

    if (status !== "active" && status !== "inactive") {
        console.log('Status phải là "active" hoặc "inactive"');
        return false;
    }

    return true;
}

function createStudent() {
    let id = prompt("Nhập ID:");
    let name = prompt("Nhập tên:");
    let age = +prompt("Nhập tuổi:");
    let gpa = +prompt("Nhập GPA:");
    let status = prompt('Nhập status (active/inactive):');

    if (validateStudent(id, name, age, gpa, status)) {
        let student = {
            id: id,
            name: name,
            age: age,
            gpa: gpa,
            status: status,
            createdAt: Date.now(),
            updatedAt: null,
            deletedAt: null
        };

        students.push(student);
        console.log("Thêm thành công");
    }
}

function updateStudent() {
    let id = prompt("Nhập ID cần sửa:");

    let student = students.find(function(s) {
        return s.id === id;
    });

    if (!student) {
        console.log("Không tìm thấy");
        return;
    }

    let name = prompt("Tên mới (bỏ trống nếu không sửa):");
    let age = prompt("Tuổi mới:");
    let gpa = prompt("GPA mới:");

    if (name) {
        student.name = name;
    }

    if (age) {
        age = +age;
        if (Number.isInteger(age) && age >= 16 && age <= 60) {
            student.age = age;
        }
    }

    if (gpa) {
        gpa = +gpa;
        if (gpa >= 0 && gpa <= 10) {
            student.gpa = gpa;
        }
    }

    student.updatedAt = cxf;

    console.log("Cập nhật thành công");
}

function softDeleteStudent() {
    let id = prompt("Nhập ID cần xóa:");
    let confirmDelete = prompt("Bạn có chắc không? (yes/no)");

    if (confirmDelete !== "yes") {
        console.log("Đã hủy");
        return;
    }

    let student = students.find(function(s) {
        return s.id === id;
    });

    if (!student) {
        console.log("Không tìm thấy");
        return;
    }

    student.status = "inactive";
    student.deletedAt = Date.now();

    console.log("Đã soft delete");
}

function restoreStudent() {
    let id = prompt("Nhập ID cần phục hồi:");

    let student = students.find(function(s) {
        return s.id === id;
    });

    if (!student) {
        console.log("Không tìm thấy");
        return;
    }

    student.status = "active";
    student.deletedAt = null;
    student.updatedAt = Date.now();

    console.log("Phục hồi thành công");
}

let choice;

do {
    choice = +prompt(
    `==== STUDENT MANAGER ADVANCED ====
    1. Create Student
    2. Update Student
    3. Soft Delete Student
    4. Restore Student
    5. View Students
    6. Analytics Dashboard
    7. Exit`
    );

    switch (choice) {
        case 1:
            createStudent();
            break;
        case 2:
            updateStudent();
            break;
        case 3:
            softDeleteStudent();
            break;
        case 4:
            restoreStudent();
            break;
        case 5:
            break;
        case 6:
            break;
        case 7:
            console.log("Thoát chương trình");
            break;
        default:
            console.log("Lựa chọn không hợp lệ");
    }

} while (choice != 7);