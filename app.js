const bones = [
  {
    id: "frontal",
    nome: "Osso frontal",
    regiao: "Crânio",
    tag: "Neurocrânio",
    gif: "img/frontal.gif",
    estruturas: ["Escama frontal", "Glabela", "Arcos superciliares", "Margem supraorbital"]
  },
  {
    id: "occipital",
    nome: "Osso occipital",
    regiao: "Crânio",
    tag: "Neurocrânio",
    gif: "img/occipital.gif",
    estruturas: ["Forame magno", "Côndilos occipitais", "Protuberância occipital externa"]
  },
  {
    id: "esfenoide",
    nome: "Esfenoide",
    regiao: "Crânio",
    tag: "Neurocrânio",
    gif: "img/esfenoide.gif",
    estruturas: ["Sela túrcica", "Asas maiores", "Asas menores", "Processos pterigoides"]
  },
  {
    id: "etmoide",
    nome: "Etmoide",
    regiao: "Crânio",
    tag: "Neurocrânio",
    gif: "img/etmoide.gif",
    estruturas: ["Lâmina cribiforme", "Crista galli", "Células etmoidais"]
  },
  {
    id: "parietal",
    nome: "Parietais",
    regiao: "Crânio",
    tag: "Neurocrânio",
    gif: "img/parietal.gif",
    estruturas: ["Face externa", "Face interna", "Borda sagital", "Borda escamosa"]
  },
  {
    id: "temporal",
    nome: "Temporais",
    regiao: "Crânio",
    tag: "Neurocrânio",
    gif: "img/temporal.gif",
    estruturas: ["Meato acústico externo", "Processo mastoide", "Processo estiloide", "Fossa mandibular"]
  },
  {
    id: "nasal",
    nome: "Nasais",
    regiao: "Face",
    tag: "Viscerocrânio",
    gif: "img/nasal.gif",
    estruturas: ["Corpo", "Borda superior", "Borda inferior"]
  },
  {
    id: "zigomatico",
    nome: "Zigomáticos",
    regiao: "Face",
    tag: "Viscerocrânio",
    gif: "img/zigomatico.gif",
    estruturas: ["Processo frontal", "Processo temporal", "Arco zigomático"]
  },
  {
    id: "maxila",
    nome: "Maxila",
    regiao: "Face",
    tag: "Viscerocrânio",
    gif: "img/maxila.gif",
    estruturas: ["Processo alveolar", "Seio maxilar", "Forame infraorbital", "Processo palatino"]
  },
  {
    id: "mandibula",
    nome: "Mandíbula",
    regiao: "Face",
    tag: "Viscerocrânio",
    gif: "img/mandibula.gif",
    estruturas: ["Corpo", "Ramo", "Ângulo", "Processo condilar", "Processo coronóide", "Forame mentual"]
  },
  {
    id: "hioide",
    nome: "Osso hioide",
    regiao: "Pescoço",
    tag: "Osso isolado",
    gif: "img/hioide.gif",
    estruturas: ["Corpo", "Corno maior", "Corno menor"]
  },
  {
    id: "atlas",
    nome: "Atlas",
    regiao: "Coluna vertebral",
    tag: "Cervical",
    gif: "img/atlas.gif",
    estruturas: ["Arco anterior", "Arco posterior", "Massas laterais"]
  },
  {
    id: "axis",
    nome: "Áxis",
    regiao: "Coluna vertebral",
    tag: "Cervical",
    gif: "img/axis.gif",
    estruturas: ["Dente do áxis", "Corpo vertebral", "Processo espinhoso"]
  },
  {
    id: "cervicais",
    nome: "Vértebras cervicais",
    regiao: "Coluna vertebral",
    tag: "Esqueleto axial",
    gif: "img/cervicais.gif",
    estruturas: ["Corpo vertebral", "Forame vertebral", "Processo espinhoso", "Processo transverso", "Forame transversário"]
  },
  {
    id: "toracicas",
    nome: "Vértebras torácicas",
    regiao: "Coluna vertebral",
    tag: "Esqueleto axial",
    gif: "img/toracicas.gif",
    estruturas: ["Corpo vertebral", "Fóveas costais", "Processo espinhoso", "Processo transverso"]
  },
  {
    id: "lombares",
    nome: "Vértebras lombares",
    regiao: "Coluna vertebral",
    tag: "Esqueleto axial",
    gif: "img/lombares.gif",
    estruturas: ["Corpo vertebral", "Forame vertebral", "Processo espinhoso", "Processo articular"]
  },
  {
    id: "sacro",
    nome: "Sacro",
    regiao: "Coluna vertebral",
    tag: "Esqueleto axial",
    gif: "img/sacro.gif",
    estruturas: ["Promontório", "Asa do sacro", "Crista sacral mediana", "Forames sacrais", "Canal sacral"]
  },
  {
    id: "coccix",
    nome: "Cóccix",
    regiao: "Coluna vertebral",
    tag: "Esqueleto axial",
    gif: "img/coccix.gif",
    estruturas: ["Base", "Ápice"]
  },
  {
    id: "esterno",
    nome: "Esterno",
    regiao: "Tórax",
    tag: "Esqueleto axial",
    gif: "img/esterno.gif",
    estruturas: ["Manúbrio", "Corpo do esterno", "Processo xifoide", "Incisura jugular"]
  },
  {
    id: "costelas",
    nome: "Costelas",
    regiao: "Tórax",
    tag: "Esqueleto axial",
    gif: "img/costelas.gif",
    estruturas: ["Cabeça", "Colo", "Tubérculo", "Corpo da costela", "Sulco costal"]
  },
  {
    id: "clavicula",
    nome: "Clavícula",
    regiao: "Membro superior",
    tag: "Cintura escapular",
    gif: "img/clavicula.gif",
    estruturas: ["Extremidade esternal", "Corpo", "Extremidade acromial", "Tubérculo conoide"]
  },
  {
    id: "escapula",
    nome: "Escápula",
    regiao: "Membro superior",
    tag: "Cintura escapular",
    gif: "img/escapula.gif",
    estruturas: ["Espinha da escápula", "Acrômio", "Processo coracoide", "Fossa supraespinal", "Fossa infraespinal", "Margem medial", "Margem lateral", "Incisura da escápula"]
  },
  {
    id: "humero",
    nome: "Úmero",
    regiao: "Membro superior",
    tag: "Braço",
    gif: "img/humero.gif",
    estruturas: ["Cabeça", "Tubérculo maior", "Tubérculo menor", "Sulco intertubercular", "Corpo", "Tróclea", "Capítulo", "Fossa coronóide", "Fossa do olecrano"]
  },
  {
    id: "radio",
    nome: "Rádio",
    regiao: "Membro superior",
    tag: "Antebraço",
    gif: "img/radio.gif",
    estruturas: ["Cabeça do rádio", "Corpo do rádio", "Tuberosidade do rádio", "Processo estilóide"]
  },
  {
    id: "ulna",
    nome: "Ulna",
    regiao: "Membro superior",
    tag: "Antebraço",
    gif: "img/ulna.gif",
    estruturas: ["Olécrano", "Processo coronóide", "Incisura radial", "Incisura troclear", "Corpo", "Cabeça da ulna"]
  },
  {
    id: "carpais",
    nome: "Ossos carpais",
    regiao: "Membro superior",
    tag: "Mão",
    gif: "img/carpais.gif",
    estruturas: ["Escafóide", "Semilunar", "Piramidal", "Pisiforme", "Trapézio", "Trapezoide", "Capitato", "Hamato"]
  },
  {
    id: "metacarpos",
    nome: "Metacarpos",
    regiao: "Membro superior",
    tag: "Mão",
    gif: "img/metacarpos.gif",
    estruturas: ["Base", "Corpo", "Cabeça"]
  },
  {
    id: "falanges-mao",
    nome: "Falanges da mão",
    regiao: "Membro superior",
    tag: "Mão",
    gif: "img/falanges-mao.gif",
    estruturas: ["Falange proximal", "Falange média", "Falange distal"]
  },
  {
    id: "osso-coxal",
    nome: "Osso coxal",
    regiao: "Pelve",
    tag: "Cintura pélvica",
    gif: "img/osso-coxal.gif",
    estruturas: ["Ílio", "Ísquio", "Púbis", "Crista ilíaca", "Acetábulo", "Forame obturado"]
  },
  {
    id: "femur",
    nome: "Fêmur",
    regiao: "Membro inferior",
    tag: "Coxa",
    gif: "img/femur.gif",
    estruturas: ["Cabeça", "Colo", "Trocânter maior", "Trocânter menor", "Corpo", "Linha áspera", "Côndilos"]
  },
  {
    id: "patela",
    nome: "Patela",
    regiao: "Membro inferior",
    tag: "Joelho",
    gif: "img/patela.gif",
    estruturas: ["Base", "Ápice", "Face articular"]
  },
  {
    id: "tibia",
    nome: "Tíbia",
    regiao: "Membro inferior",
    tag: "Perna",
    gif: "img/tibia.gif",
    estruturas: ["Côndilo medial", "Côndilo lateral", "Tuberosidade da tíbia", "Corpo da tíbia", "Maléolo medial"]
  },
  {
    id: "fibula",
    nome: "Fíbula",
    regiao: "Membro inferior",
    tag: "Perna",
    gif: "img/fibula.gif",
    estruturas: ["Cabeça da fíbula", "Corpo da fíbula", "Maléolo lateral"]
  },
  {
    id: "tarsais",
    nome: "Ossos do tarso",
    regiao: "Pé",
    tag: "Pé",
    gif: "img/tarsais.gif",
    estruturas: ["Calcâneo", "Tálus", "Navicular", "Cuneiforme medial", "Cuneiforme intermédio", "Cuneiforme lateral", "Cubóide"]
  },
  {
    id: "metatarsos",
    nome: "Metatarsos",
    regiao: "Pé",
    tag: "Pé",
    gif: "img/metatarsos.gif",
    estruturas: ["Base", "Corpo", "Cabeça"]
  },
  {
    id: "falanges-pe",
    nome: "Falanges do pé",
    regiao: "Pé",
    tag: "Pé",
    gif: "img/falanges-pe.gif",
    estruturas: ["Falange proximal", "Falange média", "Falange distal"]
  }
];

const grid = document.getElementById("bonesGrid");
const template = document.getElementById("boneCardTemplate");
const searchInput = document.getElementById("searchInput");
const themeBtn = document.getElementById("themeBtn");
const viewAllBtn = document.getElementById("viewAllBtn");
const installBtn = document.getElementById("installBtn");
const regionTabs = document.getElementById("regionTabs");

let deferredPrompt = null;
let currentRegion = "Todas";
let openCardId = null;

function storageKey(id) {
  return `osso-app-${id}`;
}

function saveBoneData(id, data) {
  localStorage.setItem(storageKey(id), JSON.stringify(data));
}

function loadBoneData(id) {
  try {
    return JSON.parse(localStorage.getItem(storageKey(id))) || { notes: "", photos: [], files: [] };
  } catch {
    return { notes: "", photos: [], files: [] };
  }
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    alert("Seu navegador não suporta leitura por voz.");
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "pt-BR";
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

function getRegions() {
  return ["Todas", "Crânio", "Face", "Pescoço", "Coluna vertebral", "Tórax", "Membro superior", "Pelve", "Membro inferior", "Pé"];
}

function renderRegionTabs() {
  regionTabs.innerHTML = "";
  getRegions().forEach(region => {
    const btn = document.createElement("button");
    btn.className = `region-tab ${currentRegion === region ? "active" : ""}`;
    btn.textContent = region;
    btn.addEventListener("click", () => {
      currentRegion = region;
      openCardId = null;
      renderRegionTabs();
      renderCards(searchInput.value);
    });
    regionTabs.appendChild(btn);
  });
}

function createStructureList(listElement, estruturas) {
  listElement.innerHTML = "";
  estruturas.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    listElement.appendChild(li);
  });
}

function renderCards(filter = "") {
  grid.innerHTML = "";
  const normalized = filter.trim().toLowerCase();

  bones
    .filter(b => {
      const matchesRegion = currentRegion === "Todas" || b.regiao === currentRegion;
      if (!matchesRegion) return false;
      if (!normalized) return true;
      const text = `${b.nome} ${b.regiao} ${b.tag} ${b.estruturas.join(" ")}`.toLowerCase();
      return text.includes(normalized);
    })
    .forEach(bone => {
      const node = template.content.cloneNode(true);
      const card = node.querySelector(".bone-card");
      const media = node.querySelector(".bone-card__media");
      const img = node.querySelector(".bone-gif");
      const tag = node.querySelector(".tag");
      const title = node.querySelector(".bone-title");
      const region = node.querySelector(".bone-region");
      const list = node.querySelector(".bone-list");
      const details = node.querySelector("details");
      const notes = node.querySelector(".notes");
      const photoInput = node.querySelector(".photo-input");
      const fileInput = node.querySelector(".file-input");
      const previewGallery = node.querySelector(".preview-gallery");
      const fileList = node.querySelector(".file-list");
      const saveBtn = node.querySelector(".save-btn");
      const exportBtn = node.querySelector(".export-btn");
      const speakBtn = node.querySelector(".speak-btn");

      const isOpen = openCardId === bone.id;
      const saved = loadBoneData(bone.id);

      tag.textContent = bone.tag;
      title.textContent = bone.nome;
      region.textContent = bone.regiao;
      notes.value = saved.notes || "";

      createStructureList(list, bone.estruturas);

      if (isOpen) {
        img.src = bone.gif;
        img.alt = `${bone.nome} em rotação`;
        img.onerror = () => {
          img.src = "img/placeholder.gif";
        };
        media.style.display = "block";
        details.open = true;
        card.classList.add("card-open");
      } else {
        media.style.display = "none";
        details.open = false;
        card.classList.remove("card-open");
      }

      function refreshGallery() {
        previewGallery.innerHTML = "";
        (saved.photos || []).forEach(src => {
          const image = document.createElement("img");
          image.src = src;
          image.alt = `Foto de ${bone.nome}`;
          previewGallery.appendChild(image);
        });
      }

      function refreshFiles() {
        fileList.innerHTML = "";
        if (!saved.files || !saved.files.length) {
          fileList.textContent = "Nenhum arquivo anexado.";
          return;
        }
        saved.files.forEach(name => {
          const div = document.createElement("div");
          div.textContent = `• ${name}`;
          fileList.appendChild(div);
        });
      }

      refreshGallery();
      refreshFiles();

      title.style.cursor = "pointer";
      title.addEventListener("click", () => {
        openCardId = openCardId === bone.id ? null : bone.id;
        renderCards(searchInput.value);
      });

      tag.style.cursor = "pointer";
      tag.addEventListener("click", () => {
        openCardId = openCardId === bone.id ? null : bone.id;
        renderCards(searchInput.value);
      });

      region.style.cursor = "pointer";
      region.addEventListener("click", () => {
        openCardId = openCardId === bone.id ? null : bone.id;
        renderCards(searchInput.value);
      });

      photoInput.addEventListener("change", async (e) => {
        const files = Array.from(e.target.files || []);
        for (const file of files) {
          const reader = new FileReader();
          await new Promise(resolve => {
            reader.onload = () => {
              saved.photos = saved.photos || [];
              saved.photos.push(reader.result);
              resolve();
            };
            reader.readAsDataURL(file);
          });
        }
        saveBoneData(bone.id, saved);
        refreshGallery();
      });

      fileInput.addEventListener("change", (e) => {
        const files = Array.from(e.target.files || []);
        saved.files = saved.files || [];
        files.forEach(file => saved.files.push(file.name));
        saveBoneData(bone.id, saved);
        refreshFiles();
      });

      saveBtn.addEventListener("click", () => {
        saved.notes = notes.value;
        saveBoneData(bone.id, saved);
        alert(`Anotações de ${bone.nome} salvas com sucesso.`);
      });

      exportBtn.addEventListener("click", () => {
        const content = `Osso: ${bone.nome}\nRegião: ${bone.regiao}\nEstruturas:\n- ${bone.estruturas.join("\n- ")}\n\nAnotações:\n${notes.value}`;
        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a");
        const url = URL.createObjectURL(blob);
        a.href = url;
        a.download = `${bone.id}-anotacoes.txt`;
        a.click();
        URL.revokeObjectURL(url);
      });

      speakBtn.addEventListener("click", () => {
        speakText(`${bone.nome}. ${bone.estruturas.join(", ")}`);
      });

      grid.appendChild(node);
    });
}

searchInput.addEventListener("input", () => {
  openCardId = null;
  renderCards(searchInput.value);
});

viewAllBtn.addEventListener("click", () => {
  currentRegion = "Todas";
  openCardId = null;
  searchInput.value = "";
  renderRegionTabs();
  renderCards();
  window.scrollTo({ top: document.querySelector(".bones-grid").offsetTop - 20, behavior: "smooth" });
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("osso-theme", document.body.classList.contains("light") ? "light" : "dark");
});

if (localStorage.getItem("osso-theme") === "light") {
  document.body.classList.add("light");
}

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove("hidden");
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.classList.add("hidden");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(console.error);
  });
}

renderRegionTabs();
renderCards();