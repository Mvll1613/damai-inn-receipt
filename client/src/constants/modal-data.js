const modalConstant = {
  confirmationModalWording: {
    save: {
      header: 'Konfirmasi Simpan',
      desc: '<span style="line-height: 24px">Setelah disimpan, kwitansi <b>tidak dapat diubah</b>. Jika ada kesalahan, gunakan koreksi untuk menerbitkan kwitansi pengganti. Apakah Anda yakin?</span>'
    },
    correct: {
      header: 'Konfirmasi Koreksi',
      desc: '<span style="line-height: 24px">Kwitansi lama akan <b>dibatalkan</b> dan diganti dengan kwitansi baru ini. Kwitansi baru juga <b>tidak dapat diubah</b> setelah disimpan. Apakah Anda yakin?</span>'
    },
    void: {
      header: 'Batalkan Kwitansi?',
      desc: '<span style="line-height: 24px">Kwitansi yang dibatalkan tetap tersimpan sebagai arsip, tetapi <b>tidak dapat diaktifkan kembali</b>. Apakah Anda yakin?</span>'
    },
    cancel: {
      header: 'Keluar Halaman?',
      desc: '<span style="line-height: 24px">Semua data yang tidak tersimpan akan hilang jika Anda keluar halaman. Apakah Anda yakin?</span>'
    }
  }
}

export default modalConstant
