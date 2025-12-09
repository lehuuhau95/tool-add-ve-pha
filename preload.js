/* Bridge giữa frontend & backend */
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
addVePha: (pha, fkey, soKyHieu, soVeDienTu, bienSoXe, idDangNhap, idNhanVien, soLuongXe) => ipcRenderer.invoke('add-ve-pha', { pha, fkey, soKyHieu, soVeDienTu, bienSoXe, idDangNhap, idNhanVien, soLuongXe }),
addVePha_Huy: (pha, idCauHinh, thoiGianHuy) => ipcRenderer.invoke('add-ve-pha-huy', { pha, idCauHinh, thoiGianHuy }),
loadTKDangNhap: (pha) => ipcRenderer.invoke("load-taikhoan-dangnhap", pha),
loadNhanVien: (pha) => ipcRenderer.invoke("load-nhanvien", pha),
loadCauHinh: (pha) => ipcRenderer.invoke("load-cauhinh", pha)
});