const path = require("path");
const fs = require("fs");
const EventEmitter = require("events");
const os = require("os");
const zlib = require("zlib");
const { pipeline } = require("stream");

// 1) log current file path and directory
function logFileAndDir() {
  console.log({
    File: __filename,
    Dir: __dirname,
  });
}
logFileAndDir();

// 2) return file name from path
function getFileName(filePath) {
  return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf")); // report.pdf

// 3) build path from object
function buildPath(obj) {
  return path.join(obj.dir, obj.name + obj.ext);
}
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));

// 4) return file extension
function getExt(filePath) {
  return path.extname(filePath);
}
console.log(getExt("/docs/readme.md")); // .md

// 5) parse path and return name and ext
function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return {
    Name: parsed.name,
    Ext: parsed.ext,
  };
}
console.log(parsePath("/home/app/main.js"));

// 6) check if path is absolute
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}
console.log(isAbsolutePath("/home/user/file.txt")); // true

// 7) join multiple segments
function joinSegments(...segments) {
  return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));

// 8) resolve relative path to absolute
function resolvePath(relativePath) {
  return path.resolve(relativePath);
}
console.log(resolvePath("./index.js"));

// 9) join two paths
function joinTwoPaths(path1, path2) {
  return path.join(path1, path2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

// 10) delete file asynchronously
function deleteFile(filePath) {
  fs.unlink(filePath, function (err) {
    if (err) {
      console.log(err.message);
      return;
    }
    console.log("The " + path.basename(filePath) + " is deleted.");
  });
}
// make a temp file first then delete it
fs.writeFileSync("./temp.txt", "temp");
deleteFile("./temp.txt");

// 11) create folder synchronously
function createFolder(folderName) {
  if (!fs.existsSync(folderName)) {
    fs.mkdirSync(folderName);
  }
  console.log("Success");
}
createFolder("./myFolder");

// 12) event emitter for "start"
const myEmitter = new EventEmitter();

myEmitter.on("start", function () {
  console.log("Welcome event triggered!");
});

myEmitter.emit("start");

// 13) emit custom "login" event with username
myEmitter.on("login", function (username) {
  console.log("User logged in: " + username);
});

myEmitter.emit("login", "Ahmed");

// 14) read file synchronously
function readFileSyncExample(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  console.log(content);
}
readFileSyncExample("./notes.txt");

// 15) write asynchronously to a file
function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, function (err) {
    if (err) {
      console.log(err.message);
      return;
    }
    console.log("File written successfully");
  });
}
writeFileAsync("./async.txt", "Async save");

// 16) check if path exists
function checkExists(dirPath) {
  return fs.existsSync(dirPath);
}
console.log(checkExists("./notes.txt"));

// 17) OS platform and CPU architecture
function getOsInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch(),
  };
}
console.log(getOsInfo());

// 18) readable stream - read file in chunks
function readInChunks(filePath) {
  const stream = fs.createReadStream(filePath, { encoding: "utf8" });

  stream.on("data", function (chunk) {
    console.log(chunk);
  });

  stream.on("error", function (err) {
    console.log(err.message);
  });
}
readInChunks("./big.txt");

// 19) copy file using readable + writable streams
function copyWithStreams(source, dest) {
  const readable = fs.createReadStream(source);
  const writable = fs.createWriteStream(dest);

  readable.pipe(writable);

  writable.on("finish", function () {
    console.log("File copied using streams");
  });
}
copyWithStreams("./source.txt", "./dest.txt");

// 20) pipeline: read -> compress -> write
function compressFile(source, dest) {
  pipeline(
    fs.createReadStream(source),
    zlib.createGzip(),
    fs.createWriteStream(dest),
    function (err) {
      if (err) {
        console.log(err.message);
      } else {
        console.log("File compressed successfully");
      }
    }
  );
}
compressFile("./data.txt", "./data.txt.gz");
