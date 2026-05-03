//Nama : Febby Khoirul Muslimin
//NIm : 2024150114
//Maatkul :Pemrograman Berorientasi Objek (6)

class Buku {
  constructor(judul) {
    this.judul = judul;
    this.dipinjam = false; 
  }
  pinjam() {
    this.dipinjam = true;
    console.log(`Buku "${this.judul}" sekarang sedang dipinjam.`);
  }

  kembalikan() {
    this.dipinjam = false;
    console.log(`Buku "${this.judul}" sudah dikembalikan.`);
  }

  // Cek status
  cekStatus() {
    const status = this.dipinjam ? "Kosong (Dipinjam)" : "Tersedia";
    console.log(`Status buku "${this.judul}": ${status}`);
  }
}

const buku1 = new Buku("Lentera Kegelapan");
const buku2 = new Buku("Andalusia");

buku1.cekStatus();   
buku1.pinjam();      
buku1.cekStatus();   
buku1.kembalikan();
