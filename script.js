const container =
  document.getElementById("contentContainer");

const searchInput =
  document.getElementById("searchInput");

const modal =
  document.getElementById("modal");

const closeBtn =
  document.getElementById("closeBtn");

const modalTitle =
  document.getElementById("modalTitle");

const modalCategory =
  document.getElementById("modalCategory");

const modalDescription =
  document.getElementById("modalDescription");

const copyBtn =
  document.getElementById("copyBtn");

const loader =
  document.querySelector(".loader");

const themeToggle =
  document.getElementById("themeToggle");

const filterButtons =
  document.querySelectorAll(".filter-btn");

let ideas = [];


/* ================= FETCH DATA ================= */

async function fetchIdeas(){

  try{

    const response = await fetch(
      "https://sheetdb.io/api/v1/64ga4i5wcqumm"
    );

    ideas = await response.json();

    displayIdeas(ideas);

  }

  catch(error){

    console.log("ERROR:", error);

    container.innerHTML = `
      <h2 style="text-align:center;">
        Gagal mengambil data 😭
      </h2>
    `;

  }

  finally{

    if(loader){

      loader.style.opacity = "0";

      loader.style.pointerEvents = "none";

      setTimeout(() => {

        loader.style.display = "none";

      }, 500);

    }

  }

}


/* ================= DISPLAY ================= */

function displayIdeas(data){

  container.innerHTML = "";

  if(data.length === 0){

    container.innerHTML = `
      <h2 style="text-align:center;">
        Data kosong 😭
      </h2>
    `;

    return;

  }

  data.forEach((idea,index) => {

    let imageUrl =
      "https://picsum.photos/600/400?random=" + index;

    if(
      idea["KATEGORI KONTEN"] === "Edukasi"
    ){

      imageUrl =
        "https://picsum.photos/600/400?education";

    }

    else if(
      idea["KATEGORI KONTEN"] === "Dokumentasi"
    ){

      imageUrl =
        "https://picsum.photos/600/400?office";

    }

    else if(
      idea["KATEGORI KONTEN"] === "Pelayanan Publik"
    ){

      imageUrl =
        "https://picsum.photos/600/400?service";

    }

    const card =
      document.createElement("div");

    card.classList.add("bank-card");

    card.setAttribute(
      "data-aos",
      "zoom-in"
    );

    card.innerHTML = `

      <img
        src="${imageUrl}"
        class="card-image"
        alt="image"
      >

      <span class="category">
        ${idea["KATEGORI KONTEN"] || "Kategori"}
      </span>

      <h3>
        ${idea["JUDUL IDE KONTEN"] || "Tanpa Judul"}
      </h3>

      <p>
        ${
          idea["DESKRIPSI"]
          ?
          idea["DESKRIPSI"].substring(0,120) + "..."
          :
          "Tidak ada deskripsi"
        }
      </p>

      <button class="detail-btn">
        <i class="fa-solid fa-eye"></i>
        Lihat Detail
      </button>

    `;

    /* ================= DETAIL BUTTON ================= */

    const detailBtn =
      card.querySelector(".detail-btn");

    detailBtn.onclick = function(){

      /* OPEN MODAL */

      modal.style.display = "flex";

      document.body.style.overflow =
        "hidden";

      /* ANIMATION */

      modal.querySelector(
        ".modal-content"
      ).classList.remove("show-modal");

      setTimeout(() => {

        modal.querySelector(
          ".modal-content"
        ).classList.add("show-modal");

      }, 10);

      /* FILL CONTENT */

      modalTitle.innerText =
        idea["JUDUL IDE KONTEN"]
        || "Tanpa Judul";

      modalCategory.innerText =
        idea["KATEGORI KONTEN"]
        || "Kategori";

      modalDescription.innerText =
        idea["DESKRIPSI"]
        || "Tidak ada deskripsi";

      /* COPY BUTTON */

      copyBtn.onclick = function(){

        const textToCopy = `

${idea["JUDUL IDE KONTEN"]}

${idea["DESKRIPSI"]}

        `;

        navigator.clipboard.writeText(
          textToCopy
        );

        copyBtn.innerHTML =
          `<i class="fa-solid fa-check"></i> Berhasil Disalin`;

        setTimeout(() => {

          copyBtn.innerHTML =
            `<i class="fa-solid fa-copy"></i> Salin Teks`;

        }, 2000);

      };

    };

    container.appendChild(card);

  });

}


/* ================= SEARCH ================= */

if(searchInput){

  searchInput.addEventListener(
    "keyup",
    () => {

      const searchValue =
        searchInput.value.toLowerCase();

      const filteredIdeas =
        ideas.filter((idea) => {

          return (

            (
              idea["JUDUL IDE KONTEN"]
              || ""
            )
            .toLowerCase()
            .includes(searchValue)

            ||

            (
              idea["KATEGORI KONTEN"]
              || ""
            )
            .toLowerCase()
            .includes(searchValue)

          );

        });

      displayIdeas(filteredIdeas);

    }
  );

}


/* ================= FILTER ================= */

filterButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const activeBtn =
      document.querySelector(
        ".filter-btn.active"
      );

    if(activeBtn){

      activeBtn.classList.remove(
        "active"
      );

    }

    button.classList.add("active");

    const category =
      button.dataset.category;

    if(category === "all"){

      displayIdeas(ideas);

    }

    else{

      const filtered =
        ideas.filter((idea) => {

          return (
            idea["KATEGORI KONTEN"]
            === category
          );

        });

      displayIdeas(filtered);

    }

  });

});


/* ================= CLOSE MODAL ================= */

if(closeBtn){

  closeBtn.onclick = function(){

    modal.style.display = "none";

    document.body.style.overflow =
      "auto";

  };

}


/* ================= CLICK OUTSIDE ================= */

window.onclick = function(e){

  if(e.target === modal){

    modal.style.display = "none";

    document.body.style.overflow =
      "auto";

  }

};


/* ================= ESC BUTTON ================= */

document.addEventListener(
  "keydown",
  function(e){

    if(e.key === "Escape"){

      modal.style.display = "none";

      document.body.style.overflow =
        "auto";

    }

  }
);


/* ================= THEME ================= */

if(themeToggle){

  themeToggle.onclick = function(){

    document.body.classList.toggle(
      "light-mode"
    );

  };

}


/* ================= RUN ================= */

fetchIdeas();
/* ================= HERO SLIDER ================= */

const slides =
  document.querySelectorAll(".hero-slide");

let currentSlide = 0;

setInterval(() => {

  slides[currentSlide]
    .classList.remove("active");

  currentSlide++;

  if(currentSlide >= slides.length){

    currentSlide = 0;

  }

  slides[currentSlide]
    .classList.add("active");

}, 2000);