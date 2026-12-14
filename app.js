/* ==========================================================================
   GREEN PHARMA & SURGICALS — RANCHI, JHARKHAND (EST. 1978)
   360° 3D Medical Cross, Factory->Truck->Store->3-Way Van Fork, Pharma Telemetry
   ========================================================================== */

(() => {
  "use strict";

  const WA_BASE = "https://wa.me/918789784560";
  const MAPS_DIRECTIONS_URL =
    "https://www.google.com/maps/search/?api=1&query=Ayesha+Tower+Beside+Dr+Fatehullah+Masjid+Dr+Fatehullah+Road+Main+Road+Ranchi+834001";

  const CATALOGUE_LINES = [
    {
      id: "oral-solids",
      num: "01",
      title: "Tablets, Capsules & Oral Solids",
      sector: "pharma",
      sectorLabel: "HSN 3004",
      location: "Climate-Controlled Ambient Bay (15°C–25°C)",
      metaTag: "Aluminum Blister · Sustained Release · Soft-Gel",
      thumb: "assets/pharma-formulations.png",
      summary:
        "Deep buffer inventories across Cardiology & Hypertension (beta-blockers, ACE inhibitors, ARBs, statins), Diabetology (Metformin, DPP-4, SGLT2), Anti-Infectives, and GI/PPI formulations.",
      specs: [
        { label: "HSN Code", value: "HSN 3004 / 3003" },
        { label: "Storage Zone", value: "15°C–25°C Climate-Controlled" },
        { label: "Presentations", value: "Alu-Alu Blister, ER/SR, Soft-Gel" },
        { label: "Traceability", value: "FEFO Batch & Expiry on GST Bill" }
      ]
    },
    {
      id: "oral-liquids",
      num: "02",
      title: "Pediatric Syrups, Drops & Suspensions",
      sector: "pharma",
      sectorLabel: "HSN 3004",
      location: "UV-Protected Amber Glass & PET Division",
      metaTag: "30ml–200ml · Calibrated Droppers & Cups",
      thumb: "assets/pharma-formulations.png",
      summary:
        "Pediatric dry syrups (cephalosporins, amoxicillin-clavulanate, azithromycin), respiratory mucolytics and bronchodilators, plus sucralfate, magaldrate-simethicone antacids, and iron tonics.",
      specs: [
        { label: "HSN Code", value: "HSN 3004" },
        { label: "Packaging", value: "30ml–200ml Amber Glass & PET" },
        { label: "Clinical Focus", value: "Pediatrics, Respiratory & GI" },
        { label: "Accessories", value: "Sterile Water & Measuring Caps" }
      ]
    },
    {
      id: "sterile-injectables",
      num: "03",
      title: "Sterile Injectables, LVPs & Biologicals",
      sector: "pharma",
      sectorLabel: "HSN 3004 / 2°C–8°C",
      location: "ICU, OT & Calibrated 2°C–8°C Cold-Chain",
      metaTag: "Carbapenems · IV Fluids · Insulins & Vaccines",
      thumb: "assets/coldchain-vault.png",
      summary:
        "Critical-care IV antibiotics (ceftriaxone, piperacillin-tazobactam, meropenem), emergency OT ampoules, 100ml–500ml LVPs (NS, DNS, RL, Mannitol), and 2°C–8°C insulins, erythropoietin & vaccines.",
      specs: [
        { label: "HSN Scope", value: "HSN 3004 / 9018" },
        { label: "Cold-Chain", value: "2°C–8°C Gel-Pack Transit" },
        { label: "Containers", value: "SWFI Vials, Ampoules, FFS LVPs" },
        { label: "Target Units", value: "ICU, Operation Theaters & ER" }
      ]
    },
    {
      id: "diagnostic-apparatus",
      num: "04",
      title: "Diagnostic, OPD & Vascular Access",
      sector: "diagnostic",
      sectorLabel: "HSN 9018",
      location: "Clinics, Pathology Labs, ICU & Dialysis",
      metaTag: "BP Monitors · Stethoscopes · IV Cannulas",
      thumb: "assets/diagnostic-apparatus.png",
      summary:
        "Digital & aneroid sphygmomanometers, dual-head acoustic stethoscopes, fingertip pulse oximeters, glucometers, IV cannulas (16G–24G), disposable syringes (2ml–50ml), and Foley catheters.",
      specs: [
        { label: "HSN Code", value: "HSN 9018" },
        { label: "OPD Devices", value: "BP Monitors, Oximeters, Scopes" },
        { label: "Consumables", value: "Syringes, Needles, IV Sets" },
        { label: "Tubes & Care", value: "Foley, Ryles & Oxygen Masks" }
      ]
    },
    {
      id: "surgical-dressings",
      num: "05",
      title: "OT Surgical Instruments & Dressings",
      sector: "surgical",
      sectorLabel: "HSN 3005 / 9018",
      location: "Operation Theaters & Trauma Dressing Units",
      metaTag: "Stainless OT Steel · IP/BP Cotton · Gauze",
      thumb: "assets/surgical-instruments.png",
      summary:
        "Autoclave-grade stainless steel artery forceps, needle holders, surgical scissors & retractors paired with IP/BP absorbent cotton rolls (100g–500g), bleached gauze (Than), EO-sterile swabs, and crepe bandages.",
      specs: [
        { label: "HSN Code", value: "HSN 3005 & 9018" },
        { label: "Cotton Packs", value: "100g, 200g, 400g & 500g IP/BP" },
        { label: "Gauze & Swabs", value: "Than Rolls & 7.5×7.5 / 10×10 cm" },
        { label: "Bandages", value: "5cm, 7.5cm, 10cm, 15cm & Crepe" }
      ]
    },
    {
      id: "clinical-nutrition",
      num: "06",
      title: "Clinical Nutrition & Protein Formulations",
      sector: "nutrition",
      sectorLabel: "HSN 2106",
      location: "Post-Op Recovery, Geriatric & Diabetic Care",
      metaTag: "Whey Isolates · Milk Protein · Low-GI Soy",
      thumb: "assets/clinical-nutrition.png",
      summary:
        "High-BV whey protein concentrates fortified with amino acids & vitamins for post-surgical tissue healing, sustained-release casein-whey milk powders, and lactose-free low-glycemic soy concentrates.",
      specs: [
        { label: "HSN Code", value: "HSN 2106" },
        { label: "Whey Line", value: "Post-Op, Oncology & Tissue Repair" },
        { label: "Milk Line", value: "Geriatric & Antenatal Care" },
        { label: "Soy Line", value: "Diabetic & Lactose-Free Diets" }
      ]
    }
  ];

  // Single Storefront Location in Ranchi Only
  const RANCHI_STORE = {
    id: "ranchi-hub",
    num: "01",
    shortPin: "Green Pharma · Ayesha Tower",
    title: "Green Pharma & Surgicals · Ayesha Tower",
    location: "Dr. Fatehullah Road, Main Road, Ranchi – 834001",
    lat: 23.3569,
    lng: 85.325
  };

  const CLINICAL_MODES = {
    diagnostics: {
      img: "assets/diagnostic-apparatus.png",
      alt: "Diagnostic and OPD clinical apparatus",
      statA: "HSN 9018 · OPD CALIBRATED",
      statB: "BP · SpO₂ · ACOUSTIC GRADE",
      waveCaption: "LIVE VITAL TELEMETRY · 99% SpO₂",
      ticker: "DIAGNOSTIC & OPD · SPHYGMOMANOMETERS, OXIMETERS & STETHOSCOPES",
      badge: "HSN 9018"
    },
    surgical: {
      img: "assets/surgical-instruments.png",
      alt: "OT surgical instruments and sterile dressings",
      statA: "HSN 3005 · EO-STERILE VERIFIED",
      statB: "OT STEEL · IP/BP COTTON & GAUZE",
      waveCaption: "AUTOCLAVE & STERILE PACK · ZERO CONTAMINATION",
      ticker: "OT & SURGICAL · FORCEPS, SCISSORS, GAUZE ROLLS & SWABS",
      badge: "HSN 3005"
    },
    pharma: {
      img: "assets/pharma-formulations.png",
      alt: "Pharmaceutical blister packs, syrups and sterile IV vials",
      statA: "2°C–8°C COLD-CHAIN · VALIDATED",
      statB: "FEFO BATCH ROTATION · 11 BRANDS",
      waveCaption: "THERMAL STABILITY · 4.2°C COLD-CHAIN",
      ticker: "PHARMA & IV · TABLETS, SYRUPS, ICU VIALS & INFUSION FLUIDS",
      badge: "HSN 3004"
    }
  };

  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function buildWhatsAppLink(text) {
    return `${WA_BASE}?text=${encodeURIComponent(text)}`;
  }

  // DOM References
  const siteHeader = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const dialProgress = document.getElementById("dialProgress");
  const dialPercent = document.getElementById("dialPercent");
  const dialArrow = document.getElementById("dialArrow");

  // Band 1A: 3D Rotating Medical Cross Emblem
  const helmetShowcase = document.getElementById("helmetShowcase");
  const helmet3dStage = document.getElementById("helmet3dStage");

  // Band 1B: Factory Boxes -> Loaded onto Same Medical Truck
  const craneStage = document.getElementById("fleet-stage");
  const cranePngRig = document.getElementById("cranePngRig");
  const forkliftForks = document.getElementById("forkliftForks");
  const movingBoxes = document.querySelectorAll("#movingBoxesCluster .moving-box-unit");
  const mixerPngRig = document.getElementById("mixerPngRig");
  const telemetryPhase = document.getElementById("telemetryPhase");
  const telemetryMetric = document.getElementById("telemetryMetric");
  const replayHeroBtn = document.getElementById("replayHeroCycle");

  // Band 2 / 3 / 4 Elements
  const darkBand = document.getElementById("divisions-stage");
  const horizonTruckRunner = document.getElementById("horizonTruckRunner");
  const darkWords = document.querySelectorAll("#darkHighlightTitle .reveal-word");
  const serviceCols = document.querySelectorAll(".service-col");
  const corridorStage = document.getElementById("corridor-stage");
  const corridorRoad = document.getElementById("corridorRoad");
  const topdownTruck = document.getElementById("topdownTruck");
  const megaBand = document.getElementById("mega-site-stage");
  const rippleCanvas = document.getElementById("blueprintRippleCanvas");

  // Band 4 Pharma 3D Showcase Elements
  const archViewport = document.getElementById("archViewport");
  const pharma3dCard = document.getElementById("pharma3dCard");
  const pharmaStageImg = document.getElementById("pharmaStageImg");
  const pharmaStatAText = document.getElementById("pharmaStatAText");
  const pharmaStatBText = document.getElementById("pharmaStatBText");
  const pharmaWaveCaption = document.getElementById("pharmaWaveCaption");
  const bldgTabs = document.querySelectorAll(".bldg-tab");
  const bldgStageLabel = document.getElementById("bldgStageLabel");
  const bldgStagePct = document.getElementById("bldgStagePct");
  const cloudLeft = document.getElementById("cloudLeft");
  const cloudRight = document.getElementById("cloudRight");

  // Catalogue Modal & Spec Modal
  const portfolioGrid = document.getElementById("portfolioGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectModal = document.getElementById("projectModal");
  const closeProjectModal = document.getElementById("closeProjectModal");
  const closeProjectModalBtn = document.getElementById("closeProjectModalBtn");
  const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");

  const catalogueModal = document.getElementById("catalogueModal");
  const openCatalogueBtn = document.getElementById("openCatalogueBtn");
  const mobOpenCatalogueBtn = document.getElementById("mobOpenCatalogueBtn");
  const secOpenCatalogueBtn = document.getElementById("secOpenCatalogueBtn");
  const closeCatalogueModal = document.getElementById("closeCatalogueModal");
  const closeCatalogueModalBtn = document.getElementById("closeCatalogueModalBtn");

  // =========================================================================
  // 1. FLAWLESS 360° CIRCULAR 3D ROTATION FOR HERO MEDICAL CROSS EMBLEM
  // =========================================================================
  let pointerX = 0;
  let pointerY = 0;
  let dragYaw = 0;
  let isDragging = false;
  let lastDragX = 0;

  if (helmetShowcase) {
    helmetShowcase.addEventListener("pointermove", (e) => {
      const rect = helmetShowcase.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (isDragging) {
        dragYaw += (e.clientX - lastDragX) * 0.75;
        lastDragX = e.clientX;
      }
    });
    helmetShowcase.addEventListener("pointerdown", (e) => {
      isDragging = true;
      lastDragX = e.clientX;
    });
    window.addEventListener("pointerup", () => {
      isDragging = false;
    });
    helmetShowcase.addEventListener("pointerleave", () => {
      pointerX = 0;
      pointerY = 0;
    });
  }

  function updateHero3D(now) {
    if (!helmet3dStage) return;
    const t = now * 0.001;
    const spinDeg = (t * 42) % 360;
    const tiltYaw = pointerX * 16 + dragYaw;
    const pitch = Math.sin(t * 1.1) * 8 - pointerY * 12;
    const floatY = Math.sin(t * 1.6) * 8;
    helmet3dStage.style.transform = `translateY(${floatY.toFixed(1)}px) rotateY(${(spinDeg + tiltYaw).toFixed(1)}deg) rotateX(${pitch.toFixed(1)}deg)`;
  }

  // =========================================================================
  // 2. BAND 1B: FACTORY BOXES LOADED ONTO MEDICAL TRUCK -> DRIVES RIGHT
  // =========================================================================
  let fleetDemoActive = true;
  let manualReplayActive = false;
  let fleetDemoStart = performance.now();
  let lastScrollYSeen = window.scrollY;

  function updateFleetKinematics(rawProgress) {
    const p = clamp(rawProgress, 0, 1);
    const isMobile = window.innerWidth <= 640;

    // Stacked origin offsets (2 columns x 3 rows) matching pallet carton grid
    const stackOffsets = [
      { ox: 0, oy: 0 },
      { ox: isMobile ? 20 : 38, oy: 0 },
      { ox: 0, oy: isMobile ? -16 : -30 },
      { ox: isMobile ? 20 : 38, oy: isMobile ? -16 : -30 },
      { ox: 0, oy: isMobile ? -32 : -60 },
      { ox: isMobile ? 20 : 38, oy: isMobile ? -32 : -60 }
    ];

    // Measure live pixel geometry so forks & lifted cartons align 1:1 on ALL viewports
    const arenaW = equipmentArena ? equipmentArena.clientWidth : isMobile ? 350 : 1160;
    const rigLeft = cranePngRig ? cranePngRig.offsetLeft : Math.round(arenaW * 0.02);
    const rigW = cranePngRig && cranePngRig.offsetWidth ? cranePngRig.offsetWidth : isMobile ? 120 : 315;
    const rigH = cranePngRig && cranePngRig.offsetHeight ? cranePngRig.offsetHeight : rigW * (598 / 749);
    const truckLeft = mixerPngRig && mixerPngRig.offsetLeft ? mixerPngRig.offsetLeft : arenaW * 0.56;

    // In 749x598 forklift sprite: fork heel = 0.72 * rigW, fork tip = 0.985 * rigW
    // Keep carton batch seated cleanly just ahead of fork tips at rest
    const clusterRestLeft = rigLeft + rigW * 1.02;
    if (movingBoxesCluster) {
      movingBoxesCluster.style.left = `${clusterRestLeft.toFixed(1)}px`;
    }

    // EngageX slides horizontal fork blades completely under the carton stack (heel meets cluster left)
    const engageX = rigW * 0.30;
    // DockX brings fork tips right up to the open rear cargo bed of the Load Truck
    const dockX = Math.max(engageX + (isMobile ? 42 : 90), truckLeft - rigLeft - rigW * 0.96);
    // Vertical mast travel (stays strictly within visible steel mast rails of forklift-body.png)
    const mastLift = -(rigH * 0.37);

    let forkX = 0;
    let forkLiftY = 0;

    if (p < 0.16) {
      // 1. Roll forward flat on floor to slide forks beneath factory carton batch
      forkX = lerp(0, engageX, easeInOutCubic(p / 0.16));
      forkLiftY = 0;
    } else if (p < 0.28) {
      // 2. Raise vertical carriage & fork blades straight up the steel mast
      forkX = engageX;
      forkLiftY = mastLift * easeInOutCubic((p - 0.16) / 0.12);
    } else if (p < 0.50) {
      // 3. Drive across warehouse floor carrying raised cartons on lifted forks to truck door
      forkX = lerp(engageX, dockX, easeInOutCubic((p - 0.28) / 0.22));
      forkLiftY = mastLift;
    } else if (p < 0.65) {
      // 4. Lower forks slightly to dock level while cartons slide inside truck bed
      forkX = dockX;
      forkLiftY = lerp(mastLift, mastLift * 0.88, easeInOutCubic((p - 0.50) / 0.15));
    } else if (p < 0.80) {
      // 5. Smoothly retract forks down & reverse back to factory staging bay
      const revT = easeInOutCubic((p - 0.65) / 0.15);
      forkX = lerp(dockX, 0, revT);
      forkLiftY = lerp(mastLift * 0.88, 0, revT);
    } else {
      forkX = 0;
      forkLiftY = 0;
    }

    if (cranePngRig) {
      cranePngRig.style.transform = `translateX(${forkX.toFixed(1)}px)`;
    }
    if (forkliftForks) {
      forkliftForks.style.transform = `translateY(${forkLiftY.toFixed(1)}px)`;
    }

    // Boxes use the EXACT same forkX - engageX and forkLiftY values so forks & boxes move in 1:1 lockstep
    const baySlideX = isMobile ? 48 : 118;
    const bayDropY = mastLift * 0.88 + (isMobile ? 8 : 16);
    let loadedCount = 0;

    movingBoxes.forEach((box, idx) => {
      const origin = stackOffsets[idx] || { ox: 0, oy: 0 };
      const order = movingBoxes.length - 1 - idx;

      let curX = origin.ox;
      let curY = origin.oy;
      let curScale = 1;
      let curOpacity = 1;

      if (p < 0.16) {
        // Resting at factory bay while forklift approaches
        curX = origin.ox;
        curY = origin.oy;
      } else if (p < 0.28) {
        // Rising on lifted forks 1:1 with forkLiftY
        curX = origin.ox;
        curY = origin.oy + forkLiftY;
      } else if (p < 0.50) {
        // Carried level across arena locked on raised forks
        curX = origin.ox + (forkX - engageX);
        curY = origin.oy + forkLiftY;
      } else {
        // Sequential controlled unload into truck cargo bay
        const startDrop = 0.50 + order * 0.021;
        const endDrop = startDrop + 0.075;
        const dropT = clamp((p - startDrop) / (endDrop - startDrop), 0, 1);
        const easedDrop = easeInOutCubic(dropT);

        if (dropT >= 0.90) loadedCount++;

        curX = origin.ox + (dockX - engageX) + baySlideX * easedDrop;
        curY = origin.oy + lerp(forkLiftY, bayDropY, easedDrop);
        curScale = lerp(1, 0.52, easedDrop);
        curOpacity = dropT > 0.72 ? lerp(1, 0, (dropT - 0.72) / 0.28) : 1;
      }

      box.style.opacity = curOpacity.toFixed(2);
      box.style.transform = `translate(${curX.toFixed(1)}px, ${curY.toFixed(1)}px) scale(${curScale.toFixed(2)})`;
    });

    if (p < 0.28) {
      if (mixerPngRig) mixerPngRig.style.transform = "translateX(0px)";
      if (telemetryPhase) telemetryPhase.textContent = "STAGE 01 · FORKLIFT LIFTING PALLET";
      if (telemetryMetric) telemetryMetric.textContent = "11 AUTHORIZED PRINCIPAL BRANDS";
    } else if (p < 0.66) {
      if (mixerPngRig) mixerPngRig.style.transform = "translateX(0px)";
      if (telemetryPhase) {
        telemetryPhase.textContent =
          loadedCount === 0
            ? "STAGE 02 · CARRYING BATCH TO LOAD TRUCK"
            : `STAGE 02 · LOADING TRUCK (${loadedCount}/6 CARTONS)`;
      }
      if (telemetryMetric) telemetryMetric.textContent = "FEFO & 2°C–8°C INSULATED CARGO";
    } else {
      const t = easeInOutCubic((p - 0.66) / 0.34);
      if (mixerPngRig) mixerPngRig.style.transform = `translateX(${lerp(0, isMobile ? 270 : 700, t).toFixed(1)}px)`;
      if (telemetryPhase) telemetryPhase.textContent = "STAGE 03 · LOADED TRUCK EN ROUTE TO GREEN PHARMA";
      if (telemetryMetric) telemetryMetric.textContent = "NEXT -> AYESHA TOWER, RANCHI";
    }
  }

  if (replayHeroBtn) {
    replayHeroBtn.addEventListener("click", () => {
      manualReplayActive = true;
      fleetDemoActive = true;
      fleetDemoStart = performance.now();
      replayHeroBtn.textContent = "Replaying Sequence...";
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (Math.abs(window.scrollY - lastScrollYSeen) > 12 && manualReplayActive) {
        manualReplayActive = false;
        if (replayHeroBtn) replayHeroBtn.textContent = "Replay Sequence";
      }
      lastScrollYSeen = window.scrollY;
    },
    { passive: true }
  );

  // =========================================================================
  // 3. BAND 4: CREATIVE PHARMA 3D TELEMETRY STAGE & TAB SWITCHING
  // =========================================================================
  let archTiltX = 0;
  let archTiltY = 0;

  if (archViewport) {
    archViewport.addEventListener("pointermove", (e) => {
      const rect = archViewport.getBoundingClientRect();
      archTiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
      archTiltX = -((e.clientY - rect.top) / rect.height - 0.5) * 10;
    });
    archViewport.addEventListener("pointerleave", () => {
      archTiltX = 0;
      archTiltY = 0;
    });
  }

  function setClinicalMode(mode) {
    const cfg = CLINICAL_MODES[mode] || CLINICAL_MODES.diagnostics;
    if (pharmaStageImg) {
      pharmaStageImg.src = cfg.img;
      pharmaStageImg.alt = cfg.alt;
    }
    if (pharmaStatAText) pharmaStatAText.textContent = cfg.statA;
    if (pharmaStatBText) pharmaStatBText.textContent = cfg.statB;
    if (pharmaWaveCaption) pharmaWaveCaption.textContent = cfg.waveCaption;
    if (bldgStageLabel) bldgStageLabel.textContent = cfg.ticker;
    if (bldgStagePct) bldgStagePct.textContent = cfg.badge;
    if (pharma3dCard) {
      pharma3dCard.classList.remove("is-switching");
      void pharma3dCard.offsetWidth;
      pharma3dCard.classList.add("is-switching");
      setTimeout(() => pharma3dCard.classList.remove("is-switching"), 180);
    }
  }

  bldgTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      bldgTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      setClinicalMode(tab.dataset.bldgMode);
    });
  });

  function updatePharma3DStage(now) {
    if (!pharma3dCard) return;
    const t = now * 0.001;
    const autoYaw = Math.sin(t * 0.85) * 9 + archTiltY;
    const autoPitch = Math.cos(t * 0.7) * 4 + archTiltX;
    const floatY = Math.sin(t * 1.4) * 6;
    pharma3dCard.style.transform = `translateY(${floatY.toFixed(1)}px) rotateY(${autoYaw.toFixed(2)}deg) rotateX(${autoPitch.toFixed(2)}deg)`;
  }

  // =========================================================================
  // 4. CANVAS CLINICAL ECG WAVE & FLOATING MOLECULAR PARTICLES
  // =========================================================================
  function initPharmaPulseCanvas() {
    if (!rippleCanvas) return;
    const ctx = rippleCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: (i * 73) % 1200,
      y: (i * 137) % 800,
      r: 2 + (i % 3),
      speed: 0.25 + (i % 4) * 0.15,
      gold: i % 5 === 0
    }));

    function resize() {
      const rect = rippleCanvas.parentElement.getBoundingClientRect();
      width = rippleCanvas.width = rect.width;
      height = rippleCanvas.height = rect.height;
    }

    resize();
    window.addEventListener("resize", resize);

    function drawClinicalField(now) {
      if (!ctx || width === 0) {
        requestAnimationFrame(drawClinicalField);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const t = now * 0.0012;

      // Subtle clinical grid
      ctx.strokeStyle = "rgba(52, 211, 153, 0.08)";
      ctx.lineWidth = 1;
      const step = 72;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Drifting medical molecules
      particles.forEach((pt, idx) => {
        const px = ((pt.x + t * 22 * pt.speed) % (width + 40)) - 20;
        const py = (pt.y + Math.sin(t + idx) * 18) % height;
        ctx.beginPath();
        ctx.arc(px, py < 0 ? py + height : py, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = pt.gold ? "rgba(250, 204, 21, 0.28)" : "rgba(52, 211, 153, 0.24)";
        ctx.fill();
      });

      // Ambient pulse wave along bottom third
      ctx.beginPath();
      ctx.strokeStyle = "rgba(52, 211, 153, 0.22)";
      ctx.lineWidth = 1.6;
      const baseY = height * 0.54;
      for (let x = 0; x <= width; x += 6) {
        const phase = (x * 0.02 - t * 3.5) % (Math.PI * 4);
        const spike =
          Math.abs(phase - Math.PI * 2) < 0.35
            ? Math.sin((phase - Math.PI * 2) * 10) * 26
            : Math.sin(x * 0.015 + t) * 4;
        const y = baseY + spike;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      requestAnimationFrame(drawClinicalField);
    }

    requestAnimationFrame(drawClinicalField);
  }

  // =========================================================================
  // 5. MAIN ANIMATION & SCROLL LOOP
  // =========================================================================
  function updateOnScroll(now) {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pageProgress = docHeight > 0 ? clamp(scrollY / docHeight, 0, 1) : 0;

    // 5A. Scroll Dial
    const circumference = 169.65;
    if (dialProgress && dialPercent && dialArrow) {
      dialProgress.style.strokeDashoffset = (
        circumference *
        (1 - pageProgress)
      ).toFixed(2);
      dialPercent.textContent = `${Math.round(pageProgress * 100)}%`;
      dialArrow.classList.toggle("at-bottom", pageProgress > 0.92);
    }

    // 5B. Header Dark-Zone Detection
    if (siteHeader && darkBand && megaBand) {
      const darkRect = darkBand.getBoundingClientRect();
      const megaRect = megaBand.getBoundingClientRect();
      const inDark =
        (darkRect.top <= 70 && darkRect.bottom >= 70) ||
        (megaRect.top <= 70 && megaRect.bottom >= 70);
      siteHeader.classList.toggle("is-dark-zone", inDark);
    }

    // 5C. Band 1A 3D Rotating Medical Cross Emblem
    updateHero3D(now);

    // 5D. Band 1B Factory Boxes -> Medical Truck
    if (craneStage) {
      if (manualReplayActive) {
        const elapsed = (now - fleetDemoStart) / 6400;
        if (elapsed >= 1) {
          manualReplayActive = false;
          if (replayHeroBtn) replayHeroBtn.textContent = "Replay Sequence";
          updateFleetKinematics(1);
        } else {
          updateFleetKinematics(elapsed);
        }
      } else {
        const rect = craneStage.getBoundingClientRect();
        const scrollRange = Math.max(craneStage.offsetHeight - window.innerHeight, 1);
        if (rect.top <= 40 && rect.bottom >= window.innerHeight * 0.45) {
          fleetDemoActive = false;
          const p = clamp(-rect.top / scrollRange, 0, 1);
          updateFleetKinematics(p);
        } else if (fleetDemoActive) {
          const elapsed = ((now - fleetDemoStart) % 8500) / 8500;
          const cycleP = elapsed < 0.88 ? elapsed / 0.88 : 0;
          updateFleetKinematics(cycleP);
        }
      }
    }

    // 5E. Band 2 Same Loaded Truck Driving Left-to-Right into Green Pharma Store
    if (darkBand && horizonTruckRunner) {
      const rect = darkBand.getBoundingClientRect();
      const progress = clamp(
        (window.innerHeight - rect.top) / (window.innerHeight + rect.height * 0.4),
        0,
        1
      );
      const runX = lerp(2, 62, progress);
      horizonTruckRunner.style.transform = `translateX(${runX.toFixed(1)}vw)`;

      darkWords.forEach((word, idx) => {
        const threshold = 0.14 + idx * 0.08;
        word.classList.toggle("lit", progress >= threshold);
      });
    }

    // 5F. Band 3 Single Top-Down Van Driving Smoothly Along Corridor
    if (corridorStage && corridorRoad && topdownTruck) {
      const rect = corridorStage.getBoundingClientRect();
      const progress = clamp(
        (window.innerHeight * 0.8 - rect.top) /
          (rect.height + window.innerHeight * 0.3),
        0,
        1
      );
      const isDesktop = window.innerWidth > 900;
      if (isDesktop) {
        const travelMax = Math.max(corridorRoad.offsetHeight - 250, 80);
        const yPos = lerp(0, travelMax, progress);
        topdownTruck.style.transform = `translate(-50%, ${yPos.toFixed(1)}px)`;
      } else {
        const travelMaxX = Math.max(corridorRoad.offsetWidth - 96, 120);
        const xPos = lerp(16, travelMaxX, progress);
        topdownTruck.style.transform = `translate(${xPos.toFixed(1)}px, -50%) rotate(-90deg)`;
      }
    }

    // 5G. Band 4 Pharma 3D Stage + Curtain
    if (megaBand) {
      updatePharma3DStage(now);

      const rect = megaBand.getBoundingClientRect();
      const cloudProgress = clamp(
        (window.innerHeight * 0.9 - rect.bottom) / 360 + 0.35,
        0,
        1
      );
      if (cloudLeft && cloudRight) {
        const shift = easeInOutCubic(cloudProgress) * 140;
        cloudLeft.style.transform = `translateX(${(-shift).toFixed(1)}px)`;
        cloudRight.style.transform = `translateX(${shift.toFixed(1)}px)`;
      }
    }

    requestAnimationFrame(updateOnScroll);
  }

  function initRevealObservers() {
    if (!("IntersectionObserver" in window)) {
      serviceCols.forEach((col) => col.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.2 }
    );

    serviceCols.forEach((col) => observer.observe(col));
  }

  // =========================================================================
  // 6. CATALOGUE GRID RENDERER, HSN FILTERS & WHATSAPP SPEC MODAL
  // =========================================================================
  let currentFilter = "all";

  function renderCatalogue(filter = "all") {
    if (!portfolioGrid) return;
    currentFilter = filter;
    const filtered =
      filter === "all"
        ? CATALOGUE_LINES
        : CATALOGUE_LINES.filter((item) => item.sector === filter);
    const btnLabel = currentLang === "hi" ? "विवरण और WhatsApp ऑर्डर" : "View Spec & WhatsApp Order";

    portfolioGrid.innerHTML = filtered
      .map((item) => `
        <article class="project-card">
          <div class="project-visual">
            <span class="project-sector-pill">${item.sectorLabel}</span>
            <img src="${item.thumb}" alt="${item.title}" class="project-thumb-png" draggable="false" />
            <span class="project-loc">${item.metaTag}</span>
          </div>
          <div class="project-body">
            <span class="project-date">${item.location}</span>
            <h3>${item.title}</h3>
            <p>${item.summary}</p>
          </div>
          <div class="project-card-footer">
            <button type="button" class="project-detail-btn" data-project-id="${item.id}">
              ${btnLabel}
            </button>
          </div>
        </article>`
      )
      .join("");

    portfolioGrid.querySelectorAll(".project-detail-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = CATALOGUE_LINES.find((p) => p.id === btn.dataset.projectId);
        if (item) openSpecModal(item);
      });
    });
  }

  function openSpecModal(item) {
    document.getElementById("modalProjectSector").textContent = item.sectorLabel;
    document.getElementById("modalProjectDate").textContent = item.metaTag;
    document.getElementById("modalProjectTitle").textContent = item.title;
    document.getElementById("modalProjectLocation").textContent = item.location;
    document.getElementById("modalProjectSummary").textContent = item.summary;

    const specsGrid = document.getElementById("modalProjectSpecs");
    specsGrid.innerHTML = item.specs
      .map(
        (s) => `
        <div class="spec-box">
          <span>${s.label}</span>
          <strong>${s.value}</strong>
        </div>`
      )
      .join("");

    if (modalWhatsappBtn) {
      modalWhatsappBtn.href = buildWhatsAppLink(
        `Hello Green Pharma & Surgicals, I would like batch availability & wholesale pricing for: ${item.title} (${item.sectorLabel}).`
      );
    }

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
  }

  function hideProjectModal() {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCatalogue(btn.dataset.filter);
    });
  });

  if (closeProjectModal) closeProjectModal.addEventListener("click", hideProjectModal);
  if (closeProjectModalBtn) closeProjectModalBtn.addEventListener("click", hideProjectModal);
  if (projectModal) {
    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) hideProjectModal();
    });
  }
  function openCatalogueModal() {
    if (mobileNav) {
      mobileNav.classList.remove("open");
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    }
    if (catalogueModal) {
      catalogueModal.classList.add("open");
      catalogueModal.setAttribute("aria-hidden", "false");
    }
  }

  function hideCatalogueModal() {
    if (catalogueModal) {
      catalogueModal.classList.remove("open");
      catalogueModal.setAttribute("aria-hidden", "true");
    }
  }

  [openCatalogueBtn, mobOpenCatalogueBtn, secOpenCatalogueBtn].forEach((btn) => {
    if (btn) btn.addEventListener("click", openCatalogueModal);
  });
  if (closeCatalogueModal) closeCatalogueModal.addEventListener("click", hideCatalogueModal);
  if (closeCatalogueModalBtn) closeCatalogueModalBtn.addEventListener("click", hideCatalogueModal);
  if (catalogueModal) {
    catalogueModal.addEventListener("click", (e) => {
      if (e.target === catalogueModal) hideCatalogueModal();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (projectModal?.classList.contains("open")) hideProjectModal();
      if (catalogueModal?.classList.contains("open")) hideCatalogueModal();
    }
  });

  // =========================================================================
  // 7. CLICKABLE RANCHI-ONLY STOREFRONT MAP WITH GOOGLE MAPS DIRECTIONS
  // =========================================================================
  function initRanchiStoreMap() {
    const mapEl = document.getElementById("qatarTerrainMap");
    const tilesLayer = document.getElementById("terrainTilesLayer");
    const labelsLayer = document.getElementById("terrainLabelsLayer");
    const pinsLayer = document.getElementById("terrainPinsLayer");
    const mapGpsCoord = document.getElementById("mapGpsCoord");
    const layerBtns = document.querySelectorAll(".map-layer-btn");
    const zoomInBtn = document.getElementById("mapZoomIn");
    const zoomOutBtn = document.getElementById("mapZoomOut");
    const resetBtn = document.getElementById("mapResetView");

    if (!mapEl || !tilesLayer || !labelsLayer || !pinsLayer) return;

    let zoom = 14;
    let centerLat = RANCHI_STORE.lat;
    let centerLng = RANCHI_STORE.lng;
    let activeLayer = "terrain";

    function latLngToWorldPx(lat, lng, z) {
      const scale = 256 * Math.pow(2, z);
      const x = ((lng + 180) / 360) * scale;
      const siny = Math.sin((lat * Math.PI) / 180);
      const y = (0.5 - Math.log((1 + siny) / (1 - siny)) / (4 * Math.PI)) * scale;
      return { x, y };
    }

    function worldPxToLatLng(wx, wy, z) {
      const scale = 256 * Math.pow(2, z);
      const lng = (wx / scale) * 360 - 180;
      const n = Math.PI - (2 * Math.PI * wy) / scale;
      const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
      return { lat, lng };
    }

    function getTileUrl(layer, x, y, z) {
      const servers = ["a", "b", "c"];
      const sub = servers[Math.abs(x + y) % 3];
      if (layer === "relief") {
        return `https://${sub}.tile.opentopomap.org/${z}/${x}/${y}.png`;
      }
      if (layer === "satellite") {
        return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;
      }
      return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/${z}/${y}/${x}`;
    }

    function renderMap() {
      const rect = mapEl.getBoundingClientRect();
      const vw = rect.width || 620;
      const vh = rect.height || 500;
      const centerPx = latLngToWorldPx(centerLat, centerLng, zoom);
      const originX = centerPx.x - vw / 2;
      const originY = centerPx.y - vh / 2;
      const maxTiles = Math.pow(2, zoom);

      const minTx = Math.floor(originX / 256);
      const maxTx = Math.floor((originX + vw) / 256);
      const minTy = Math.floor(originY / 256);
      const maxTy = Math.floor((originY + vh) / 256);

      tilesLayer.innerHTML = "";
      labelsLayer.innerHTML = "";

      for (let tx = minTx; tx <= maxTx; tx++) {
        for (let ty = minTy; ty <= maxTy; ty++) {
          if (ty < 0 || ty >= maxTiles) continue;
          const wrapTx = ((tx % maxTiles) + maxTiles) % maxTiles;
          const left = Math.round(tx * 256 - originX);
          const top = Math.round(ty * 256 - originY);

          const img = document.createElement("img");
          img.className = "terrain-tile-img";
          img.alt = "";
          img.draggable = false;
          img.style.left = `${left}px`;
          img.style.top = `${top}px`;
          img.src = getTileUrl(activeLayer, wrapTx, ty, zoom);
          tilesLayer.appendChild(img);

          if (activeLayer === "satellite") {
            const lbl = document.createElement("img");
            lbl.className = "terrain-tile-img";
            lbl.alt = "";
            lbl.draggable = false;
            lbl.style.left = `${left}px`;
            lbl.style.top = `${top}px`;
            lbl.src = `https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/${zoom}/${ty}/${wrapTx}`;
            labelsLayer.appendChild(lbl);
          }
        }
      }

      // Single Clickable Storefront Pin for Ayesha Tower, Ranchi
      pinsLayer.innerHTML = "";
      const pt = latLngToWorldPx(RANCHI_STORE.lat, RANCHI_STORE.lng, zoom);
      const px = pt.x - originX;
      const py = pt.y - originY;

      const pinLink = document.createElement("a");
      pinLink.href = MAPS_DIRECTIONS_URL;
      pinLink.target = "_blank";
      pinLink.rel = "noopener noreferrer";
      pinLink.className = "terrain-proj-pin active";
      pinLink.style.left = `${px.toFixed(1)}px`;
      pinLink.style.top = `${py.toFixed(1)}px`;
      pinLink.setAttribute(
        "aria-label",
        "Get Directions to Green Pharma & Surgicals, Ayesha Tower, Ranchi"
      );

      pinLink.innerHTML = `
        <span class="pin-tag">
          <span class="pin-idx">STORE</span>
          <span>${RANCHI_STORE.shortPin} · Get Directions</span>
        </span>
        <span class="pin-stem"></span>
        <span class="pin-dot"></span>
      `;
      pinsLayer.appendChild(pinLink);
    }

    let dragging = false;
    let moved = false;
    let dragStart = null;
    mapEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || e.target.closest("a")) return;
      dragging = true;
      moved = false;
      dragStart = { x: e.clientX, y: e.clientY, lat: centerLat, lng: centerLng };
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging || !dragStart) return;
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      const startPx = latLngToWorldPx(dragStart.lat, dragStart.lng, zoom);
      const next = worldPxToLatLng(startPx.x - dx, startPx.y - dy, zoom);
      centerLat = clamp(next.lat, 23.22, 23.48);
      centerLng = clamp(next.lng, 85.18, 85.46);
      renderMap();
    });
    window.addEventListener("pointerup", () => {
      dragging = false;
    });
    mapEl.addEventListener("click", (e) => {
      if (moved || e.target.closest("button") || e.target.closest("a")) return;
      window.open(MAPS_DIRECTIONS_URL, "_blank", "noopener,noreferrer");
    });

    layerBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        layerBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeLayer = btn.dataset.layer;
        renderMap();
      });
    });

    if (zoomInBtn) {
      zoomInBtn.addEventListener("click", () => {
        zoom = Math.min(16, zoom + 1);
        renderMap();
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener("click", () => {
        zoom = Math.max(11, zoom - 1);
        renderMap();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        zoom = 14;
        centerLat = RANCHI_STORE.lat;
        centerLng = RANCHI_STORE.lng;
        if (mapGpsCoord) mapGpsCoord.textContent = "23.3569° N, 85.3250° E · AYESHA TOWER, RANCHI";
        renderMap();
      });
    }

    window.addEventListener("resize", renderMap);
    renderMap();
  }

  // =========================================================================
  // 8. MOBILE NAV DRAWER & EN / HI LANGUAGE TOGGLE
  // =========================================================================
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

  let currentLang = "en";
  const HI_SELECTORS = [
    ['[data-i18n="navFleet"]', "फैक्ट्री से हब"],
    ['[data-i18n="navDivisions"]', "4 डिवीजन"],
    ['[data-i18n="navQuality"]', "FEFO और गुणवत्ता"],
    ['[data-i18n="nav3d"]', "क्लिनिकल 3D"],
    ['[data-i18n="navCatalogue"]', "कैटलॉग"],
    ['[data-i18n="navMap"]', "रांची मैप"],
    ['[data-i18n="navWa"]', "WhatsApp ऑर्डर"],
    [".hero-title", 'गुणवत्तापूर्ण दवाएं.<br /><span class="text-brand">विश्वसनीय सेवा.</span>'],
    [".hero-actions a:first-child", "फैक्ट्री से डिस्पैच देखें"],
    [".hero-actions a:last-child", "4-डिवीजन कैटलॉग देखें"],
    [".footer-hero-cta h2", "WhatsApp पर दवा या सर्जिकल ऑर्डर भेजें।"],
    [".btn-whatsapp-hero", "WhatsApp पर चैट करें (+91 87897 84560)"]
  ];
  const langSnapshotMap = new Map();

  function captureEnglishSnapshots() {
    HI_SELECTORS.forEach(([sel]) => {
      const el = document.querySelector(sel);
      if (el && !langSnapshotMap.has(sel)) {
        langSnapshotMap.set(sel, el.innerHTML);
      }
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
    if (lang === "hi") {
      HI_SELECTORS.forEach(([sel, val]) => {
        const el = document.querySelector(sel);
        if (el) el.innerHTML = val;
      });
    } else {
      langSnapshotMap.forEach((origHtml, sel) => {
        const el = document.querySelector(sel);
        if (el) el.innerHTML = origHtml;
      });
    }
    renderCatalogue(currentFilter);
  }

  captureEnglishSnapshots();
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Initialize Everything
  renderCatalogue("all");
  initRanchiStoreMap();
  initRevealObservers();
  initPharmaPulseCanvas();
  requestAnimationFrame(updateOnScroll);
})();
