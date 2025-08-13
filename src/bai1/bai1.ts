enum weekDays {
    // enum : là một cách khai báo 
    //  cách tạo một nhóm giá trị cố định có tên
    Monday = "Thứ Hai",
    Tuesday = "Thứ Ba",
    Wednesday = "Thứ Tư",
    Thursday = "Thứ Năm",
    Friday = "Thứ Sáu",
    Saturday = "Thứ Bảy",
    Sunday = "Chủ Nhật"
}

for (const day in weekDays) {
    console.log(weekDays[day as keyof typeof weekDays]);
}
