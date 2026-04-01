const scenario = {
  title: "Missed alley pickup after a blocked street",
  summary:
    "This route shows the actual route inspection problem. A garbage truck hits a blockage at Linden St, takes a legal detour, returns to the main corridor, but skips one mandatory alley pickup behind the market. Raw GPS replay looks almost fine. The algorithm makes the failure obvious.",
  facts: [
    { label: "Blocked street", value: "Linden St" },
    { label: "Route drift", value: "640 m" },
    { label: "Mandatory point missed", value: "CP-11" },
    { label: "Recovery ETA", value: "12 min" },
  ],
  roads: [
    { name: "River Service Rd", labelX: 108, labelY: 366, points: [[66, 430], [116, 356], [164, 316], [222, 282], [280, 250]] },
    { name: "Market Spine", labelX: 388, labelY: 158, points: [[280, 250], [336, 208], [392, 166], [448, 132], [496, 120], [548, 132], [586, 184], [590, 246]] },
    { name: "Linden Detour", labelX: 504, labelY: 174, points: [[448, 132], [484, 172], [542, 194], [582, 246]] },
    { name: "South Return", labelX: 486, labelY: 342, points: [[590, 246], [560, 308], [518, 356], [454, 394], [388, 422], [314, 430], [228, 426]] },
    { name: "Old Market Alley", labelX: 434, labelY: 430, points: [[388, 422], [430, 404], [474, 378]] },
    { name: "Transfer Gate", labelX: 250, labelY: 452, points: [[314, 430], [270, 430], [228, 426], [176, 414]] },
  ],
  plannedPath: [
    [66, 430],
    [116, 356],
    [164, 316],
    [222, 282],
    [280, 250],
    [336, 208],
    [392, 166],
    [448, 132],
    [496, 120],
    [548, 132],
    [586, 184],
    [590, 246],
    [560, 308],
    [518, 356],
    [454, 394],
    [388, 422],
    [430, 404],
    [388, 422],
    [314, 430],
    [228, 426],
  ],
  actualPath: [
    [66, 430],
    [116, 356],
    [164, 316],
    [222, 282],
    [280, 250],
    [336, 208],
    [392, 166],
    [448, 132],
    [484, 172],
    [542, 194],
    [582, 246],
    [560, 308],
    [518, 356],
    [454, 394],
    [388, 422],
    [314, 430],
    [228, 426],
  ],
  stops: [
    { id: "depot", label: "Depot", x: 66, y: 430, time: "06:00", status: "visited", note: "Truck leaves yard on plan.", pathIndex: 0 },
    { id: "cp-01", label: "CP-01", x: 116, y: 356, time: "06:18", status: "visited", note: "First residential pickup complete.", pathIndex: 1 },
    { id: "cp-02", label: "CP-02", x: 164, y: 316, time: "06:31", status: "visited", mandatory: true, note: "Mandatory pickup confirmed.", pathIndex: 2 },
    { id: "cp-03", label: "CP-03", x: 222, y: 282, time: "06:44", status: "visited", note: "Main corridor still healthy.", pathIndex: 3 },
    { id: "cp-04", label: "CP-04", x: 336, y: 208, time: "06:56", status: "visited", mandatory: true, note: "Last clean checkpoint before blockage.", pathIndex: 5 },
    { id: "cp-05", label: "CP-05", x: 448, y: 132, time: "07:12", status: "blocked", mandatory: true, note: "Linden St blocked by roadworks.", pathIndex: 7 },
    { id: "cp-06", label: "CP-06", x: 542, y: 194, time: "07:39", status: "deviated", note: "Truck is still legal, but outside planned corridor.", pathIndex: 9 },
    { id: "cp-07", label: "CP-07", x: 582, y: 246, time: "07:55", status: "current", mandatory: true, note: "Vehicle has rejoined the route.", pathIndex: 10 },
    { id: "cp-08", label: "CP-08", x: 560, y: 308, time: "08:12", status: "pending", note: "Next residential pickup.", pathIndex: 11 },
    { id: "cp-09", label: "CP-09", x: 518, y: 356, time: "08:24", status: "pending", mandatory: true, note: "Mandatory checkpoint still ahead.", pathIndex: 12 },
    { id: "cp-10", label: "CP-10", x: 454, y: 394, time: "08:39", status: "pending", note: "Main road return.", pathIndex: 13 },
    { id: "cp-11", label: "CP-11", x: 430, y: 404, time: "08:46", status: "missed", mandatory: true, note: "Mandatory alley behind market is not on the actual path.", plannedOnly: true },
    { id: "transfer", label: "Transfer", x: 314, y: 430, time: "09:04", status: "pending", note: "Waste transfer gate.", pathIndex: 15 },
  ],
  proof: [
    {
      title: "Without the algorithm",
      body: "Dispatch sees a mostly normal GPS line with one detour and assumes the truck recovered.",
    },
    {
      title: "With corridor snapping",
      body: "The route is matched to legal road segments, so the detour is shown as controlled drift instead of noisy GPS scatter.",
    },
    {
      title: "With checkpoint inspection",
      body: "CP-11 in Old Market Alley is provably unserved because the actual path never enters that branch.",
    },
    {
      title: "With operational output",
      body: "The system can trigger one action: send a recovery pass only for the missed mandatory alley, not for the whole route.",
    },
  ],
  decisions: [
    {
      title: "1. Detect the blockage",
      body: "Linden St is blocked, so the route leaves the planned corridor for a justified reason.",
    },
    {
      title: "2. Distinguish legal detour from service completion",
      body: "The truck returns to the main road, but that does not mean all required service points were covered.",
    },
    {
      title: "3. Flag the exact missed obligation",
      body: "The mandatory alley CP-11 remains red because the vehicle never entered Old Market Alley.",
    },
    {
      title: "4. Recover only what matters",
      body: "Dispatch sends a short recovery task for CP-11 instead of rerouting the whole district.",
    },
  ],
};

const modes = [
  {
    id: "coverage",
    label: "Coverage",
    description: "Show mandatory service compliance.",
    accent: "#58f2ce",
  },
  {
    id: "deviation",
    label: "Deviation",
    description: "Show where the truck left the planned corridor.",
    accent: "#56b8ff",
  },
  {
    id: "risk",
    label: "Risk",
    description: "Show blocked segments and the operational failure.",
    accent: "#ff7e6b",
  },
];

const state = {
  mode: "coverage",
  activeStopIndex: scenario.stops.findIndex((stop) => stop.status === "current"),
};

const els = {
  facts: document.querySelector("#case-facts"),
  modeSwitch: document.querySelector("#mode-switch"),
  routeSummary: document.querySelector("#route-summary"),
  mapMeta: document.querySelector("#map-meta"),
  mapStage: document.querySelector("#map-stage"),
  legend: document.querySelector("#legend"),
  proofList: document.querySelector("#proof-list"),
  decisionList: document.querySelector("#decision-list"),
  timelineSlider: document.querySelector("#timeline-slider"),
  timelineCaptions: document.querySelector("#timeline-captions"),
  focusTitle: document.querySelector("#focus-title"),
  focusCopy: document.querySelector("#focus-copy"),
};

function getMode() {
  return modes.find((mode) => mode.id === state.mode);
}

function pathFromPoints(points) {
  if (!points.length) return "";
  return points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");
}

function stopStyle(status) {
  switch (status) {
    case "visited":
      return { label: "Visited", color: "#58f2ce" };
    case "current":
      return { label: "Current", color: "#ffffff" };
    case "blocked":
      return { label: "Blocked", color: "#ffb84d" };
    case "missed":
      return { label: "Missed", color: "#ff7e6b" };
    case "deviated":
      return { label: "Detour", color: "#56b8ff" };
    default:
      return { label: "Pending", color: "#8ca2bf" };
  }
}

function routeProgressPath() {
  const activeStop = scenario.stops[state.activeStopIndex];
  const activePathIndex = typeof activeStop.pathIndex === "number" ? activeStop.pathIndex : scenario.actualPath.length - 1;
  return pathFromPoints(scenario.actualPath.slice(0, activePathIndex + 1));
}

function buildModeOverlay() {
  if (state.mode === "coverage") {
    return `
      <path class="planned-emphasis" d="${pathFromPoints([
        [388, 422],
        [430, 404],
        [474, 378],
      ])}"></path>
      <circle class="alert-ring" cx="430" cy="404" r="18"></circle>
      <text class="map-callout" x="448" y="390">Missed mandatory alley</text>
    `;
  }

  if (state.mode === "deviation") {
    return `
      <path class="detour-emphasis" d="${pathFromPoints([
        [448, 132],
        [484, 172],
        [542, 194],
        [582, 246],
      ])}"></path>
      <text class="map-callout" x="490" y="156">Detour around Linden St</text>
    `;
  }

  return `
    <path class="risk-emphasis" d="${pathFromPoints([
      [448, 132],
      [496, 120],
      [548, 132],
    ])}"></path>
    <circle class="blocked-halo" cx="448" cy="132" r="20"></circle>
    <text class="map-callout" x="466" y="114">Blocked segment</text>
  `;
}

function renderFacts() {
  els.facts.innerHTML = scenario.facts
    .map(
      (fact) => `
        <div class="fact-pill">
          <span>${fact.label}</span>
          <strong>${fact.value}</strong>
        </div>
      `
    )
    .join("");
}

function renderModeSwitch() {
  els.modeSwitch.innerHTML = modes
    .map(
      (mode) => `
        <button
          type="button"
          class="chip-button ${mode.id === state.mode ? "active" : ""}"
          data-mode="${mode.id}"
          title="${mode.description}"
        >
          ${mode.label}
        </button>
      `
    )
    .join("");
}

function renderMeta() {
  const activeStop = scenario.stops[state.activeStopIndex];
  const style = stopStyle(activeStop.status);
  const mode = getMode();
  const pills = [
    { text: `Current focus: ${activeStop.label}`, color: style.color },
    { text: `${activeStop.time} checkpoint state`, color: style.color },
    { text: `${mode.label} inspection`, color: mode.accent },
  ];

  els.mapMeta.innerHTML = pills
    .map(
      (pill) => `
        <div class="meta-pill">
          <span class="meta-dot" style="background:${pill.color}"></span>
          ${pill.text}
        </div>
      `
    )
    .join("");
}

function renderMap() {
  const activeStop = scenario.stops[state.activeStopIndex];
  const mode = getMode();
  const plannedPath = pathFromPoints(scenario.plannedPath);
  const fullActualPath = pathFromPoints(scenario.actualPath);
  const progressPath = routeProgressPath();

  els.mapStage.innerHTML = `
    <svg class="map-svg" viewBox="0 0 700 480" aria-label="Route inspection use case map">
      <rect x="0" y="0" width="700" height="480" class="map-base"></rect>
      <path d="M 18 444 L 18 74 L 312 42 L 664 82 L 664 460 Z" class="city-block"></path>
      <path d="M 360 34 L 684 72 L 684 132 L 408 92 Z" class="water-band"></path>

      ${scenario.roads
        .map((road) => `<path class="road-bed" d="${pathFromPoints(road.points)}"></path>`)
        .join("")}
      ${scenario.roads
        .map((road) => `<path class="road-center" d="${pathFromPoints(road.points)}"></path>`)
        .join("")}
      ${scenario.roads
        .map((road) => `<text class="road-label" x="${road.labelX}" y="${road.labelY}">${road.name}</text>`)
        .join("")}

      <path class="planned-route" d="${plannedPath}"></path>
      <path class="actual-route-shadow" d="${fullActualPath}"></path>
      <path class="actual-route-progress" d="${progressPath}" style="stroke:${mode.accent}"></path>

      ${buildModeOverlay()}

      ${scenario.stops
        .map((stop, index) => {
          const style = stopStyle(stop.status);
          const isActive = index === state.activeStopIndex;
          const ring = stop.mandatory ? `<circle class="mandatory-ring" cx="${stop.x}" cy="${stop.y}" r="15"></circle>` : "";
          return `
            <g>
              ${ring}
              <circle class="stop-node" cx="${stop.x}" cy="${stop.y}" r="${isActive ? 9 : 7}" fill="${style.color}"></circle>
              <text class="stop-label" x="${stop.x + 12}" y="${stop.y - 11}">${stop.label}</text>
            </g>
          `;
        })
        .join("")}

      <circle class="current-pulse" cx="${activeStop.x}" cy="${activeStop.y}" r="18"></circle>
      <circle class="current-marker" cx="${activeStop.x}" cy="${activeStop.y}" r="10"></circle>
    </svg>
  `;
}

function renderLegend() {
  const items = [
    { label: "Planned route", color: "#8095af" },
    { label: "Actual driven route", color: getMode().accent },
    { label: "Mandatory checkpoint", color: "#9eff7c" },
    { label: "Missed checkpoint", color: "#ff7e6b" },
  ];

  els.legend.innerHTML = items
    .map(
      (item) => `
        <div class="legend-item">
          <span class="legend-swatch" style="background:${item.color}"></span>
          ${item.label}
        </div>
      `
    )
    .join("");
}

function renderProof() {
  els.proofList.innerHTML = scenario.proof
    .map(
      (item) => `
        <article class="stack-card">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");
}

function renderDecisions() {
  els.decisionList.innerHTML = scenario.decisions
    .map(
      (item) => `
        <article class="stack-card">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `
    )
    .join("");
}

function renderTimeline() {
  const activeStop = scenario.stops[state.activeStopIndex];
  els.timelineSlider.max = String(scenario.stops.length - 1);
  els.timelineSlider.value = String(state.activeStopIndex);
  els.timelineCaptions.innerHTML = `
    <span>${activeStop.time} · ${activeStop.label}</span>
    <strong>${activeStop.note}</strong>
  `;
}

function renderScenarioText() {
  els.focusTitle.textContent = scenario.title;
  els.focusCopy.textContent = scenario.summary;
  els.routeSummary.innerHTML = `
    <strong>Why this is the demo:</strong>
    the truck is mostly fine, the GPS line is mostly fine, and still the operation failed at one required place. That is exactly where route inspection is more useful than plain map replay.
  `;
}

function bindModeSwitch() {
  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      render();
    });
  });
}

function render() {
  renderScenarioText();
  renderFacts();
  renderModeSwitch();
  renderMeta();
  renderMap();
  renderLegend();
  renderProof();
  renderDecisions();
  renderTimeline();
  bindModeSwitch();
}

els.timelineSlider.addEventListener("input", (event) => {
  state.activeStopIndex = Number(event.target.value);
  render();
});

render();
