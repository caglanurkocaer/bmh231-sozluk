const kartListesi = document.getElementById("kart-listesi");
const durumBilgisi = document.getElementById("durum-bilgisi");
let kavramlar = [];
const aramaKutusu = document.getElementById("arama");
const haftaDugmeleri = document.querySelectorAll(".hafta-dugmesi");
let seciliHafta = "Tümü";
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
    ornek.hidden = true;
 

    const ornekDugmesi = document.createElement("button");
    ornekDugmesi.type = "button";
    ornekDugmesi.className = "ornek-dugmesi";
    ornekDugmesi.textContent = "Örneği göster";

    ornekDugmesi.addEventListener("click", () => {
      ornek.hidden = !ornek.hidden;
      ornekDugmesi.textContent = ornek.hidden ? "Örneği göster" : "Örneği gizle";
    });
    kart.append(baslik, haftaEtiketi, ornekDugmesi, tanim, ornek);
    kartListesi.appendChild(kart);
  }
}
async function kavramlariYukle() {
  durumBilgisi.textContent = "Kavramlar yükleniyor...";
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();
    
    filtreleVeCiz();
  } catch (hata) {
    durumBilgisi.textContent = "Kavramlar yüklenirken bir hata oluştu: " + hata.message;
  }
}
function filtreleVeCiz() {
  const aranan = aramaKutusu.value.trim().toLocaleLowerCase("tr");

  const filtrelenmis = kavramlar.filter((kavram) => {
    const haftaUygun =
      seciliHafta === "Tümü" || ("Hafta " + kavram.hafta) === seciliHafta;

    const terimKucuk = kavram.terim.toLocaleLowerCase("tr");
    const tanimKucuk = kavram.tanim.toLocaleLowerCase("tr");
    const aramaUygun =
      aranan === "" || terimKucuk.includes(aranan) || tanimKucuk.includes(aranan);

    return haftaUygun && aramaUygun;
  });

  kartlariCiz(filtrelenmis);

  if (filtrelenmis.length === 0) {
    durumBilgisi.textContent = "Aramanıza uygun kavram yok.";
  } else {
    durumBilgisi.textContent = filtrelenmis.length + " kavram gösteriliyor";
  }
}

aramaKutusu.addEventListener("input", filtreleVeCiz);

for (const dugme of haftaDugmeleri) {
  dugme.addEventListener("click", () => {
    for (const diger of haftaDugmeleri) {
      diger.classList.remove("aktif");
    }
    dugme.classList.add("aktif");
    seciliHafta = dugme.textContent.trim();
    filtreleVeCiz();
  });
}
kavramlariYukle();
