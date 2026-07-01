const cfg = window.THEOS_CONFIG;
const form = document.getElementById("form");
const input = document.getElementById("assunto");
const btn = document.getElementById("btn");
const statusEl = document.getElementById("status");
const out = document.getElementById("resultado");

// Chips de exemplo preenchem e disparam a busca
document.querySelectorAll(".chip").forEach((c) =>
  c.addEventListener("click", () => {
    input.value = c.textContent;
    form.requestSubmit();
  })
);

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const assunto = input.value.trim();
  if (!assunto) return;
  setLoading(true);
  out.innerHTML = "";
  try {
    const r = await fetch(`${cfg.SUPABASE_URL}/functions/v1/${cfg.FUNCTION}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cfg.SUPABASE_ANON_KEY}`,
        apikey: cfg.SUPABASE_ANON_KEY,
      },
      body: JSON.stringify({ assunto }),
    });
    if (!r.ok) throw new Error(`Erro ${r.status}: ${await r.text()}`);
    render(await r.json());
  } catch (err) {
    statusEl.hidden = false;
    statusEl.innerHTML = `<span class="erro">Não foi possível pesquisar agora. ${escapeHtml(
      err.message || ""
    )}</span>`;
  } finally {
    setLoading(false, true);
  }
});

function setLoading(on, keepStatus) {
  btn.disabled = on;
  if (on) {
    statusEl.hidden = false;
    statusEl.innerHTML = `<span class="spinner"></span> Pesquisando nas Escrituras…`;
  } else if (!keepStatus) {
    statusEl.hidden = true;
  }
}

function render(d) {
  statusEl.hidden = true;
  const parts = [];

  if (d.melhor_texto) {
    parts.push(card("1 · Melhor texto bíblico", verseBlock(d.melhor_texto) +
      (d.melhor_texto.porque ? `<p>${escapeHtml(d.melhor_texto.porque)}</p>` : "")));
  }
  if (Array.isArray(d.complementares) && d.complementares.length) {
    const li = d.complementares
      .map(
        (c) =>
          `<li><span class="ref">${escapeHtml(c.referencia)}</span>${
            c.texto ? ` — ${escapeHtml(c.texto)}` : ""
          }${c.contribuicao ? `<br><span class="note">${escapeHtml(c.contribuicao)}</span>` : ""}</li>`
      )
      .join("");
    parts.push(card("2 · Textos complementares", `<ul class="lista-comp">${li}</ul>`));
  }
  pushIf(parts, "3 · Contexto bíblico", d.contexto);
  pushIf(parts, "4 · Princípio espiritual", d.principio);
  pushIf(parts, "5 · Aplicação prática", d.aplicacao);
  pushIf(parts, "6 · Ligações com outras partes da Bíblia", d.ligacoes);
  pushIf(parts, "7 · Cuidados de interpretação", d.cuidados);
  pushIf(parts, "8 · Resumo", d.resumo);

  out.innerHTML = parts.join("");
  out.scrollIntoView({ behavior: "smooth", block: "start" });
}

function verseBlock(v) {
  return `<div class="verse">
    <span class="ref">${escapeHtml(v.referencia || "")}</span>
    <span class="txt">${escapeHtml(v.texto || "")}</span>
  </div>`;
}
function card(title, inner) {
  return `<section class="card"><h2>${escapeHtml(title)}</h2>${inner}</section>`;
}
function pushIf(arr, title, text) {
  if (!text) return;
  const body = Array.isArray(text)
    ? text.map((t) => `<p>${escapeHtml(t)}</p>`).join("")
    : `<p>${escapeHtml(text)}</p>`;
  arr.push(card(title, body));
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
