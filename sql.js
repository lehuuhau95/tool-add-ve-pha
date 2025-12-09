/* Code gọi stored */
const sql = require("mssql");

const dbConfigs = {
  DB1: {
    user: "sa",
    password: "Vnpt@123",
    server: "10.91.13.115",
    port: 3003,
    database: "quanlyve_phadinhkhao",
    options: { encrypt: false },
  },
  DB2: {
    user: "user",
    password: "pass",
    server: "server_name_cua_ban",
    port: 3003,
    database: "ten_db_cua_ban",
    options: { encrypt: false },
  },
};

async function execStoredThemVE(config, fkey, soKyHieu, soVeDienTu, bienSoXe, idDangNhap, idNhanVien, soLuongXe) {
  const pool = await sql.connect(config);
  const result = await pool
    .request()
    .input("fkey", fkey)
    .input("kyhieu", soKyHieu)
    .input("sovedientu", soVeDienTu)
    .input("biensoxe", bienSoXe)
    .input("id_dangnhap", idDangNhap)
    .input("id_nhanvien", idNhanVien)
    .input("soluongxe", soLuongXe)
    .execute("HOADON_SUCO_THEMMOI");
  await pool.close();
  return result;
}

async function addVePha(pha, fkey, soKyHieu, soVeDienTu, bienSoXe, idDangNhap, idNhanVien, soLuongXe) {
  let logs = [];

  if (pha == "Dinh_Khao")
  {
    try {
      await execStoredThemVE(dbConfigs.DB1, fkey, soKyHieu, soVeDienTu, bienSoXe, idDangNhap, idNhanVien, soLuongXe);
      logs.push(`✔ Đình Khao: Thêm vé thành công`);
    } catch (err) {
      logs.push(`❌ Lỗi Đình Khao: ${err.message}`);
    }
  }
  else
  {
    try {
      await execStoredThemVE(dbConfigs.DB2, fkey, soKyHieu, soVeDienTu, bienSoXe, idDangNhap, idNhanVien, soLuongXe);
      logs.push(`✔ Đại Ngãi: Thêm vé thành công`);
    } catch (err) {
      logs.push(`❌ Lỗi Đại Ngãi: ${err.message}`);
    }
  }
  return logs;
};

async function queryDB(config, query) {
  try {
    const pool = await sql.connect(config);
    const result = await pool.request().query(query);
    await pool.close();
    return result.recordset;  // Trả về mảng dữ liệu
  } catch (err) {
    console.error("Query Error:", err);
    throw err;
  }
}

async function getTKDangNhap(pha) {
  const query = `
    SELECT ID, TenDangNhap
    FROM DANHSACHDANGNHAP
    WHERE HOATDONG = 1
    ORDER BY ID
  `;

  if (pha == "Dinh_Khao")
  {
    return await queryDB(dbConfigs.DB1, query);
  }
  else
  {
    return await queryDB(dbConfigs.DB2, query);
  }
  
}

async function getNhanVien(pha) {
  const query = `
    SELECT ID, Ten
    FROM DANHSACHNHANVIEN
    WHERE HOATDONG = 1
    ORDER BY ID
  `;

  if (pha == "Dinh_Khao")
  {
    return await queryDB(dbConfigs.DB1, query);
  }
  else
  {
    return await queryDB(dbConfigs.DB2, query);
  }
  
}

async function getCauHinh(pha) {
  const query = `
    SELECT id_cauhinhphathanh, kyhieu
    FROM cauhinhphathanh
    WHERE HOATDONG = 1
    ORDER BY id_cauhinhphathanh
  `;

  if (pha == "Dinh_Khao")
  {
    return await queryDB(dbConfigs.DB1, query);
  }
  else
  {
    return await queryDB(dbConfigs.DB2, query);
  }
  
}

async function addVePha_Huy(pha, idCauHinh, thoiGianHuy) {
  let logs = [];

  if (pha == "Dinh_Khao")
  {
    try {
      const query = `
        INSERT INTO vehuy(id_dichvu, mauso, kyhieu, soluong, thoidiemhuy, id_bo, tenbo,  id_nhanvien, tendichvu)
        SELECT ch.id_dichvu, ch.mauso, ch.kyhieu, 1, '${thoiGianHuy}', ch.id_bo, b.tenbo, 1,  dv.tendichvu
        FROM cauhinhphathanh ch
        INNER JOIN danhmucbo b on b.id = ch.id_bo
        INNER JOIN danhmucdichvu dv on dv.id = ch.id_dichvu
        WHERE id_cauhinhphathanh = ${idCauHinh};
      `;
      await queryDB(dbConfigs.DB1, query);
      logs.push(`✔ Đình Khao: Thêm vé hủy thành công`);
    } catch (err) {
      logs.push(`❌ Lỗi Đình Khao: ${err.message}`);
    }
  }
  else
  {
    try {
      const query = `
        INSERT INTO vehuy(id_dichvu, mauso, kyhieu, soluong, thoidiemhuy, id_bo, tenbo,  id_nhanvien, tendichvu)
        SELECT ch.id_dichvu, ch.mauso, ch.kyhieu, 1, '${thoiGianHuy}', ch.id_bo, b.tenbo, 1,  dv.tendichvu
        FROM cauhinhphathanh ch
        INNER JOIN danhmucbo b on b.id = ch.id_bo
        INNER JOIN danhmucdichvu dv on dv.id = ch.id_dichvu
        WHERE id_cauhinhphathanh = ${idCauHinh};
      `;
      queryDB(dbConfigs.DB2, query);
      logs.push(`✔ Đại Ngãi: Thêm vé hủy thành công`);
    } catch (err) {
      logs.push(`❌ Lỗi Đại Ngãi: ${err.message}`);
    }
  }
  return logs;
};

module.exports = {
  addVePha,
  getTKDangNhap,
  getNhanVien,
  getCauHinh,
  addVePha_Huy
};