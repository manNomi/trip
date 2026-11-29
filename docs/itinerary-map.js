import { readTripTimes, writeTripTimes } from "./trip-times.js";

const places = {
  sgn: ["떤선녓공항 국제선 T2", "이동", 106.663769, 10.816578, "Tan Son Nhat Airport International Terminal T2"],
  hotel: ["오 락 샤르네", "숙소", 106.703677, 10.772093, "Au Lac Charner 87 Ho Tung Mau"],
  "pho-ha": ["포하", "식사", 106.704876, 10.771433, "Pho Ha 19 Hai Trieu"],
  quynh: ["꾸인뉴 137", "마사지", 106.699946, 10.770801, "Quynh Nhu 137 Foot Massage 147-149 Ham Nghi"],
  arabica: ["% 아라비카 카페 아파트", "카페", 106.704092, 10.774322, "% Arabica Cafe Apartment 42 Nguyen Hue"],
  ngon: ["꽌안응온", "식사", 106.699656, 10.777344, "Nha Hang Ngon 160 Pasteur"],
  "bach-dang": ["박당 워터버스 부두", "이동", 106.707282, 10.775230, "Bach Dang Waterbus Station 10B Ton Duc Thang"],
  heritage: ["사이공 헤리티지", "마사지", 106.704647, 10.776904, "Saigon Heritage Spa 69 Hai Ba Trung"],
  "ben-thanh": ["벤탄시장", "관광", 106.698037, 10.772530, "Ben Thanh Market"],
  palace: ["통일궁", "관광", 106.695340, 10.777073, "Independence Palace 135 Nam Ky Khoi Nghia"],
  "miu-miu": ["미우미우 2호점", "마사지", 106.705273, 10.781474, "Miu Miu Spa 2 2B Chu Manh Trinh"],
  "bep-me-in": ["벱 메 인", "식사", 106.698207, 10.773994, "Bep Me In 136/9 Le Thanh Ton"],
  "fine-arts": ["호치민 시립미술관", "관광", 106.699309, 10.769718, "Ho Chi Minh City Museum of Fine Arts 97A Pho Duc Chinh"],
  okkio: ["오끼오 미술관점", "카페", 106.699743, 10.769492, "OKKIO Caffe Fine Arts Museum 97A Pho Duc Chinh"],
  "post-office": ["중앙우체국", "관광", 106.699899, 10.779951, "Saigon Central Post Office"],
  "book-street": ["응우옌반빈 책거리", "관광", 106.699695, 10.780574, "Nguyen Van Binh Book Street"],
  opera: ["사이공 오페라하우스", "관광", 106.703159, 10.776628, "Saigon Opera House"],
  "temple-leaf": ["템플리프 사우나 앤 스파", "마사지", 106.703712, 10.780263, "Temple Leaf Sauna 32 Thai Van Lung"],
  "thu-thiem": ["투티엠 부두", "이동", 106.709628, 10.772537, "Thu Thiem Waterbus Station"],
  riverside: ["투티엠 강변 공원", "관광", 106.709389, 10.772908, "Cong vien bo song Sai Gon Thu Thiem"],
  "hoa-tuc": ["호아뚝", "식사", 106.703620, 10.778520, "Hoa Tuc 74/7 Hai Ba Trung"],
  "me-healing": ["메 힐링 떤딘점", "마사지", 106.698329, 10.791871, "Me Healing 31 Nguyen Van Thu"],
  "cuc-gach": ["꾹각꽌", "식사", 106.689256, 10.793030, "Cuc Gach Quan 10 Dang Tat"],
  "tan-dinh": ["떤딘성당", "관광", 106.690820, 10.788426, "Tan Dinh Church 289 Hai Ba Trung"],
  cong: ["콩카페 핑크성당점", "카페", 106.690892, 10.789040, "Cong Caphe 274 Hai Ba Trung"],
  "war-museum": ["전쟁박물관", "관광", 106.692214, 10.779479, "War Remnants Museum 28 Vo Van Tan"],
  "ho-thi-ky-food": ["호티끼 먹거리 골목", "식사", 106.677311, 10.766196, "Ho Thi Ky Street Food Market"],
  "ho-thi-ky-flower": ["호티끼 꽃시장", "관광", 106.677800, 10.767200, "Ho Thi Ky Flower Market"],
  "cat-moc": ["깟목 스파", "마사지", 106.690290, 10.760919, "Cat Moc Spa 63 Tran Dinh Xu"],
};

const placeColors = {
  이동: "#42647d",
  숙소: "#354f47",
  식사: "#984931",
  마사지: "#745088",
  관광: "#215f4e",
  카페: "#80522d",
};

export function mountTripMap(onScheduleChanged) {
  const panel = document.querySelector("#trip-route");
  const list = panel.querySelector("[data-route-stops]");
  const mapStatus = panel.querySelector("[data-route-tiles]");
  const status = panel.querySelector("[data-route-status]");
  const selection = panel.querySelector("[data-route-selection]");
  const editor = panel.querySelector("[data-route-edit]");
  const timeInput = editor.querySelector("input");
  const fit = panel.querySelector("[data-route-fit]");
  const previous = panel.querySelector("[data-route-before]");
  const next = panel.querySelector("[data-route-after]");
  const reset = panel.querySelector("[data-route-reset]");
  const directions = panel.querySelector("[data-route-directions]");
  const dayLabel = panel.querySelector("[data-route-date]");
  const booking = panel.querySelector("[data-route-booking]");
  const defaults = Object.fromEntries(
    Array.from(document.querySelectorAll("[data-edit]"), row => [
      row.dataset.edit,
      row.querySelector("time").textContent,
    ]),
  );
  let edits = readTripTimes();
  let day;
  let route = [];
  let selected;
  let map;
  let mapRequest;

  function applyTimes(screen) {
    const steps = Array.from(screen.querySelectorAll("[data-next]"));
    for (const step of steps) {
      const id = step.dataset.edit;
      if (!id) continue;
      const time = step.querySelector("time");
      const value = edits[id] ?? defaults[id];
      time.textContent = value;
      time.dateTime = `${screen.dataset.date}T${value}:00+07:00`;
    }
    steps.sort((first, second) => Date.parse(first.querySelector("time").dateTime) -
      Date.parse(second.querySelector("time").dateTime));
    steps[0]?.parentElement.append(...steps);
  }

  for (const screen of document.querySelectorAll("[data-edit-from]")) applyTimes(screen);

  function show(screen) {
    if (screen === day) return;
    day = screen;
    selected = undefined;
    status.textContent = "";
    renderList();
    list.scrollTop = 0;
    if (panel.hidden) return;
    if (map) {
      map.draw(route, selected);
      requestAnimationFrame(() => fitDay());
      return;
    }
    if (mapRequest) return;
    mapRequest = loadOpenLayers().then(() => {
      map = createMap(panel.querySelector("#walk-map"), selectStop, () => {
        mapStatus.textContent = "배경 지도를 불러오지 못했어요. 장소 목록과 길찾기는 이용할 수 있어요.";
        mapStatus.hidden = false;
      });
      mapStatus.hidden = true;
      fit.disabled = false;
      map.draw(route, selected);
      if (!panel.hidden) requestAnimationFrame(() => fitDay());
    }).catch(() => {
      mapStatus.textContent = "지도를 열 수 없어요. 장소 목록에서 일정과 길찾기를 볼 수 있어요.";
    });
  }

  function fitDay() {
    map.fit(day.id === "day-1" ? route.filter(stop => stop.id !== "sgn") : route);
  }

  function renderList() {
    route = Array.from(day.querySelectorAll("[data-places]")).flatMap(row =>
      row.dataset.places.split(" ").map(id => {
        const [name, category, longitude, latitude, query] = places[id];
        return { id, row, name, category, coordinates: [longitude, latitude], query };
      }),
    );
    panel.hidden = route.length === 0;
    if (panel.hidden) return;

    const [year, month, date] = day.dataset.date.split("-").map(Number);
    const weekday = new Intl.DateTimeFormat("ko-KR", { timeZone: "UTC", weekday: "long" })
      .format(new Date(Date.UTC(year, month - 1, date)));
    dayLabel.textContent = `${month}월 ${date}일 ${weekday} | 장소 ${route.length}곳`;
    list.replaceChildren(...route.map((stop, index) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      const badge = document.createElement("span");
      const title = document.createElement("span");
      const meta = document.createElement("small");
      button.type = "button";
      button.className = "trip-route-stop";
      button.dataset.stop = stop.id;
      button.setAttribute("aria-pressed", String(stop.id === selected));
      badge.className = "trip-route-number";
      badge.style.setProperty("--stop-color", placeColors[stop.category]);
      badge.textContent = index + 1;
      title.textContent = stop.name;
      meta.textContent = `${stop.row.querySelector("time").textContent} ${stop.category}`;
      title.append(meta);
      button.append(badge, title);
      item.append(button);
      return item;
    }));
    reset.hidden = !Array.from(day.querySelectorAll("[data-edit]")).some(row => edits[row.dataset.edit]);
    renderSelection();
  }

  function selectStop(id, focusMap = false) {
    selected = id;
    for (const button of list.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.stop === id));
    }
    renderSelection();
    map?.draw(route, selected);
    if (focusMap) map?.focus(route.find(stop => stop.id === id));
  }

  function renderSelection() {
    const stop = route.find(point => point.id === selected);
    selection.hidden = !stop;
    if (!stop) return;
    directions.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(stop.query + " Ho Chi Minh City")}`;
    directions.textContent = `${stop.name} 길찾기`;
    const bookingLink = stop.row.querySelector('a[href^="./spas.html#booking-"]');
    booking.hidden = !bookingLink;
    if (bookingLink) booking.href = bookingLink.href;
    editor.hidden = !stop.row.dataset.edit;
    if (editor.hidden) return;
    const { rows, index } = editPosition(stop.row);
    timeInput.min = day.dataset.editFrom;
    timeInput.value = stop.row.querySelector("time").textContent;
    previous.disabled = index === 0;
    next.disabled = index === rows.length - 1;
  }

  function editPosition(row) {
    const rows = Array.from(day.querySelectorAll("[data-edit]"));
    return { rows, index: rows.indexOf(row) };
  }

  function update(changes, message) {
    edits = { ...edits, ...changes };
    for (const id of Object.keys(changes)) {
      if (edits[id] === defaults[id] || !edits[id]) delete edits[id];
    }
    const saved = writeTripTimes(edits);
    applyTimes(day);
    renderList();
    map?.draw(route, selected);
    status.textContent = saved ? message : "이 화면에는 반영했어요. 브라우저 저장이 꺼져 있어 새로 열면 기본 일정으로 돌아갑니다.";
    onScheduleChanged();
  }

  function move(offset) {
    const row = route.find(stop => stop.id === selected)?.row;
    if (!row?.dataset.edit) return;
    const { rows, index } = editPosition(row);
    const neighbor = rows[index + offset];
    if (!neighbor) return;
    update({
      [row.dataset.edit]: neighbor.querySelector("time").textContent,
      [neighbor.dataset.edit]: row.querySelector("time").textContent,
    }, "방문 순서를 바꿨어요.");
  }

  fit.disabled = true;
  fit.addEventListener("click", () => map?.fit(route));
  panel.querySelector("[data-route-timeline]").addEventListener("click", () => {
    day.scrollIntoView({ block: "start" });
    day.querySelector("h2").setAttribute("tabindex", "-1");
    day.querySelector("h2").focus({ preventScroll: true });
  });
  list.addEventListener("click", event => {
    const button = event.target.closest("[data-stop]");
    if (button) selectStop(button.dataset.stop, true);
  });
  editor.addEventListener("submit", event => {
    event.preventDefault();
    const row = route.find(stop => stop.id === selected)?.row;
    if (!row?.dataset.edit || !timeInput.reportValidity()) return;
    const time = timeInput.value;
    const occupied = Array.from(day.querySelectorAll("[data-next]")).some(step =>
      step !== row && step.querySelector("time").dateTime === `${day.dataset.date}T${time}:00+07:00`,
    );
    if (occupied) {
      status.textContent = "같은 시각에 일정이 있어요. 다른 시간을 골라 주세요.";
      timeInput.focus();
      return;
    }
    update({ [row.dataset.edit]: time }, "방문 시각을 저장했어요.");
  });
  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  reset.addEventListener("click", () => {
    update(Object.fromEntries(Array.from(day.querySelectorAll("[data-edit]"), row => [row.dataset.edit, null])),
      "이 날짜의 기본 일정으로 되돌렸어요.");
  });

  return { show, panel };
}

function loadOpenLayers() {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/ol@10.11.0/dist/ol.js";
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
}

function createMap(container, onSelect, onTileError) {
  const ol = window.ol;
  const routeSource = new ol.source.Vector();
  const tiles = new ol.source.OSM();
  tiles.on("tileloaderror", onTileError);

  const view = new ol.View({ center: ol.proj.fromLonLat([106.7006, 10.7750]), zoom: 14, maxZoom: 19 });
  const map = new ol.Map({
    target: container,
    layers: [
      new ol.layer.Tile({ source: tiles }),
      new ol.layer.Vector({ source: routeSource, style: styleFeature }),
    ],
    controls: new ol.Collection([new ol.control.Zoom(), new ol.control.Attribution({ collapsible: false })]),
    view,
  });
  for (const interaction of map.getInteractions().getArray()) {
    if (interaction instanceof ol.interaction.MouseWheelZoom) interaction.setActive(false);
  }
  const styleCache = new Map();
  const lineStyle = [
    new ol.style.Style({ stroke: new ol.style.Stroke({ color: "#fffdf4", width: 7 }) }),
    new ol.style.Style({ stroke: new ol.style.Stroke({ color: "#a14b31", width: 4, lineDash: [9, 6] }) }),
  ];

  function styleFeature(feature) {
    const order = feature.get("order");
    if (!order) return lineStyle;
    const active = feature.get("active");
    const color = placeColors[feature.get("category")];
    const cacheKey = `${order}:${color}:${active}`;
    if (!styleCache.has(cacheKey)) {
      styleCache.set(cacheKey, new ol.style.Style({
        zIndex: active ? 100 : 30 - order,
        image: new ol.style.Circle({
          radius: active ? 16 : 13,
          fill: new ol.style.Fill({ color }),
          stroke: new ol.style.Stroke({ color: "#fffdf4", width: active ? 4 : 2 }),
        }),
        text: new ol.style.Text({
          text: String(order),
          font: "700 13px system-ui, sans-serif",
          fill: new ol.style.Fill({ color: "white" }),
        }),
      }));
    }
    return styleCache.get(cacheKey);
  }

  function hit(pixel) {
    return map.forEachFeatureAtPixel(pixel, feature => feature.get("stop"), { hitTolerance: 4 });
  }

  map.on("click", event => {
    const id = hit(event.pixel);
    if (id) onSelect(id);
  });
  map.on("pointermove", event => {
    container.style.cursor = !event.dragging && hit(event.pixel) ? "pointer" : "";
  });

  return {
    draw(stops, selected) {
      routeSource.clear();
      if (!stops.length) return;
      const points = stops.map(stop => ol.proj.fromLonLat(stop.coordinates));
      routeSource.addFeatures([
        new ol.Feature(new ol.geom.LineString(points)),
        ...points.map((point, index) => new ol.Feature({
          geometry: new ol.geom.Point(point),
          stop: stops[index].id,
          order: index + 1,
          category: stops[index].category,
          active: stops[index].id === selected,
        })),
      ]);
    },
    fit(stops) {
      if (!stops.length || !container.clientWidth) return;
      map.updateSize();
      const extent = ol.extent.boundingExtent(stops.map(stop => ol.proj.fromLonLat(stop.coordinates)));
      view.fit(extent, { padding: [40, 40, 40, 40], maxZoom: 16 });
    },
    focus(stop) {
      if (!stop) return;
      const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 220;
      view.animate({ center: ol.proj.fromLonLat(stop.coordinates), zoom: Math.max(view.getZoom(), 15), duration });
    },
  };
}
