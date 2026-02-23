let tenCauthu = [];
let danhSachsoban = [];

const addPlayer = (name, goal) => {
    name = prompt("nhập vào tên cầu thủ");
    tenCauthu.push(name);
    goal = Number(prompt("nhập vào số bàn thắng "));
    danhSachsoban.push(goal);
    console.log("Đã thêm cầu thủ...");
};

const showSquad = () => {
    for (let i = 0; i < tenCauthu.length; i++) {
        console.log(`${i + 1} .${tenCauthu(i)} - ${danhSachsoban(i)} bàn `);
    }
};

const getToalGoals = (sum) => {
    for (let i = 0; i < danhSachsoban.length; i++) {
        sum += danhSachsoban(i);
    }
    return;
}
const findMostGoals = (max) => {
    max = danhSachsoban.Math().max();
    return;
}
console.log("--- QUẢN LÝ ĐỘI BÓNG ---");
let Choice;
do {
    Choice = prompt(`
    1. Nhập cầu thủ mới
    2. Xem danh sách đội hình
    3. Xem thành tích toàn đội
    4. Tìm Vua phá lưới
    0. Thoát`)
    switch (Choice) {
        case "1":
            addPlayer();
            break;
        case "2":
            showSquad();

            break;
        case "3":
            getTotalGoals();

            break;
        case "4":
            findMostGoals();
            break;
        case "0":
            console.log("thoát chương trình");
            break;
        default:
            console.log("chỉ chọn từ 0 và 1");
            break;
    }
} while (Choice !== "4");






