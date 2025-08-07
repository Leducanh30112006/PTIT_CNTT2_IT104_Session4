interface Student {
  name: string;
  age: number;
  email: string;
}

function infoStudent(student: Student): void {
  console.log(
    `Tôi tên là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email} `
  );
}

const sv1: Student = {
  name: "Anh",
  age: 18,
  email: "Anh@gmail.com",
};

infoStudent(sv1);
