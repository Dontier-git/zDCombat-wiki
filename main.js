// Shared layout for the zDCombat wiki pages.
const PAGES = [
  { group: "Start" },
  { file: "index", label: "Overview" },
  { file: "install", label: "Installation" },
  { group: "Combat" },
  { file: "combat", label: "Combat Systems" },
  { file: "config", label: "config.yml" },
  { file: "flags", label: "Flags (flags.yml)" },
  { file: "blockeditems", label: "Blocked Items" },
  { file: "messages", label: "Messages & Death Messages" },
  { file: "sounds", label: "Sounds" },
  { group: "Menus & Cosmetics" },
  { file: "menus", label: "Menu System" },
  { file: "effects", label: "Kill Effects & Sounds" },
  { group: "Reference" },
  { file: "commands", label: "Commands" },
  { file: "permissions", label: "Permissions" },
  { file: "placeholders", label: "Placeholders" },
  { file: "data", label: "Data & Safe Mode" }
];

(function () {
  const here = location.pathname.split("/").pop() || "index.html";
  const pageFile = here.replace(".html", "");
  const inPages = location.pathname.includes("/pages/");

  const nav = document.createElement("nav");
  nav.className = "sidenav";
  nav.id = "sidenav";
  for (const entry of PAGES) {
    if (entry.group) {
      const div = document.createElement("div");
      div.className = "group";
      div.textContent = entry.group;
      nav.appendChild(div);
      continue;
    }
    const a = document.createElement("a");
    a.textContent = entry.label;
    a.href = inPages ? entry.file + ".html" : "pages/" + entry.file + ".html";
    if (entry.file === pageFile) a.className = "active";
    nav.appendChild(a);
  }

  const bar = document.createElement("header");
  bar.className = "topbar";
  bar.innerHTML =
    '<div class="brand"><span class="zd">zD</span><span class="combat">Combat</span>' +
    '<span class="tag">Wiki v' + WIKI_VERSION + '</span></div>' +
    '<button class="burger" type="button" aria-label="Toggle navigation">Menu</button>';

  const body = document.body;
  const layout = document.createElement("div");
  layout.className = "layout";
  while (body.firstChild) layout.appendChild(body.firstChild);
  layout.insertBefore(nav, layout.firstChild);
  body.insertBefore(bar, body.firstChild);
  body.appendChild(layout);

  bar.querySelector(".burger").addEventListener("click", () => nav.classList.toggle("open"));

  const foot = document.createElement("footer");
  foot.className = "pagefoot";
  foot.innerHTML = 'zDCombat v' + WIKI_VERSION + ' wiki. Use the sidebar to move between sections.';
  layout.querySelector("main").appendChild(foot);
})();
