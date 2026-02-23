let playerIds = ["P001", "P002", "P003","P004","P005"];
let playerNames = [
    "Nguyễn Văn A",
    "Trần Thị B",
    "Lê Văn C",
    "Phạm Văn D",
    "Hoàng Thị E ",
];
let playerJerseyNumbers = [10,7,8,9,11];

function printTeamRoster() {
    console.log(`Đội bóng hiện tại (${playerIds.length} cầu thủ ): `);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(
            `${i + 1}. ${playerIds[i]} - tên :${playerNames[i]}`
        );
    }
}
function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber){
    for(let i = 0; i < playerId.length;i++){
        if(playerId[i] === playerId){
            playerNames[i] = newName;
            playerJerseyNumbers[i] = newJerseyNumber;
            return true;
        }
    }
    return false;
}

printTeamRoster();
let caphat = prompt("Nhập mã cầu thủ muốn cập nhật (ví dụ: P001):");

let found = false;
for(let i = 0; i < playerIds.length;i++){
    if(playerIds[i] === caphat){
        found = true;

        let tenmoi = prompt("Nhập tên mới cầu thủ :");
        let aomoi = parseInt(prompt("Nhập số áo mới (1-99):"));

        if(aomoi < 1 || aomoi > 99 || isNaN(aomoi)){
            alert("Số áo không hợp lệ");
            break;
        }
        updatePlayerNameAndJersey(caphat,tenmoi,aomoi);
        alert("Cập nhật thành công !");
        printTeamRoster();
        break;
    }
}

if(!found){
    alert("Không tìm thấy cầu thủ với mã này ")
}