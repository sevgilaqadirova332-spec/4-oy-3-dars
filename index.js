// 1-masala
// const path = require("path")
// let arrPath = path.join("/home", "user", "documents")
// let arrPathh = path.join("notes.txt")
// let arr = path.join(arrPath, arrPathh)
// console.log(arr);


// 2-masala

// const path = require("path");

// function myFunc(arr) {
//   let result = "";
//   for (const ext of arr) {
//     result += path.extname(ext) + "\n";
//   }
//   return result;
// }
// console.log(myFunc(["document.pdf", "photo.jpeg", "archive.zip"]))
// console.log(myFunc(["document.txt", "package.json", "index.js"]));


// 3-masala
// const path = require ("path")
// const file = ("D:/movies/horror/movie.mkv")
// const newFile = "E:" + file.slice(2)
// console.log(newFile);

// 4-masala

// qay birisini olishni bilmadim shunga ikkalasini ham yozdim
// const path = require("path")
// const orginalPath = "D:/movie/harror/movie.mkv"
// let sum = path.parse(orginalPath)
// console.log(sum.dir);
// const os = require("os")
// console.log(os.homedir());


// 5 - masala

// const os = require("os");
// const interfaces = os.networkInterfaces();


// for (const name in interfaces) {
//   interfaces[name].forEach((x) => {
//     if (x.family === "IPv4") {
//       console.log(
// `Interface: ${name} \n IP: ${x.address} \n MAC: ${x.mac}`
//       );
//     }
//   });
// }

// const  fs = require("fs");
// fs.openSync("home.js", "w");