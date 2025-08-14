// Problem-02 : Clean & Capitalize Characters

function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }
  let result = " ";

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    if (ch !== " ") {
      result += ch;
    }
  }
  return result.toUpperCase();
}

console.log(onlyCharacter(true));
