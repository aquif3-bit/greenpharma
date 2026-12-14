/* ============================================================================
   GREEN PHARMA & SURGICALS — Dedicated Searchable Product Catalogue Logic
   Displays ONLY clean S.No. + Product Name (zero item codes, zero stock/qty, zero duplicates)
   ============================================================================ */

(function () {
  const PAGE_SIZE = 120;
  let allProducts = [];
  let filteredProducts = [];
  let activeAlpha = "ALL";
  let searchQuery = "";
  let sortMode = "az";
  let currentPage = 1;
  let showAllMode = false;

  const searchInput = document.getElementById("catalogSearchInput");
  const clearBtn = document.getElementById("catalogClearBtn");
  const sortSelect = document.getElementById("catalogSortSelect");
  const alphaBar = document.getElementById("catalogAlphaBar");
  const directoryGrid = document.getElementById("catalogDirectoryGrid");
  const emptyState = document.getElementById("catalogEmptyState");
  const resetAllBtn = document.getElementById("catalogResetAllBtn");
  const resultMeta = document.getElementById("catalogResultMeta");
  const countBadge = document.getElementById("catalogCountBadge");
  const paginationEl = document.getElementById("catalogPagination");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  // Mobile nav toggle
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      mobileNav.setAttribute("aria-hidden", String(!open));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Bilingual EN | HI labels for header & overview
  const HI_LABELS = {
    catNavHome: "होम",
    catNavDivisions: "4 डिवीजन",
    catNavMap: "रांची मैप",
    navCatalogue: "कैटलॉग",
    navWa: "WhatsApp ऑर्डर",
    catEyebrow: "स्थापित 1985 · 41 वर्षों का विश्वास · रांची",
    catTitle: "प्रोडक्ट कैटलॉग",
    catOverview:
      "ग्रीन फार्मा एंड सर्जिकल्स 1985 से रांची का विश्वसनीय थोक फार्मास्युटिकल और सर्जिकल वितरक है। नीचे स्वच्छ उत्पाद नाम खोजें या संपूर्ण PDF डाउनलोड करें।",
    catDownloadPdf: "कैटलॉग PDF डाउनलोड करें",
    catEnquireWa: "WhatsApp पर पूछताछ करें"
  };
  const enSnapshots = new Map();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    enSnapshots.set(el.dataset.i18n, el.textContent);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      document.documentElement.lang = lang;
      document.querySelectorAll(".lang-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.lang === lang);
      });
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        el.textContent = lang === "hi" && HI_LABELS[key] ? HI_LABELS[key] : enSnapshots.get(key) || el.textContent;
      });
    });
  });

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightMatch(name, tokens) {
    let safe = escapeHtml(name);
    if (!tokens.length) return safe;
    tokens.forEach((tok) => {
      if (!tok) return;
      const escaped = tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(`(${escaped})`, "gi");
      safe = safe.replace(rx, "<mark>$1</mark>");
    });
    return safe;
  }

  function buildAlphaButtons() {
    if (!alphaBar) return;
    const letters = ["ALL", "0-9"];
    for (let c = 65; c <= 90; c++) letters.push(String.fromCharCode(c));

    alphaBar.innerHTML = letters
      .map(
        (ch) =>
          `<button type="button" class="alpha-pill${ch === activeAlpha ? " active" : ""}" data-alpha="${ch}">${
            ch === "ALL" ? "All" : ch
          }</button>`
      )
      .join("");

    alphaBar.querySelectorAll(".alpha-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAlpha = btn.dataset.alpha;
        currentPage = 1;
        showAllMode = false;
        alphaBar.querySelectorAll(".alpha-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyFilters();
      });
    });
  }

  function applyFilters() {
    const tokens = searchQuery
      .trim()
      .toUpperCase()
      .split(/\s+/)
      .filter(Boolean);

    filteredProducts = allProducts.filter((name) => {
      if (activeAlpha === "0-9") {
        if (!/^[0-9]/.test(name)) return false;
      } else if (activeAlpha !== "ALL") {
        if (!name.startsWith(activeAlpha)) return false;
      }
      if (tokens.length) {
        for (let i = 0; i < tokens.length; i++) {
          if (!name.includes(tokens[i])) return false;
        }
      }
      return true;
    });

    if (sortMode === "za") {
      filteredProducts.sort((a, b) => b.localeCompare(a));
    } else if (sortMode === "short") {
      filteredProducts.sort((a, b) => a.length - b.length || a.localeCompare(b));
    } else if (sortMode === "long") {
      filteredProducts.sort((a, b) => b.length - a.length || a.localeCompare(b));
    } else if (tokens.length === 1) {
      const tok = tokens[0];
      filteredProducts.sort((a, b) => {
        const ra = a.startsWith(tok) ? 0 : a.includes(" " + tok) ? 1 : 2;
        const rb = b.startsWith(tok) ? 0 : b.includes(" " + tok) ? 1 : 2;
        return ra - rb || a.localeCompare(b);
      });
    } else {
      filteredProducts.sort((a, b) => a.localeCompare(b));
    }

    renderDirectory(tokens);
  }

  function renderDirectory(tokens) {
    if (!directoryGrid || !paginationEl) return;

    const totalMatches = filteredProducts.length;
    if (clearBtn) clearBtn.hidden = searchQuery.trim().length === 0;

    if (totalMatches === 0) {
      directoryGrid.innerHTML = "";
      directoryGrid.hidden = true;
      if (emptyState) emptyState.hidden = false;
      paginationEl.innerHTML = "";
      if (resultMeta) resultMeta.textContent = "0 matching products";
      return;
    }

    directoryGrid.hidden = false;
    if (emptyState) emptyState.hidden = true;

    const totalPages = showAllMode ? 1 : Math.max(1, Math.ceil(totalMatches / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;

    const startIdx = showAllMode ? 0 : (currentPage - 1) * PAGE_SIZE;
    const endIdx = showAllMode ? totalMatches : Math.min(totalMatches, startIdx + PAGE_SIZE);
    const pageSlice = filteredProducts.slice(startIdx, endIdx);

    // Split page slice into two clean balanced columns (S.No. + Product Name ONLY)
    const mid = Math.ceil(pageSlice.length / 2);
    const cols = [pageSlice.slice(0, mid), pageSlice.slice(mid)];

    directoryGrid.innerHTML = cols
      .filter((col) => col.length > 0)
      .map((col, colIdx) => {
        const rowsHtml = col
          .map((name, i) => {
            const sno = startIdx + (colIdx === 0 ? 0 : mid) + i + 1;
            const waText = encodeURIComponent(
              `Hello Green Pharma & Surgicals, please confirm availability & wholesale rate for: ${name}`
            );
            return `
              <tr>
                <td class="col-sno">${sno}.</td>
                <td class="col-name">
                  <a href="https://wa.me/918789784560?text=${waText}" target="_blank" rel="noopener noreferrer" class="catalog-item-link" title="Enquire on WhatsApp">
                    ${highlightMatch(name, tokens)}
                  </a>
                </td>
              </tr>`;
          })
          .join("");

        return `
          <div class="catalog-col-card">
            <table class="catalog-table">
              <thead>
                <tr>
                  <th class="col-sno">S.No.</th>
                  <th>Product Name</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>`;
      })
      .join("");

    if (resultMeta) {
      resultMeta.textContent = `Showing ${startIdx + 1}–${endIdx} of ${totalMatches.toLocaleString()} product names`;
    }

    // Pagination buttons
    if (totalMatches <= PAGE_SIZE && !showAllMode) {
      paginationEl.innerHTML = "";
      return;
    }

    const controls = [];
    if (!showAllMode) {
      controls.push(
        `<button type="button" class="page-btn" id="prevPageBtn" ${currentPage <= 1 ? "disabled" : ""}>&larr; Previous</button>`
      );
      controls.push(
        `<span class="page-indicator">Page <strong>${currentPage}</strong> of <strong>${totalPages}</strong></span>`
      );
      controls.push(
        `<button type="button" class="page-btn" id="nextPageBtn" ${currentPage >= totalPages ? "disabled" : ""}>Next &rarr;</button>`
      );
      if (totalMatches <= 600) {
        controls.push(`<button type="button" class="page-btn page-btn-all" id="showAllBtn">Show All ${totalMatches} Matches</button>`);
      }
    } else {
      controls.push(`<button type="button" class="page-btn" id="paginateBtn">Back to Paginated View (${PAGE_SIZE}/page)</button>`);
    }

    paginationEl.innerHTML = controls.join("");

    const prevBtn = document.getElementById("prevPageBtn");
    const nextBtn = document.getElementById("nextPageBtn");
    const showAllBtn = document.getElementById("showAllBtn");
    const paginateBtn = document.getElementById("paginateBtn");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (currentPage > 1) {
          currentPage--;
          renderDirectory(tokens);
          window.scrollTo({ top: 180, behavior: "smooth" });
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (currentPage < totalPages) {
          currentPage++;
          renderDirectory(tokens);
          window.scrollTo({ top: 180, behavior: "smooth" });
        }
      });
    }
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        showAllMode = true;
        renderDirectory(tokens);
      });
    }
    if (paginateBtn) {
      paginateBtn.addEventListener("click", () => {
        showAllMode = false;
        currentPage = 1;
        renderDirectory(tokens);
      });
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      currentPage = 1;
      showAllMode = false;
      applyFilters();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      currentPage = 1;
      showAllMode = false;
      applyFilters();
      if (searchInput) searchInput.focus();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      sortMode = e.target.value || "az";
      currentPage = 1;
      applyFilters();
    });
  }

  if (resetAllBtn) {
    resetAllBtn.addEventListener("click", () => {
      searchQuery = "";
      activeAlpha = "ALL";
      sortMode = "az";
      currentPage = 1;
      showAllMode = false;
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "az";
      buildAlphaButtons();
      applyFilters();
    });
  }

  // Load clean product JSON
  fetch("assets/catalogue-products.json")
    .then((res) => res.json())
    .then((data) => {
      allProducts = Array.isArray(data.products) ? data.products : [];
      if (countBadge) {
        countBadge.textContent = `${allProducts.length.toLocaleString()} Clean Product Names`;
      }
      buildAlphaButtons();
      applyFilters();
    })
    .catch(() => {
      if (resultMeta) resultMeta.textContent = "Unable to load catalogue data.";
    });
})();
