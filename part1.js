const path = require("path");
const fs = require("fs");
const os = require("os");
const zlib = require("zlib");
const EventEmitter = require("events");
const { pipeline } = require("stream");

// 1
function showFileInfo() {
  console.log({ File: __filename, Dir: __dirname });
}

// 2
function getFileName(filePath) {
  return path.basename(filePath);
}

// 3
function buildPath(obj) {
  return path.format(obj);
}

// 4
function getExtension(filePath) {
  return path.extname(filePath);
}

// 5
function parsePath(filePath) {
  const result = path.parse(filePath);
  return { Name: result.name, Ext: result.ext };
}

// 6
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}

// 7
function joinSegments(...segments) {
  return path.join(...segments);
}

// 8
function resolvePath(filePath) {
  return path.resolve(filePath);
}

// 9
function joinTwoPaths(path1, path2) {
  return path.join(path1, path2);
}

// 10
function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log("Error:", err.message);
    } else {
      console.log("The " + path.basename(filePath) + " is deleted.");
    }
  });
}

// 11
function createFolder(folderPath) {
  fs.mkdirSync(folderPath);
  console.log("Success");
}

// 12
const myEmitter = new EventEmitter();
myEmitter.on("start", () => {
  console.log("Welcome event triggered!");
});

// 13
myEmitter.on("login", (username) => {
  console.log("User logged in: " + username);
});

// 14
function readFileSyncExample(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  console.log("the file content =>", content);
}

// 15
function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.log("Error:", err.message);
    } else {
      console.log("File saved");
    }
  });
}

// 16
function checkDirExists(dirPath) {
  return fs.existsSync(dirPath);
}

// 17
function getOsInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}

// 18
function readWithStream(filePath) {
  const readStream = fs.createReadStream(filePath, "utf-8");
  readStream.on("data", (chunk) => {
    console.log(chunk);
  });
}

// 19
function copyWithStreams(source, dest) {
  const readStream = fs.createReadStream(source);
  const writeStream = fs.createWriteStream(dest);
  readStream.pipe(writeStream);
  writeStream.on("finish", () => {
    console.log("File copied using streams");
  });
}

// 20
function compressFile(source, dest) {
  pipeline(
    fs.createReadStream(source),
    zlib.createGzip(),
    fs.createWriteStream(dest),
    (err) => {
      if (err) {
        console.log("Error:", err.message);
      } else {
        console.log("File compressed");
      }
    }
  );
}

// تجربة الدوال
showFileInfo();
console.log(getFileName("/user/files/report.pdf"));
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));
console.log(getExtension("/docs/readme.md"));
console.log(parsePath("/home/app/main.js"));
console.log(isAbsolutePath("/home/user/file.txt"));
console.log(joinSegments("src", "components", "App.js"));
console.log(resolvePath("./index.js"));
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
// deleteFile("./file.txt");
// createFolder("./myFolder");
myEmitter.emit("start");
myEmitter.emit("login", "Ahmed");
// readFileSyncExample("./notes.txt");
writeFileAsync("./async.txt", "Async save");
console.log(checkDirExists("./notes.txt"));
console.log(getOsInfo());
// readWithStream("./big.txt");
// copyWithStreams("./source.txt", "./dest.txt");
// compressFile("./data.txt", "./data.txt.gz");
