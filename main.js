/* Electron main process */
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { getTKDangNhap, getNhanVien, addVePha, getCauHinh, addVePha_Huy }= require("./sql");

function createWindow() {
  const win = new BrowserWindow({
    width: 680,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  win.loadFile("index.html");
}

app.whenReady().then(() => {
  createWindow();

  // Đặt IPC ở đây để đảm bảo ipcMain đã sẵn sàng
  ipcMain.handle("add-ve-pha", async (event, data) => {
    const { pha, fkey, soKyHieu, soVeDienTu, bienSoXe, idDangNhap, idNhanVien, soLuongXe } = data;
    return await addVePha(pha, fkey, soKyHieu, soVeDienTu, bienSoXe, idDangNhap, idNhanVien, soLuongXe);
  });

  ipcMain.handle("add-ve-pha-huy", async (event, data) => {
    const { pha, idCauHinh, thoiGianHuy } = data;
    return await addVePha_Huy(pha, idCauHinh, thoiGianHuy);
  });

  ipcMain.handle("load-taikhoan-dangnhap", async (event, pha) => {
    try {
      const result = await getTKDangNhap(pha);
      return result;
    } catch (err) {
      console.error(err);
      return [];
    }
  });

  ipcMain.handle("load-nhanvien", async (event, pha) => {
    try {
      const result = await getNhanVien(pha);
      return result;
    } catch (err) {
      console.error(err);
      return [];
    }
  });

  ipcMain.handle("load-cauhinh", async (event, pha) => {
    try {
      const result = await getCauHinh(pha);
      return result;
    } catch (err) {
      console.error(err);
      return [];
    }
  });
});