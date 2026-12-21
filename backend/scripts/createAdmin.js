require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");
const User = require("../src/models/User");

function ask(question) {
  return new Promise(resolve => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(question, answer => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

function askPassword(question) {
  return new Promise(resolve => {
    const stdin = process.stdin;
    const stdout = process.stdout;
    stdout.write(question);
    let value = "";
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    function onData(char) {
      if (char === "\u0003") {
        stdin.setRawMode(false);
        process.exit(1);
      }
      if (char === "\r" || char === "\n") {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.removeListener("data", onData);
        stdout.write("\n");
        resolve(value);
      } else if (char === "\u007f" || char === "\b") {
        value = value.slice(0, -1);
      } else if (char >= " ") {
        value += char;
      }
    }

    stdin.on("data", onData);
  });
}

async function main() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured in backend .env");
  }

  const name = await ask("Admin display name: ");
  const email = (await ask("Admin email: ")).toLowerCase();
  const password = await askPassword("Create admin password (minimum 12 characters): ");

  if (!name || !email.includes("@") || password.length < 12) {
    throw new Error("Enter a name, valid email and password with at least 12 characters.");
  }

  await mongoose.connect(process.env.MONGODB_URI);

  const existing = await User.findOne({ email }).select("+password");
  const hashedPassword = await bcrypt.hash(password, 12);

  if (existing) {
    existing.name = name;
    existing.password = hashedPassword;
    existing.role = "admin";
    existing.isActive = true;
    await existing.save();
    console.log("Existing account updated with administrator access.");
  } else {
    await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
      isActive: true
    });
    console.log("Administrator account created successfully.");
  }
}

main()
  .catch(error => {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState) await mongoose.disconnect();
  });
