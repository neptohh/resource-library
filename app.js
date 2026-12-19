// Resource Library: a tiny demo app for the CSIS 2200 GitHub + Copilot presentation.

const resources = [
  { title: "GitHub Docs", url: "https://docs.github.com", tags: ["github", "docs"] },
  { title: "GitHub Copilot plans", url: "https://docs.github.com/en/copilot/get-started/plans", tags: ["github", "ai"] },
  { title: "MDN Web Docs", url: "https://developer.mozilla.org", tags: ["docs", "web"] },
  { title: "Figma", url: "https://www.figma.com", tags: ["design", "tools"] },
  { title: "VS Code", url: "https://code.visualstudio.com", tags: ["tools"] },
  { title: "Trello", url: "https://trello.com", tags: ["tools", "planning"] },
  { title: "W3Schools", url: "https://www.w3schools.com", tags: ["web", "docs"] }
];

const tagFilter = document.getElementById("tagFilter");
const searchBox = document.getElementById("search");
const list = document.getElementById("resourceList");
const resourceCount = document.getElementById("resourceCount");

function fillTagMenu() {
  const tags = [...new Set(resources.flatMap(r => r.tags))].sort();
  for (const tag of tags) {
    const option = document.createElement("option");
    option.value = tag;
    option.textContent = tag;
    tagFilter.appendChild(option);
  }
}

function getVisibleResources() {
  const tag = tagFilter.value;
  const text = searchBox.value.trim().toLowerCase();
  return resources.filter(r =>
    (tag === "all" || r.tags.includes(tag)) &&
    r.title.toLowerCase().includes(text)
  );
}

function render() {
  const visible = getVisibleResources();
  const noun = visible.length === 1 ? "resource" : "resources";
  resourceCount.textContent = `Showing ${visible.length} ${noun}`;

  list.innerHTML = "";
  for (const r of visible) {
    const item = document.createElement("li");
    item.innerHTML =
      `<a href="${r.url}" target="_blank">${r.title}</a>` +
      `<span class="tags">${r.tags.map(t => `<span class="tag">${t}</span>`).join("")}</span>`;
    list.appendChild(item);
  }
}

tagFilter.addEventListener("change", render);
searchBox.addEventListener("input", render);

fillTagMenu();
render();
