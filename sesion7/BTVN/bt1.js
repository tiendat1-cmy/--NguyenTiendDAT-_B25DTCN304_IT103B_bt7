
let playerIds = [];
let playerPositions = [];

let soLuong = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

while (isNaN(soLuong) || soLuong <= 0) {
    soLuong = parseInt(prompt("Vui lòng nhập số nguyên dương!"));
}

for (let i = 0; i < soLuong; i++) {
    let ma;
    let trungLap;

    do {
        trungLap = false;
        ma = prompt(`Nhập mã cầu thủ thứ ${i + 1}:`);

        if (ma === null || ma.trim() === "") {
            alert("Mã cầu thủ không được để trống!");
            trungLap = true;
            continue;
        }
        for (let j = 0; j < playerIds.length; j++) {
            if (playerIds[j] === ma) {
                alert("Mã cầu thủ đã tồn tại, nhập lại!");
                trungLap = true;
                break;
            }
        }

    } while (trungLap);

    let chon;
    let viTri = "";

    do {
        chon = prompt(
            "Chọn vị trí cầu thủ:\n" +
            "1. Thủ môn\n" +
            "2. Hậu vệ\n" +
            "3. Tiền vệ\n" +
            "4. Tiền đạo"
        );

        switch (chon) {
            case "1":
                viTri = "Thủ môn";
                break;
            case "2":
                viTri = "Hậu vệ";
                break;
            case "3":
                viTri = "Tiền vệ";
                break;
            case "4":
                viTri = "Tiền đạo";
                break;
            default:
                alert("Vui lòng chọn từ 1 đến 4!");
        }

    } while (viTri === "");
    playerIds.push(ma);
    playerPositions.push(viTri);
}

function printTeamRoster() {
    console.log(`Đội bóng hiện tại (${playerIds.length} cầu thủ ): `);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(
            `${i + 1}. ${playerIds[i]} - ${playerPositions[i]}`
        );
    }
}

function findPlayersByPosition(position) {
    let indexes = [];

    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            indexes.push(i);
        }
    }

    return indexes;
}

printTeamRoster();

let ketQua = findPlayersByPosition();
console.log(`Chỉ số cầu thủ chơi ${playerPositions} `, ketQua);
