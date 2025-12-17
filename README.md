
# Multi-Project Repository (Spring Boot / Node.js / React / React Native)

This repository contains multiple projects built using **Spring Boot**, **Node.js**, **React**, and **React Native**.

To keep the repository **clean, lightweight, and professional**, all auto-generated, build, and dependency files are excluded from version control.

---

## 📂 Project Structure (Example)

/
├── springboot-project/
├── node-project/
├── react-project/
├── react-native-project/
└── README.md

---

## ❌ Excluded Files & Why

The following are NOT pushed to GitHub because they:
- Can be regenerated anytime
- Increase repository size
- Are machine/environment specific

### Common
- node_modules/
- .env
- *.log
- .DS_Store

### Spring Boot
- target/
- .classpath
- .project
- .settings/

### React / Node
- build/
- dist/
- .next/
- .cache/

### React Native
- android/build/
- android/app/build/
- ios/Pods/
- ios/build/

---

## 🚀 How to Run Projects After Cloning

### Clone Repository
git clone <repo-url>
cd <project-folder>

### Spring Boot
cd springboot-project
mvn clean install
mvn spring-boot:run

### Node.js
cd node-project
npm install
npm start

### React
cd react-project
npm install
npm start

### React Native
cd react-native-project
npm install
npx react-native start

---

## 📦 Dependency Management
- Node / React / React Native → package.json
- Spring Boot → pom.xml or build.gradle

---

## ✅ Best Practice
Ignoring dependencies and build files is an **industry standard** and recommended by GitHub.
