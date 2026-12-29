const COLLECTION_FILES = ["lucide", "tabler", "mdi", "fluent"];

const state = {
  sets: new Map(),
  items: [],
  selectedId: null,
  query: "",
  collection: "all",
  size: 32,
  color: "currentColor",
  rotate: 0,
  hFlip: false,
  vFlip: false,
};

function normalizeRotate(r) {
  const rem = (r || 0) % 4;
  return rem < 0 ? rem + 4 : rem;
}

function composeTransform(parent, child) {
  return {
    rotate: normalizeRotate((parent.rotate || 0) + (child.rotate || 0)),
    hFlip: Boolean(parent.hFlip) !== Boolean(child.hFlip),
    vFlip: Boolean(parent.vFlip) !== Boolean(child.vFlip),
  };
}

function resolveIcon(set, name) {
  const seen = new Set();
  const chain = [];
  let current = name;

  while (true) {
    if (set.icons && Object.prototype.hasOwnProperty.call(set.icons, current)) {
      const base = set.icons[current];
      let width = base.width || set.width || 24;
      let height = base.height || set.height || 24;
      let left = base.left || set.left || 0;
      let top = base.top || set.top || 0;
      let transform = {
        rotate: normalizeRotate(base.rotate || 0),
        hFlip: Boolean(base.hFlip),
        vFlip: Boolean(base.vFlip),
      };

      for (let i = chain.length - 1; i >= 0; i -= 1) {
        const alias = chain[i];
        if (alias.width) width = alias.width;
        if (alias.height) height = alias.height;
        if (alias.left) left = alias.left;
        if (alias.top) top = alias.top;
        transform = composeTransform(transform, alias);
      }

      return {
        prefix: set.prefix,
        name,
        id: `${set.prefix}:${name}`,
        body: base.body,
        width,
        height,
        left,
        top,
        transform,
        aliasOf: chain.length > 0 ? current : null,
        info: set.info || { name: set.prefix, license: { spdx: "UNKNOWN", url: "" } },
      };
    }

    if (set.aliases && Object.prototype.hasOwnProperty.call(set.aliases, current)) {
      if (seen.has(current) || chain.length > 32) return null;
      seen.add(current);
      const alias = set.aliases[current];
      chain.push(alias);
      current = alias.parent;
    } else {
      return null;
    }
  }
}

function buildSvgTransform(t, left, top, width, height) {
  const parts = [];
  if (t.hFlip) {
    const tx = left * 2 + width;
    parts.push(`translate(${tx} 0) scale(-1 1)`);
  }
  if (t.vFlip) {
    const ty = top * 2 + height;
    parts.push(`translate(0 ${ty}) scale(1 -1)`);
  }
  if (normalizeRotate(t.rotate) !== 0) {
    const deg = normalizeRotate(t.rotate) * 90;
    const cx = left + width / 2;
    const cy = top + height / 2;
    parts.push(`rotate(${deg} ${cx} ${cy})`);
  }
  return parts.join(" ");
}

function renderSvg(icon, options) {
  const finalTransform = composeTransform(icon.transform, {
    rotate: options.rotate,
    hFlip: options.hFlip,
    vFlip: options.vFlip,
  });
  const tAttr = buildSvgTransform(finalTransform, icon.left, icon.top, icon.width, icon.height);
  const color = (options.color || "currentColor").trim() || "currentColor";
  const body = color === "currentColor" ? icon.body : icon.body.replaceAll("currentColor", color);
  const styleAttr = color === "currentColor" ? "" : ` style="color:${color}"`;
  const inner = tAttr ? `<g transform="${tAttr}">${body}</g>` : body;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${icon.left} ${icon.top} ${icon.width} ${icon.height}" width="${options.size}" height="${options.size}"${styleAttr}>${inner}</svg>`;
}

function buildBloodSnippet(icon) {
  const lines = [
    `let opts = RenderOptions.sized(${state.size})`,
  ];
  if (state.color !== "currentColor") {
    lines.push(`opts.color = "${state.color}"`);
  }
  if (state.rotate !== 0) {
    lines.push(`opts.rotate = ${state.rotate}`);
  }
  if (state.hFlip) {
    lines.push(`opts.h_flip = true`);
  }
  if (state.vFlip) {
    lines.push(`opts.v_flip = true`);
  }
  lines.push(`let svg = store.render("${icon.id}", opts)?`);
  return lines.join("\n");
}

function getFilteredItems() {
  const q = state.query.trim().toLowerCase();
  return state.items.filter((item) => {
    if (state.collection !== "all" && item.prefix !== state.collection) {
      return false;
    }
    if (!q) return true;
    return item.id.toLowerCase().includes(q) || item.name.toLowerCase().includes(q);
  });
}

function renderGrid() {
  const grid = document.getElementById("icon-grid");
  const empty = document.getElementById("empty-state");
  const count = document.getElementById("status-count");
  const filtered = getFilteredItems();

  count.textContent = `${filtered.length} of ${state.items.length} preview icons`;
  empty.hidden = filtered.length > 0;
  grid.innerHTML = "";

  for (const item of filtered) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "icon-tile";
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", String(item.id === state.selectedId));
    button.innerHTML = `${renderSvg(item, {
      size: Math.min(state.size, 40),
      color: state.color,
      rotate: state.rotate,
      hFlip: state.hFlip,
      vFlip: state.vFlip,
    })}<span class="tile-label">${item.name}</span><span class="tile-prefix">${item.prefix}</span>`;
    button.addEventListener("click", () => {
      state.selectedId = item.id;
      renderGrid();
      renderInspector();
    });
    grid.appendChild(button);
  }
}

function renderInspector() {
  const empty = document.getElementById("inspector-empty");
  const content = document.getElementById("inspector-content");
  const icon = state.items.find((item) => item.id === state.selectedId);

  if (!icon) {
    empty.hidden = false;
    content.hidden = true;
    return;
  }

  empty.hidden = true;
  content.hidden = false;

  document.getElementById("preview-stage").innerHTML = renderSvg(icon, {
    size: state.size,
    color: state.color,
    rotate: state.rotate,
    hFlip: state.hFlip,
    vFlip: state.vFlip,
  });
  document.getElementById("inspector-id").textContent = icon.id;

  const aliasEl = document.getElementById("inspector-alias");
  if (icon.aliasOf) {
    aliasEl.hidden = false;
    aliasEl.textContent = `Alias of ${icon.prefix}:${icon.aliasOf}`;
  } else {
    aliasEl.hidden = true;
  }

  const lic = icon.info.license || {};
  const licenseEl = document.getElementById("inspector-license");
  if (lic.url) {
    licenseEl.innerHTML = `${icon.info.name || icon.prefix} by ${icon.info.author?.name || "upstream authors"} (<a href="${lic.url}" target="_blank" rel="noreferrer">${lic.spdx || lic.title || "License"}</a>)`;
  } else {
    licenseEl.textContent = `${icon.info.name || icon.prefix} (${lic.spdx || "UNKNOWN"})`;
  }

  document.querySelector("#blood-snippet code").textContent = buildBloodSnippet(icon);
}

function showFeedback(message) {
  const el = document.getElementById("copy-feedback");
  el.textContent = message;
  window.setTimeout(() => {
    if (el.textContent === message) el.textContent = "";
  }, 1800);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showFeedback(`Copied ${label}.`);
  } catch {
    showFeedback(`Select and copy ${label} manually.`);
  }
}

function downloadSelectedSvg() {
  const icon = state.items.find((item) => item.id === state.selectedId);
  if (!icon) return;
  const svg = renderSvg(icon, {
    size: state.size,
    color: state.color,
    rotate: state.rotate,
    hFlip: state.hFlip,
    vFlip: state.vFlip,
  });
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${icon.prefix}-${icon.name}.svg`;
  a.click();
  URL.revokeObjectURL(url);
  showFeedback(`Downloaded ${icon.prefix}-${icon.name}.svg.`);
}

function bindControls() {
  const themeBtn = document.getElementById("theme-toggle");
  const params = new URLSearchParams(window.location.search);
  if (params.get("theme") === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeBtn.setAttribute("aria-pressed", "true");
    themeBtn.textContent = "Light preview";
  }

  themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const isDark = root.getAttribute("data-theme") === "dark";
    root.setAttribute("data-theme", isDark ? "light" : "dark");
    themeBtn.setAttribute("aria-pressed", String(!isDark));
    themeBtn.textContent = isDark ? "Dark preview" : "Light preview";
  });

  document.getElementById("search-input").addEventListener("input", (event) => {
    state.query = event.target.value;
    renderGrid();
  });

  document.getElementById("collection-select").addEventListener("change", (event) => {
    state.collection = event.target.value;
    renderGrid();
  });

  const sizeRange = document.getElementById("size-range");
  const sizeValue = document.getElementById("size-value");
  sizeRange.addEventListener("input", (event) => {
    state.size = Number(event.target.value);
    sizeValue.textContent = `${state.size}px`;
    renderGrid();
    renderInspector();
  });

  const colorInput = document.getElementById("color-input");
  const colorText = document.getElementById("color-text");
  colorInput.addEventListener("input", (event) => {
    state.color = event.target.value;
    colorText.value = state.color;
    renderGrid();
    renderInspector();
  });
  colorText.addEventListener("input", (event) => {
    const val = event.target.value.trim();
    state.color = val || "currentColor";
    if (/^#[0-9a-fA-F]{6}$/.test(state.color)) {
      colorInput.value = state.color;
    }
    renderGrid();
    renderInspector();
  });

  const rotateBtn = document.getElementById("rotate-btn");
  rotateBtn.addEventListener("click", () => {
    state.rotate = (state.rotate + 1) % 4;
    rotateBtn.textContent = `Rotate ${state.rotate * 90}°`;
    renderGrid();
    renderInspector();
  });

  const hFlipBtn = document.getElementById("hflip-btn");
  hFlipBtn.addEventListener("click", () => {
    state.hFlip = !state.hFlip;
    hFlipBtn.setAttribute("aria-pressed", String(state.hFlip));
    renderGrid();
    renderInspector();
  });

  const vFlipBtn = document.getElementById("vflip-btn");
  vFlipBtn.addEventListener("click", () => {
    state.vFlip = !state.vFlip;
    vFlipBtn.setAttribute("aria-pressed", String(state.vFlip));
    renderGrid();
    renderInspector();
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    state.size = 32;
    state.color = "currentColor";
    state.rotate = 0;
    state.hFlip = false;
    state.vFlip = false;
    sizeRange.value = "32";
    sizeValue.textContent = "32px";
    colorText.value = "currentColor";
    rotateBtn.textContent = "Rotate 0°";
    hFlipBtn.setAttribute("aria-pressed", "false");
    vFlipBtn.setAttribute("aria-pressed", "false");
    renderGrid();
    renderInspector();
  });

  document.getElementById("copy-id-btn").addEventListener("click", () => {
    const icon = state.items.find((item) => item.id === state.selectedId);
    if (icon) copyText(icon.id, "icon name");
  });

  document.getElementById("copy-code-btn").addEventListener("click", () => {
    const icon = state.items.find((item) => item.id === state.selectedId);
    if (icon) copyText(buildBloodSnippet(icon), "Blood snippet");
  });

  document.getElementById("download-svg-btn").addEventListener("click", downloadSelectedSvg);
}

async function loadCollections() {
  const select = document.getElementById("collection-select");
  const loaded = [];

  for (const prefix of COLLECTION_FILES) {
    try {
      const response = await fetch(`../../collections/${prefix}.json`);
      if (!response.ok) continue;
      const set = await response.json();
      state.sets.set(set.prefix, set);

      const option = document.createElement("option");
      option.value = set.prefix;
      option.textContent = `${set.info?.name || set.prefix} (${set.prefix})`;
      select.appendChild(option);

      for (const name of Object.keys(set.icons || {})) {
        const icon = resolveIcon(set, name);
        if (icon) loaded.push(icon);
      }
      for (const name of Object.keys(set.aliases || {})) {
        const icon = resolveIcon(set, name);
        if (icon) loaded.push(icon);
      }
    } catch {
      // Ignore individual missing files so the rest of the catalog still renders.
    }
  }

  state.items = loaded;
  if (loaded.length > 0) {
    state.selectedId = loaded[0].id;
  } else {
    document.getElementById("status-count").textContent = "Serve over HTTP to load collections";
  }

  renderGrid();
  renderInspector();
}

bindControls();
loadCollections();
