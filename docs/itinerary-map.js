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
  "fine-arts": ["파인아트 미술관", "관광", 106.699309, 10.769718, "Ho Chi Minh City Museum of Fine Arts 97A Pho Duc Chinh"],
  okkio: ["오끼오 미술관점", "카페", 106.699743, 10.769492, "OKKIO Caffe Fine Arts Museum 97A Pho Duc Chinh"],
  "city-hall": ["호치민 인민위원회 청사", "관광", 106.701020, 10.776412, "Ho Chi Minh City Hall 86 Le Thanh Ton"],
  "post-office": ["중앙우체국", "관광", 106.699899, 10.779951, "Saigon Central Post Office"],
  "book-street": ["응우옌반빈 책거리", "관광", 106.699695, 10.780574, "Nguyen Van Binh Book Street"],
  opera: ["사이공 오페라하우스", "관광", 106.703159, 10.776628, "Saigon Opera House"],
  "secret-garden": ["시크릿 가든 파스퇴르점", "식사", 106.699820, 10.777300, "Secret Garden 158 Pasteur"],
  workshop: ["더 워크숍 커피", "카페", 106.705550, 10.773438, "The Workshop Coffee 27 Ngo Duc Ke"],
  "hotel-spa": ["오 락 샤르네 호텔 스파", "마사지", 106.703677, 10.772093, "Au Lac Charner 87 Ho Tung Mau"],
  "nhu-lan": ["느란 반미 함응이점", "식사", 106.704167, 10.771111, "Banh Mi Nhu Lan 50 Ham Nghi"],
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
  "pho-sol": ["포 솔", "식사", 106.705065, 10.771714, "Pho SOL 27 Hai Trieu"],
  "octo": ["옥토 타파스", "식사", 106.703641, 10.772370, "Octo Tapas Restobar 75 Ho Tung Mau"],
  "katinat": ["카티낫 박당점", "카페", 106.706936, 10.775005, "Katinat Ben Bach Dang 10B Ton Duc Thang"],
  "momo": ["모모 스파", "마사지", 106.696490, 10.772340, "Momo Spa Massage Nails 227 Le Thanh Ton"],
  "pizza-le-thanh-ton": ["피자 포피스 레탄톤점", "식사", 106.705108, 10.781847, "Pizza 4P's 8/15 Le Thanh Ton"],
  "swan": ["스완 스파", "마사지", 106.694368, 10.786824, "Swan Spa Wellness 181A Dien Bien Phu"],
  "gem": ["GEM 카페", "카페", 106.702043, 10.790250, "GEM Cafe 8 Nguyen Binh Khiem"],
  "quan-nem": ["꽌 넴", "식사", 106.700860, 10.785831, "Quan Nem 15E Nguyen Thi Minh Khai"],
  "quan-bui": ["꽌부이 가든", "식사", 106.735699, 10.805192, "Quan Bui Garden 55A Ngo Quang Huy"],
  "chillala": ["칠랄라 하우스 오브 아트", "관광", 106.734285, 10.803936, "Chillala House of Art 75 Xuan Thuy"],
  "den-dau": ["02 Commons와 덴다우 카페", "카페", 106.738787, 10.802706, "Den Dau Cafe 2 Tran Ngoc Dien"],
  "spa-bar": ["스파 바 타오디엔점", "마사지", 106.737618, 10.805786, "Spa Bar 28 Thao Dien"],
  "zao": ["Zao Saigon", "식사", 106.730674, 10.807609, "Zao Saigon 81 Quoc Huong"],
};

const placeColors = {
  이동: "#42647d",
  숙소: "#354f47",
  식사: "#984931",
  마사지: "#745088",
  관광: "#215f4e",
  카페: "#80522d",
};

export function mountTripMap() {
  const panel = document.querySelector("#trip-route");
  const summary = panel.querySelector("summary");
  const list = panel.querySelector("[data-route-stops]");
  const mapStatus = panel.querySelector("[data-route-tiles]");
  const selection = panel.querySelector("[data-route-selection]");
  const fit = panel.querySelector("[data-route-fit]");
  const directions = panel.querySelector("[data-route-directions]");
  const booking = panel.querySelector("[data-route-booking]");
  const dayLabel = panel.querySelector("[data-route-date]");
  const dateFormat = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "UTC", month: "long", day: "numeric", weekday: "long",
  });
  let day;
  let route = [];
  let selected;
  let map;
  let mapRequest;

  panel.open = matchMedia("(min-width: 741px)").matches;
  fit.disabled = true;

  function show(screen) {
    if (screen === day) return;
    day = screen;
    selected = undefined;
    route = Array.from(day.querySelectorAll("[data-places]")).flatMap(row =>
      row.dataset.places.split(" ").map(id => {
        const [name, category, longitude, latitude, query] = places[id];
        return { id, row, name, category, coordinates: [longitude, latitude], query };
      }),
    );
    panel.hidden = route.length === 0;
    if (panel.hidden) return;

    dayLabel.textContent = dateFormat.format(new Date(day.dataset.date));
    list.replaceChildren(...route.map((stop, index) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      const badge = document.createElement("span");
      const title = document.createElement("span");
      const meta = document.createElement("small");
      button.type = "button";
      button.className = "trip-route-stop";
      button.dataset.stop = stop.id;
      button.setAttribute("aria-pressed", "false");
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
    selection.hidden = true;
    list.scrollTop = 0;
    renderMap();
  }

  function renderMap() {
    if (!panel.open || panel.hidden) return;

    if (map) {
      map.draw(route, selected?.id);
      requestAnimationFrame(() => {
        const stops = day.id === "day-1" ? route.filter(stop => stop.id !== "sgn") : route;
        map.fit(stops);
      });
      return;
    }
    if (mapRequest) return;

    mapRequest = loadOpenLayers().then(() => {
      map = createMap(panel.querySelector("#walk-map"), selectStop, () => {
        mapStatus.textContent = "배경 지도를 불러오지 못했어요. 장소 목록에서 상세 정보와 길찾기를 확인하세요.";
        mapStatus.hidden = false;
      });
      mapStatus.hidden = true;
      fit.disabled = false;
      renderMap();
    }).catch(() => {
      mapStatus.textContent = "지도를 열 수 없어요. 장소 목록에서 상세 정보와 길찾기를 확인하세요.";
    });
  }

  function selectStop(id, focusMap = false) {
    selected = route.find(stop => stop.id === id);
    for (const button of list.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.stop === id));
    }
    selection.hidden = false;
    directions.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(selected.query + " Ho Chi Minh City")}`;
    const bookingLink = selected.row.querySelector('a[href^="./spas.html#booking-"]');
    booking.hidden = !bookingLink;
    if (bookingLink) booking.href = bookingLink.href;
    map?.draw(route, id);
    if (focusMap) map?.focus(selected);
  }

  panel.addEventListener("toggle", renderMap);
  fit.addEventListener("click", () => map?.fit(route));
  panel.querySelector("[data-route-timeline]").addEventListener("click", () => {
    const heading = day.querySelector("h2");
    heading.tabIndex = -1;
    day.scrollIntoView({ block: "start" });
    heading.focus({ preventScroll: true });
  });
  panel.querySelector("[data-route-details]").addEventListener("click", () => {
    const step = selected.row.querySelector(".trip-step");
    const trigger = step.querySelector("summary");
    step.open = true;
    trigger.scrollIntoView({ block: "start" });
    trigger.focus({ preventScroll: true });
  });
  list.addEventListener("click", event => {
    const button = event.target.closest("[data-stop]");
    if (button) selectStop(button.dataset.stop, true);
  });

  return { show, panel, summary };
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
