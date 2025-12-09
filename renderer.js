/* Code giao diện (HTML/JS) */
function showForm() {
  let pha = document.getElementById("pha").value;

  document.getElementById("formNhap").style.display = pha ? "grid" : "none";
  document.getElementById("btnContainer").style.display = pha ? "block" : "none";
  document.getElementById('soluongxe').value = 1;
  document.getElementById('fkey').value = "";
  document.getElementById('kyhieu').value = "";
  document.getElementById('sovedientu').value = "";
  document.getElementById('biensoxe').value = "";
  if (pha) {
    loadTKDangNhap(pha);
    loadNhanVien(pha);
  }
}

function showForm_Huy() {
  let pha = document.getElementById("pha_Huy").value;

  document.getElementById("formNhap_Huy").style.display = pha ? "grid" : "none";
  document.getElementById("btnContainer_Huy").style.display = pha ? "block" : "none";
  document.getElementById('thoigianhuy').value = "";
  if (pha) {
    loadKyHieu(pha);
  }
}

function confirmAdd() {
  const pha = document.getElementById("pha").value;
  const tenPha = document.getElementById("pha").options[document.getElementById("pha").selectedIndex].text;
  const fkey = document.getElementById("fkey").value;
  const soKyHieu = document.getElementById("kyhieu").value;
  const soVeDienTu = document.getElementById("sovedientu").value;
  const bienSoXe = document.getElementById("biensoxe").value;
  const idDangNhap = document.getElementById("id_dangnhap").value;
  const tkDangNhap = document.getElementById("id_dangnhap").options[document.getElementById("id_dangnhap").selectedIndex].text;
  const idNhanVien = document.getElementById("id_nhanvien").value;
  const tenNhanVien = document.getElementById("id_nhanvien").options[document.getElementById("id_nhanvien").selectedIndex].text;
  const soLuongXe = document.getElementById("soluongxe").value;

  if (!pha || !fkey || !soKyHieu || !soVeDienTu || !bienSoXe || !idDangNhap || !idNhanVien || !soLuongXe) {
    Swal.fire({
      icon: "warning",
      text: "Vui lòng nhập đầy đủ thông tin!"
    });
    return;
  }

  const msg =
    `Phà: ${tenPha}\n` +
    `FKey: ${fkey}\n` +
    `Ký hiệu: ${soKyHieu}\n` +
    `Số vé điện tử (No): ${soVeDienTu}\n` +
    `Biển số xe: ${bienSoXe}\n` +
    `Tài khoản bán: ${tkDangNhap}\n` +
    `Nhân viên bán: ${tenNhanVien}\n` +
    `Số lượng xe: ${soLuongXe}`;

    Swal.fire({
        title: "Xác nhận",
        html: msg.replace(/\n/g, "<br>"),
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Thêm",
        cancelButtonText: "Hủy",
        customClass: { 
          htmlContainer: "swal-left-text", 
          actions: 'swal-actions-space' },
        preConfirm: () => {
            Swal.showLoading();   // hiện loading

            return addVePha(pha, fkey, soKyHieu, soVeDienTu, bienSoXe, idDangNhap, idNhanVien, soLuongXe);
        }
    }).then(result => {
        if (result.isConfirmed) {
            Swal.close(); // tắt loading
        }
    });
}

function confirmAdd_Huy() {
  const pha = document.getElementById("pha_Huy").value;
  const tenPha = document.getElementById("pha_Huy").options[document.getElementById("pha_Huy").selectedIndex].text;
  const idCauHinh = document.getElementById("id_cauhinh").value;
  const kyHieu = document.getElementById("id_cauhinh").options[document.getElementById("id_cauhinh").selectedIndex].text;
  const thoiGianHuy = document.getElementById("thoigianhuy").value;

  if (!pha || !idCauHinh || !thoigianhuy) {
    Swal.fire({
      icon: "warning",
      text: "Vui lòng nhập đầy đủ thông tin!"
    });
    return;
  }

  const msg =
    `Phà: ${tenPha}\n` +
    `Ký hiệu hủy: ${kyHieu}\n` +
    `Thời gian hủy: ${thoiGianHuy}`;

    Swal.fire({
        title: "Xác nhận",
        html: msg.replace(/\n/g, "<br>"),
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Thêm vé hủy",
        cancelButtonText: "Hủy",
        customClass: { 
          htmlContainer: "swal-left-text", 
          actions: 'swal-actions-space' },
        preConfirm: () => {
            Swal.showLoading();   // hiện loading

            return addVePha_Huy(pha, idCauHinh, thoiGianHuy);
        }
    }).then(result => {
        if (result.isConfirmed) {
            Swal.close(); // tắt loading
        }
    });
}

async function addVePha(pha, fkey, soKyHieu, soVeDienTu, bienSoXe, idDangNhap, idNhanVien, soLuongXe) {
  // TODO: Gọi stored procedure hoặc API của bạn tại đây
  const logs = await window.api.addVePha(pha, fkey, soKyHieu, soVeDienTu, bienSoXe, idDangNhap, idNhanVien, soLuongXe);
  document.getElementById("log").innerText = logs.join("\n");
}

async function addVePha_Huy(pha, idCauHinh, thoiGianHuy) {
  // TODO: Gọi stored procedure hoặc API của bạn tại đây
  const logs = await window.api.addVePha_Huy(pha, idCauHinh, toSqlDate(thoiGianHuy));
  document.getElementById("log_Huy").innerText = logs.join("\n");
}

async function loadTKDangNhap(pha) {
  const select = $("#id_dangnhap");

  // Gọi IPC tới main
  const data = await window.api.loadTKDangNhap(pha);

  // Reset select
  select.empty();
  select.append(new Option("-- Chọn tài khoản --", ""));

  data.forEach(row => {
    select.append(new Option(row.TenDangNhap, row.ID));
  });

  // Kích hoạt Select2
  select.select2({
    width: "100%",
    placeholder: "Chọn tài khoản",
    allowClear: true
  });
}

async function loadNhanVien(pha) {
  const select = $("#id_nhanvien");

  // Gọi IPC tới main
  const data = await window.api.loadNhanVien(pha);

  // Reset select
  select.empty();
  select.append(new Option("-- Chọn nhân viên --", ""));

  data.forEach(row => {
    select.append(new Option(row.Ten, row.ID));
  });

  // Kích hoạt Select2
  select.select2({
    width: "100%",
    placeholder: "Chọn nhân viên",
    allowClear: true
  });
}

async function loadKyHieu(pha) {
  const select = $("#id_cauhinh");

  // Gọi IPC tới main
  const data = await window.api.loadCauHinh(pha);

  // Reset select
  select.empty();
  select.append(new Option("-- Chọn ký hiệu --", ""));

  data.forEach(row => {
    select.append(new Option(row.kyhieu, row.id_cauhinhphathanh));
  });

  // Kích hoạt Select2
  select.select2({
    width: "100%",
    placeholder: "Chọn ký hiệu",
    allowClear: true
  });
}

function toSqlDate(vnDate) {
    // vnDate: "dd/MM/yyyy HH:mm"
    const [datePart, timePart] = vnDate.split(" ");
    const [d, m, y] = datePart.split("/");

    // Thêm ":00" cho giây nếu chưa có
    const time = timePart.length === 5 ? timePart + ":00" : timePart;

    return `${y}-${m}-${d} ${time}`;
}
