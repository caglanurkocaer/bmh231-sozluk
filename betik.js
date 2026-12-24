const kartListesi = document.getElementById("kart-listesi");
const durumBilgisi = document.getElementById("durum-bilgisi");
let kavramlar = [];
function kartlariCiz(liste) {
  kartListesi.textContent = "";

  for (const kavram of liste) {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = kavram.terim + " ";

    const ingilizce = document.createElement("span");
    ingilizce.className = "ingilizce";
    ingilizce.textContent = kavram.ingilizce;
    baslik.appendChild(ingilizce);

    const haftaEtiketi = document.createElement("p");
    haftaEtiketi.className = "etiket";
    haftaEtiketi.textContent = "Hafta " + kavram.hafta;

    const tanim = document.createElement("p");
    tanim.textContent = kavram.tanim;

    const ornek = document.createElement("p");
    ornek.className = "ornek";
    const ornekBaslik = document.createElement("strong");
    ornekBaslik.textContent = "Örnek: ";
    ornek.appendChild(ornekBaslik);
    ornek.appendChild(document.createTextNode(kavram.ornek));

    kart.append(baslik, haftaEtiketi, tanim, ornek);
    kartListesi.appendChild(kart);
  }
}
async function kavramlariYukle() {
  durumBilgisi.textContent = "Kavramlar yükleniyor...";
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();
    kartlariCiz(kavramlar);
    durumBilgisi.textContent = kavramlar.length + " kavram gösteriliyor";
  } catch (hata) {
    durumBilgisi.textContent = "Kavramlar yüklenirken bir hata oluştu: " + hata.message;
  }
}

kavramlariYukle();
