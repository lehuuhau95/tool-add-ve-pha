Clone src về máy
Chạy lệnh npm install
-------------------------------------
Muốn run app thì chạy lệnh: npm start
-------------------------------------
Muốn build app thì chạy lệnh: npm run dist
- nếu chư có electron-builder thi cài và cấu hình như bên dưới
1️⃣.Cài Electron Builder npm install --save-dev electron-builder

2️⃣ Cập nhật package.json

Bạn thêm các trường sau vào package.json:

{ "name": "sql-exec-tool", "version": "1.0.0", "main": "main.js", "scripts": { "start": "electron .", "dist": "electron-builder" }, "build": { "appId": "com.example.sqlexectool", "productName": "SQL Executor Tool", "directories": { "output": "dist" }, "files": [ "**/*" ], "win": { "target": "nsis", "icon": "icon.ico" } }, "dependencies": { "mssql": "^9.1.0" }, "devDependencies": { "electron": "^28.0.0", "electron-builder": "^24.0.0" } }

Lưu ý:

icon.ico là icon của app (có thể bỏ nếu chưa có).

dist là thư mục output file .exe.
