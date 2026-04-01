const inspectionModes = [
  {
    id: "coverage",
    label: "Coverage",
    description: "Focus on mandatory checkpoints and unserved streets.",
    color: "#58f2ce",
  },
  {
    id: "deviation",
    label: "Deviation",
    description: "Surface route drift, detours, and off-plan movement.",
    color: "#56b8ff",
  },
  {
    id: "risk",
    label: "Risk",
    description: "Highlight blocked segments and operational exceptions.",
    color: "#ff6f7d",
  },
];

const routes = [
  {
    id: "gr-17",
    truck: "GR-17",
    operator: "East River district",
    shift: "06:00 - 12:00",
    status: "attention",
    summary:
      "One mandatory alley pickup was missed after a blockage forced a loop around Linden St. Dispatch can see the deviation immediately and reschedule without reading raw GPS logs.",
    progressLabel: "9 of 14 checkpoints serviced",
    totalStops: 14,
    servicedStops: 9,
    mandatoryCoverage: 83,
    missedMandatory: 1,
    blockedSegments: 2,
    deviationMeters: 640,
    recoveryETA: "12 min",
    lastUpdate: "Updated 2 min ago",
    points: [
      { id: "depot", label: "Depot", x: 12, y: 82, time: "06:00", status: "visited", type: "depot" },
      { id: "cp-01", label: "CP-01", x: 20, y: 70, time: "06:18", status: "visited", type: "pickup" },
      { id: "cp-02", label: "CP-02", x: 30, y: 60, time: "06:31", status: "visited", type: "pickup", mandatory: true },
      { id: "cp-03", label: "CP-03", x: 42, y: 57, time: "06:44", status: "visited", type: "pickup" },
      { id: "cp-04", label: "CP-04", x: 49, y: 45, time: "06:56", status: "visited", type: "pickup", mandatory: true },
      { id: "cp-05", label: "CP-05", x: 57, y: 33, time: "07:12", status: "blocked", type: "pickup", mandatory: true },
      { id: "cp-06", label: "CP-06", x: 69, y: 24, time: "07:25", status: "visited", type: "pickup" },
      { id: "cp-07", label: "CP-07", x: 79, y: 28, time: "07:39", status: "deviated", type: "pickup" },
      { id: "cp-08", label: "CP-08", x: 84, y: 41, time: "07:55", status: "current", type: "pickup", mandatory: true },
      { id: "cp-09", label: "CP-09", x: 77, y: 56, time: "08:12", status: "pending", type: "pickup" },
      { id: "cp-10", label: "CP-10", x: 64, y: 68, time: "08:24", status: "pending", type: "pickup", mandatory: true },
      { id: "cp-11", label: "CP-11", x: 49, y: 76, time: "08:39", status: "missed", type: "pickup", mandatory: true },
      { id: "cp-12", label: "Transfer", x: 29, y: 82, time: "09:04", status: "pending", type: "transfer" },
    ],
    events: [
      {
        title: "Blocked street at Linden St",
        stop: "CP-05",
        severity: "high",
        description: "Construction cones force a detour around the block. Inspection mode marks the segment as operationally incomplete.",
      },
      {
        title: "Mandatory alley pickup missed",
        stop: "CP-11",
        severity: "high",
        description: "A required checkpoint behind the market was not serviced after the vehicle rejoined the route late.",
      },
      {
        title: "Recovery loop in progress",
        stop: "CP-08",
        severity: "medium",
        description: "Driver has resumed the planned corridor. Estimated recovery to nominal schedule is 12 minutes.",
      },
    ],
  },
  {
    id: "gr-08",
    truck: "GR-08",
    operator: "Central market district",
    shift: "05:30 - 11:30",
    status: "healthy",
    summary:
      "Healthy route with full mandatory coverage. Useful as a comparison to show what a clean, on-plan morning shift looks like.",
    progressLabel: "12 of 13 checkpoints serviced",
    totalStops: 13,
    servicedStops: 12,
    mandatoryCoverage: 100,
    missedMandatory: 0,
    blockedSegments: 0,
    deviationMeters: 90,
    recoveryETA: "On schedule",
    lastUpdate: "Updated just now",
    points: [
      { id: "depot", label: "Depot", x: 10, y: 76, time: "05:30", status: "visited", type: "depot" },
      { id: "cp-01", label: "CM-01", x: 18, y: 66, time: "05:46", status: "visited", type: "pickup", mandatory: true },
      { id: "cp-02", label: "CM-02", x: 28, y: 55, time: "06:01", status: "visited", type: "pickup" },
      { id: "cp-03", label: "CM-03", x: 39, y: 46, time: "06:15", status: "visited", type: "pickup", mandatory: true },
      { id: "cp-04", label: "CM-04", x: 52, y: 42, time: "06:26", status: "visited", type: "pickup" },
      { id: "cp-05", label: "CM-05", x: 63, y: 48, time: "06:42", status: "visited", type: "pickup", mandatory: true },
      { id: "cp-06", label: "CM-06", x: 72, y: 59, time: "06:57", status: "visited", type: "pickup" },
      { id: "cp-07", label: "CM-07", x: 80, y: 70, time: "07:11", status: "current", type: "pickup", mandatory: true },
      { id: "cp-08", label: "CM-08", x: 71, y: 80, time: "07:26", status: "pending", type: "pickup" },
      { id: "cp-09", label: "CM-09", x: 57, y: 84, time: "07:40", status: "pending", type: "pickup", mandatory: true },
      { id: "cp-10", label: "CM-10", x: 42, y: 81, time: "07:53", status: "pending", type: "pickup" },
      { id: "cp-11", label: "CM-11", x: 29, y: 84, time: "08:08", status: "pending", type: "transfer" },
    ],
    events: [
      {
        title: "Route operating nominally",
        stop: "CM-07",
        severity: "low",
        description: "The truck is inside the planned corridor with only 90 meters of drift, likely from parking maneuvers.",
      },
      {
        title: "All mandatory pickups complete so far",
        stop: "CM-07",
        severity: "low",
        description: "Coverage inspection stays fully green. Good control example for stakeholder demos.",
      },
    ],
  },
  {
    id: "gr-24",
    truck: "GR-24",
    operator: "Harbor industrial belt",
    shift: "06:30 - 13:30",
    status: "risk",
    summary:
      "Industrial route with repeated stop delays. No missed mandatory points yet, but queueing at transfer access roads is turning into a schedule risk.",
    progressLabel: "6 of 11 checkpoints serviced",
    totalStops: 11,
    servicedStops: 6,
    mandatoryCoverage: 92,
    missedMandatory: 0,
    blockedSegments: 1,
    deviationMeters: 280,
    recoveryETA: "18 min",
    lastUpdate: "Updated 4 min ago",
    points: [
      { id: "depot", label: "Depot", x: 13, y: 28, time: "06:30", status: "visited", type: "depot" },
      { id: "cp-01", label: "HB-01", x: 24, y: 24, time: "06:47", status: "visited", type: "pickup", mandatory: true },
      { id: "cp-02", label: "HB-02", x: 37, y: 21, time: "07:01", status: "visited", type: "pickup" },
      { id: "cp-03", label: "HB-03", x: 53, y: 20, time: "07:14", status: "visited", type: "pickup", mandatory: true },
      { id: "cp-04", label: "HB-04", x: 67, y: 27, time: "07:28", status: "visited", type: "pickup" },
      { id: "cp-05", label: "HB-05", x: 79, y: 38, time: "07:43", status: "blocked", type: "pickup", mandatory: true },
      { id: "cp-06", label: "HB-06", x: 84, y: 54, time: "07:58", status: "current", type: "pickup" },
      { id: "cp-07", label: "HB-07", x: 72, y: 67, time: "08:16", status: "pending", type: "pickup", mandatory: true },
      { id: "cp-08", label: "HB-08", x: 55, y: 74, time: "08:31", status: "pending", type: "transfer" },
      { id: "cp-09", label: "HB-09", x: 38, y: 67, time: "08:49", status: "pending", type: "pickup" },
      { id: "cp-10", label: "HB-10", x: 21, y: 55, time: "09:04", status: "pending", type: "pickup", mandatory: true },
    ],
    events: [
      {
        title: "Queue near harbor gate",
        stop: "HB-05",
        severity: "medium",
        description: "Transfer access lane is compressed by incoming trucks. Delay is not a failure yet, but the risk view exposes it early.",
      },
      {
        title: "Blocked access to yard 4",
        stop: "HB-05",
        severity: "high",
        description: "Temporary closure forces the vehicle to wait before serving the industrial pickup point.",
      },
    ],
  },
];

const state = {
  selectedRouteId: "gr-17",
  inspectionMode: "coverage",
  activePointIndex: 8,
  autoplay: false,
};

const els = {
  metrics: document.querySelector("#metrics"),
  routeTitle: document.querySelector("#route-title"),
  modeSwitch: document.querySelector("#mode-switch"),
  mapMeta: document.querySelector("#map-meta"),
  routeSummary: document.querySelector("#route-summary"),
  mapStage: document.querySelector("#map-stage"),
  legend: document.querySelector("#legend"),
  fleetList: document.querySelector("#fleet-list"),
  checkpointSummary: document.querySelector("#checkpoint-summary"),
  checkpointList: document.querySelector("#checkpoint-list"),
  eventFeed: document.querySelector("#event-feed"),
  timelineSlider: document.querySelector("#timeline-slider"),
  timelineCaptions: document.querySelector("#timeline-captions"),
  timelineTrack: document.querySelector("#timeline-track"),
  autoplayToggle: document.querySelector("#autoplay-toggle"),
};

let autoplayTimer = null;

function getSelectedRoute() {
  return routes.find((route) => route.id === state.selectedRouteId);
}

function toViewBox(point) {
  return {
    x: point.x * 7,
    y: point.y * 4.8,
  };
}

function buildSmoothPath(points) {
  const scaled = points.map(toViewBox);
  if (!scaled.length) return "";
  if (scaled.length === 1) return `M ${scaled[0].x} ${scaled[0].y}`;

  let path = `M ${scaled[0].x} ${scaled[0].y}`;
  for (let index = 1; index < scaled.length - 1; index += 1) {
    const current = scaled[index];
    const next = scaled[index + 1];
    const midX = (current.x + next.x) / 2;
    const midY = (current.y + next.y) / 2;
    path += ` Q ${current.x} ${current.y} ${midX} ${midY}`;
  }
  const penultimate = scaled[scaled.length - 2];
  const last = scaled[scaled.length - 1];
  path += ` Q ${penultimate.x} ${penultimate.y} ${last.x} ${last.y}`;
  return path;
}

function shortenLabel(text, maxLength = 18) {
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
}

function getStatusStyle(status) {
  switch (status) {
    case "visited":
      return { label: "Visited", color: "#58f2ce" };
    case "current":
      return { label: "Current", color: "#ffffff" };
    case "blocked":
      return { label: "Blocked", color: "#ffb84d" };
    case "missed":
      return { label: "Missed", color: "#ff6f7d" };
    case "deviated":
      return { label: "Deviated", color: "#56b8ff" };
    default:
      return { label: "Pending", color: "#8ca2bf" };
  }
}

function getRouteTone(route) {
  switch (route.status) {
    case "healthy":
      return { label: "Healthy", color: "#58f2ce", className: "accent-teal" };
    case "risk":
      return { label: "At risk", color: "#ffb84d", className: "accent-amber" };
    default:
      return { label: "Needs review", color: "#ff6f7d", className: "accent-rose" };
  }
}

function getSeverityStyle(severity) {
  switch (severity) {
    case "high":
      return { label: "High", color: "#ff6f7d" };
    case "medium":
      return { label: "Medium", color: "#ffb84d" };
    default:
      return { label: "Low", color: "#56b8ff" };
  }
}

function getCheckpointColor(point) {
  if (state.inspectionMode === "risk" && (point.status === "blocked" || point.status === "missed")) {
    return point.status === "blocked" ? "#ffb84d" : "#ff6f7d";
  }
  if (state.inspectionMode === "deviation" && point.status === "deviated") {
    return "#56b8ff";
  }
  if (point.status === "current") return "#ffffff";
  if (point.status === "visited") return "#58f2ce";
  if (point.status === "blocked") return "#ffb84d";
  if (point.status === "missed") return "#ff6f7d";
  return point.mandatory ? "#91ff7f" : "#8ca2bf";
}

function getActivePathColor() {
  const mode = inspectionModes.find((item) => item.id === state.inspectionMode);
  return mode ? mode.color : "#58f2ce";
}

function renderMetrics(route) {
  const metricCards = [
    {
      label: "Mandatory coverage",
      value: `${route.mandatoryCoverage}%`,
      footnote: route.missedMandatory
        ? `${route.missedMandatory} required stop needs recovery`
        : "All required stops are on plan",
    },
    {
      label: "Serviced checkpoints",
      value: `${route.servicedStops}/${route.totalStops}`,
      footnote: route.progressLabel,
    },
    {
      label: "Deviation from plan",
      value: `${route.deviationMeters} m`,
      footnote:
        route.deviationMeters > 300
          ? "Large enough to justify dispatch review"
          : "Within normal maneuver range",
    },
    {
      label: "Blocked segments",
      value: `${route.blockedSegments}`,
      footnote: `Recovery estimate: ${route.recoveryETA}`,
    },
  ];

  els.metrics.innerHTML = metricCards
    .map(
      (metric) => `
        <article class="card metric-card">
          <div class="metric-label">${metric.label}</div>
          <div class="metric-value">${metric.value}</div>
          <div class="metric-footnote">${metric.footnote}</div>
        </article>
      `
    )
    .join("");
}

function renderModeSwitch() {
  els.modeSwitch.innerHTML = inspectionModes
    .map(
      (mode) => `
        <button
          type="button"
          class="chip-button ${mode.id === state.inspectionMode ? "active" : ""}"
          data-mode="${mode.id}"
          title="${mode.description}"
        >
          ${mode.label}
        </button>
      `
    )
    .join("");
}

function renderMapMeta(route) {
  const tone = getRouteTone(route);
  const activePoint = route.points[state.activePointIndex] || route.points[route.points.length - 1];
  const pills = [
    {
      text: `${route.truck} · ${route.operator}`,
      color: tone.color,
    },
    {
      text: `${tone.label}`,
      color: tone.color,
    },
    {
      text: `${activePoint.label} at ${activePoint.time}`,
      color: getCheckpointColor(activePoint),
    },
    {
      text: route.lastUpdate,
      color: "#56b8ff",
    },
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

  els.routeSummary.textContent = route.summary;
}

function renderLegend() {
  const items = [
    { label: "Visited", color: "#58f2ce" },
    { label: "Current position", color: "#ffffff" },
    { label: "Pending", color: "#8ca2bf" },
    { label: "Blocked / delayed", color: "#ffb84d" },
    { label: "Missed mandatory", color: "#ff6f7d" },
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

function renderMap(route) {
  const path = buildSmoothPath(route.points);
  const tone = getRouteTone(route);
  const activeColor = getActivePathColor();
  const activePoint = route.points[state.activePointIndex] || route.points[route.points.length - 1];
  const activeScaled = toViewBox(activePoint);

  const zones = [
    "M 84 370 L 184 250 L 332 240 L 304 420 L 146 438 Z",
    "M 324 190 L 478 120 L 612 194 L 563 345 L 398 320 Z",
    "M 465 326 L 609 312 L 650 436 L 458 448 Z",
  ];

  const roads = [
    "M 70 420 L 240 235 L 380 220 L 608 86",
    "M 120 132 L 228 212 L 412 256 L 640 358",
    "M 198 444 L 298 364 L 468 314 L 650 204",
    "M 528 88 L 482 198 L 432 286 L 372 392",
  ];

  els.mapStage.innerHTML = `
    <svg class="map-svg" viewBox="0 0 700 480" aria-label="Route inspection map">
      ${zones.map((zone) => `<path class="map-zone" d="${zone}"></path>`).join("")}
      ${roads.map((road) => `<path class="road" d="${road}"></path>`).join("")}

      <path class="route-glow" d="${path}" stroke="${activeColor}"></path>
      <path class="route-line" d="${path}" stroke="${activeColor}"></path>
      <path class="route-dash" d="${path}" stroke="${tone.color}"></path>

      ${route.points
        .map((point, index) => {
          const scaled = toViewBox(point);
          const color = getCheckpointColor(point);
          const isActive = index === state.activePointIndex;
          const ringColor = point.mandatory ? "#91ff7f" : color;
          return `
            <g data-point="${point.id}">
              ${point.mandatory ? `<circle class="checkpoint-ring" cx="${scaled.x}" cy="${scaled.y}" r="15" stroke="${ringColor}"></circle>` : ""}
              <circle class="checkpoint-node" cx="${scaled.x}" cy="${scaled.y}" r="${isActive ? 9 : 7}" fill="${color}"></circle>
              <text class="checkpoint-label" x="${scaled.x + 12}" y="${scaled.y - 10}">${point.label}</text>
            </g>
          `;
        })
        .join("")}

      <circle class="current-pulse" cx="${activeScaled.x}" cy="${activeScaled.y}" r="18"></circle>
      <circle class="current-marker" cx="${activeScaled.x}" cy="${activeScaled.y}" r="10"></circle>

      ${route.events
        .slice(0, 2)
        .map((event, index) => {
          const relatedPoint = route.points.find((point) => point.label === event.stop || point.id === event.stop.toLowerCase());
          if (!relatedPoint) return "";
          const scaled = toViewBox(relatedPoint);
          const severity = getSeverityStyle(event.severity);
          const width = 142;
          const height = 38;
          const x = Math.min(Math.max(scaled.x + 10, 10), 700 - width - 10);
          const y = Math.min(Math.max(scaled.y - 58 - index * 6, 10), 480 - height - 10);
          return `
            <g>
              <rect class="event-callout" x="${x}" y="${y}" width="${width}" height="${height}" rx="12" stroke="${severity.color}"></rect>
              <text class="event-callout-text" x="${x + 12}" y="${y + 17}">${severity.label.toUpperCase()}</text>
              <text class="event-callout-text" x="${x + 12}" y="${y + 30}">${shortenLabel(event.title)}</text>
            </g>
          `;
        })
        .join("")}
    </svg>
  `;
}

function renderFleetList() {
  els.fleetList.innerHTML = routes
    .map((route) => {
      const tone = getRouteTone(route);
      return `
        <article class="fleet-item ${route.id === state.selectedRouteId ? "active" : ""}" data-route="${route.id}">
          <div class="fleet-item-top">
            <div>
              <div class="fleet-item-title">${route.truck}</div>
              <div class="fleet-item-meta">${route.operator}</div>
            </div>
            <div class="status-pill" style="background:${tone.color}22;color:${tone.color}">
              ${tone.label}
            </div>
          </div>
          <p class="fleet-item-meta">${route.progressLabel}</p>
          <div class="fleet-item-meta">Shift ${route.shift} · Deviation ${route.deviationMeters} m</div>
        </article>
      `;
    })
    .join("");
}

function renderCheckpointPanel(route) {
  const mandatoryPoints = route.points.filter((point) => point.mandatory);
  const completedMandatory = mandatoryPoints.filter((point) => point.status === "visited" || point.status === "current").length;

  els.checkpointSummary.innerHTML = `
    <div>
      <strong>${route.mandatoryCoverage}%</strong>
      <span>Mandatory coverage for the selected route</span>
    </div>
    <div class="small-kpi">
      <strong>${completedMandatory}/${mandatoryPoints.length}</strong>
      <span>required points cleared</span>
    </div>
  `;

  els.checkpointList.innerHTML = mandatoryPoints
    .map((point) => {
      const style = getStatusStyle(point.status);
      return `
        <article class="checkpoint-item">
          <div class="checkpoint-item-top">
            <div>
              <div class="checkpoint-item-title">${point.label}</div>
              <div class="checkpoint-item-meta">${point.time} · ${point.type}</div>
            </div>
            <div class="status-pill" style="background:${style.color}22;color:${style.color}">
              ${style.label}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderEventFeed(route) {
  els.eventFeed.innerHTML = route.events
    .map((event) => {
      const severity = getSeverityStyle(event.severity);
      return `
        <article class="feed-item" style="border-left-color:${severity.color}">
          <div class="feed-item-top">
            <div>
              <div class="feed-item-title">${event.title}</div>
              <div class="feed-item-meta">${event.stop}</div>
            </div>
            <div class="severity-pill" style="background:${severity.color}22;color:${severity.color}">
              ${severity.label}
            </div>
          </div>
          <div class="feed-item-body">${event.description}</div>
        </article>
      `;
    })
    .join("");
}

function renderTimeline(route) {
  els.timelineSlider.max = String(route.points.length - 1);
  els.timelineSlider.value = String(state.activePointIndex);

  const activePoint = route.points[state.activePointIndex];
  const firstPoint = route.points[0];
  const lastPoint = route.points[route.points.length - 1];

  els.timelineCaptions.innerHTML = `
    <span>${firstPoint.time} · ${firstPoint.label}</span>
    <span>${activePoint.time} · ${activePoint.label}</span>
    <span>${lastPoint.time} · ${lastPoint.label}</span>
  `;

  els.timelineTrack.innerHTML = route.points
    .map((point, index) => {
      const style = getStatusStyle(point.status);
      return `
        <article class="timeline-item ${index === state.activePointIndex ? "active" : ""}">
          <div class="timeline-item-index">${index + 1}</div>
          <div>
            <div class="timeline-item-title">${point.label}</div>
            <div class="timeline-item-meta">${point.time} · ${point.type}</div>
          </div>
          <div class="status-pill" style="background:${style.color}22;color:${style.color}">
            ${style.label}
          </div>
        </article>
      `;
    })
    .join("");
}

function bindFleetClicks() {
  document.querySelectorAll("[data-route]").forEach((element) => {
    element.addEventListener("click", () => {
      state.selectedRouteId = element.dataset.route;
      const route = getSelectedRoute();
      const currentIndex = route.points.findIndex((point) => point.status === "current");
      state.activePointIndex = currentIndex >= 0 ? currentIndex : Math.min(route.points.length - 1, 0);
      renderApp();
    });
  });
}

function bindModeSwitch() {
  document.querySelectorAll("[data-mode]").forEach((element) => {
    element.addEventListener("click", () => {
      state.inspectionMode = element.dataset.mode;
      renderApp();
    });
  });
}

function stopAutoplay() {
  if (autoplayTimer) {
    window.clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
  state.autoplay = false;
  els.autoplayToggle.classList.remove("active");
  els.autoplayToggle.textContent = "Auto-play";
}

function startAutoplay() {
  stopAutoplay();
  state.autoplay = true;
  els.autoplayToggle.classList.add("active");
  els.autoplayToggle.textContent = "Pause";
  autoplayTimer = window.setInterval(() => {
    const route = getSelectedRoute();
    if (state.activePointIndex >= route.points.length - 1) {
      state.activePointIndex = 0;
    } else {
      state.activePointIndex += 1;
    }
    renderApp(false);
  }, 1800);
}

function renderApp(shouldRebind = true) {
  const route = getSelectedRoute();
  els.routeTitle.textContent = `${route.truck} inspection`;
  renderMetrics(route);
  renderModeSwitch();
  renderMapMeta(route);
  renderMap(route);
  renderLegend();
  renderFleetList();
  renderCheckpointPanel(route);
  renderEventFeed(route);
  renderTimeline(route);

  if (shouldRebind) {
    bindFleetClicks();
    bindModeSwitch();
  }
}

els.timelineSlider.addEventListener("input", (event) => {
  state.activePointIndex = Number(event.target.value);
  renderApp(false);
});

els.autoplayToggle.addEventListener("click", () => {
  if (state.autoplay) {
    stopAutoplay();
  } else {
    startAutoplay();
  }
});

renderApp();
