const processInput = (input: string | number) => {
  if (typeof input === "string") {
    const length = input.length;
    console.log(`${length} ký tự`);
  } else if (typeof input === "number") {
    if (input % 2 == 0) {
      console.log("Đây là số chẵn");
    } else {
      console.log("Đây là số lẻ");
    }
  }
};

processInput("LuciusLLL");
processInput(1);
processInput(2);
