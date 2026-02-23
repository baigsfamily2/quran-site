const API_BASE = "https://api.alquran.cloud/v1";

if (document.getElementById("surah-list")) {
  loadSurahList();
}

if (document.getElementById("ayahs")) {
  loadSurah();
}

async function loadSurahList() {
  const res = await fetch(`${API_BASE}/surah`);
  const data = await res.json();
  const container = document.getElementById("surah-list");
  container.innerHTML = "";
  data.data.forEach(surah => {
    const div = document.createElement("div");
    div.className = "surah-card";
    div.innerHTML = `<strong>${surah.number}. ${surah.englishName}</strong><br>
      <small>${surah.englishNameTranslation}</small>`;
    div.onclick = () => {
      window.location.href = `surah.html?number=${surah.number}`;
    };
    container.appendChild(div);
  });
}

async function loadSurah() {
  const params = new URLSearchParams(window.location.search);
  const number = params.get("number");
  const [arabicRes, transRes] = await Promise.all([
    fetch(`${API_BASE}/surah/${number}`),
    fetch(`${API_BASE}/surah/${number}/en.transliteration`)
  ]);
  const arabic = await arabicRes.json();
  const translit = await transRes.json();
  document.getElementById("surah-title").innerText =
    `${arabic.data.englishName} (${arabic.data.name})`;
  const container = document.getElementById("ayahs");
  container.innerHTML = "";
  arabic.data.ayahs.forEach((ayah, index) => {
    const div = document.createElement("div");
    div.className = "ayah";
    div.innerHTML = `
      <div class="arabic">${ayah.text}</div>
      <div class="transliteration">${translit.data.ayahs[index].text}</div>
    `;
    container.appendChild(div);
  });
}
