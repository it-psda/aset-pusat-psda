/**
 * =================================================================
 * DATABASE ASET DIGITAL PUSAT - UPT PSDA
 * =================================================================
 * File ini berfungsi sebagai CDN (Content Delivery Network) pribadi.
 * Cukup panggil script ini sekali di header website, lalu gunakan
 * class khusus untuk memanggil aset.
 */

(function() {
    // 1. DATABASE SVG (Simpan semua kode path atau data URI di sini)
    const SVG_ASSETS = {
        // Logo Utama dari file yang Anda unggah
        "logoUpt": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABAAAAAQACAYAAAB/HSuDAAAACXBIWXMAAAsTAAALEwEAmpwYAAAHhmlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4xLWMwMDEgNzkuMTQ2Mjg5OSwgMjAyMy8wNi8yNS0yMDowMTo1NSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6SXB0YzR4bXBFeHQ9Imh0dHA6Ly9pcHRjLm9yZy9zdGQvSXB0YzR4bXBFeHQvMjAwOC0wMi0yOS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cD...", 
        
        // Contoh Icon Home (Format SVG Path agar ringan)
        "iconHome": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.69-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" /><path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75v4.5a.75.75 0 01-.75.75H4.875A1.875 1.875 0 013 20.225v-6.103c.03-.028.06-.056.091-.086L12 5.432z" /></svg>`,
        
        // Contoh Icon User
        "iconUser": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clip-rule="evenodd" /></svg>`
    };

    // 2. FUNGSI RENDER (Otomatis menyuntikkan aset ke HTML)
    function injectAssets() {
        // Cari semua elemen dengan class 'svg-load'
        const targets = document.querySelectorAll('.svg-load');
        
        targets.forEach(el => {
            const assetName = el.getAttribute('data-asset');
            const customClass = el.getAttribute('data-class') || '';
            
            if (SVG_ASSETS[assetName]) {
                const content = SVG_ASSETS[assetName];
                
                // Jika isinya adalah Data URI (Gambar), gunakan tag <img>
                if (content.startsWith('data:image')) {
                    el.innerHTML = `<img src="${content}" class="${customClass}" style="width:100%; height:auto;" alt="${assetName}">`;
                } 
                // Jika isinya kode SVG, masukkan langsung dan tambahkan class jika ada
                else {
                    el.innerHTML = content;
                    const svgEl = el.querySelector('svg');
                    if (svgEl && customClass) {
                        customClass.split(' ').forEach(cls => svgEl.classList.add(cls));
                    }
                }
            }
        });
    }

    // 3. JALANKAN SAAT HALAMAN SELESAI DIMUAT
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectAssets);
    } else {
        injectAssets();
    }

    // Expose database ke window jika ingin diakses manual lewat JS lain
    window.PSDA_ASSETS = SVG_ASSETS;

})();
