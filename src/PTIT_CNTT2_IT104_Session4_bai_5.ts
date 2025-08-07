type Person = {
  name: string;
  age: number;
};
type Employee = {
  employeeId: string;
  department: string;
};
type StaffMember = Person & Employee;

function printfStaffInfo(staff: StaffMember): void {
  console.log(
    `Nhân viên: ${staff.name} (${staff.age} tuổi), Mã nhân viên: ${staff.employeeId} - Phòng: ${staff.department}`
  );
}
const staff: StaffMember = {
  name: "A",
  age: 26,
  employeeId: "EMP01",
  department: "Kế toán",
};
printfStaffInfo(staff);
