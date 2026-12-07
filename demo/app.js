(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Built-in Virtual Sample Data (12 Orders + 14 Deposit Rows)
     Works offline and under file:// without requiring a backend server.
     ------------------------------------------------------------------------ */
  const SAMPLE_ORDERS_CSV = [
    "주문번호,주문일시,주문자,상품명,주문금액,비고",
    "ORD-2026-001,2026-12-01 09:12,김민수,원두 1kg 정기배송,100000,스마트스토어",
    "ORD-2026-002,2026-12-01 10:40,이서연,드립백 선물세트,50000,스마트스토어",
    "ORD-2026-003,2026-12-02 11:05,박지훈,업소용 원두 2kg,200000,스마트스토어",
    "ORD-2026-004,2026-12-02 14:22,최유진,콜드브루 6병 패키지,80000,스마트스토어",
    "ORD-2026-005,2026-12-03 08:50,정우성,디카페인 원두 1.5kg,120000,스마트스토어",
    "ORD-2026-006,2026-12-03 13:15,한소희,핸드드립 입문 키트,60000,플랫폼 수수료 3.3% 차감",
    "ORD-2026-007,2026-12-04 09:30,강태오,카페 납품 원두 3kg,300000,2회 분할 입금 예정",
    "ORD-2026-008,2026-12-04 15:10,윤아름,사내 탕비실 월간 패키지,150000,2회 분할 입금 예정",
    "ORD-2026-009,2026-12-05 11:45,오세훈,프리미엄 원두 세트,90000,1품목 부분 환불 요청",
    "ORD-2026-010,2026-12-05 16:00,송혜교,시그니처 블렌드 700g,70000,초과 입금 확인 필요",
    "ORD-2026-011,2026-12-06 10:05,임시완,텀블러+원두 기획팩,110000,입금 차액 발생",
    "ORD-2026-012,2026-12-06 17:40,배수지,연말 답례품 20세트,140000,미입금 상태",
  ].join("\n");

  const SAMPLE_DEPOSITS_CSV = [
    "주문번호,입금일시,입금자,입금액,구분,메모",
    "ORD-2026-001,2026-12-02 10:00,김민수,96700,정산입금,수수료 3.3% 차감",
    "ORD-2026-002,2026-12-02 10:02,이서연,48350,정산입금,수수료 3.3% 차감",
    "ORD-2026-003,2026-12-03 10:01,박지훈,193400,정산입금,수수료 3.3% 차감",
    "ORD-2026-004,2026-12-03 10:05,최유진,77360,정산입금,수수료 3.3% 차감",
    "ORD-2026-005,2026-12-04 10:00,정우성,116040,정산입금,수수료 3.3% 차감",
    "ORD-2026-006,2026-12-04 10:03,한소희,58020,수수료차감,플랫폼 수수료 3.3% 반영",
    "ORD-2026-007,2026-12-04 14:10,강태오,150000,분할입금,1차 선입금",
    "ORD-2026-007,2026-12-05 11:20,강태오,140100,분할입금,2차 잔금 정산",
    "ORD-2026-008,2026-12-04 16:40,윤아름,100000,분할입금,1차 입금",
    "ORD-2026-008,2026-12-05 09:50,윤아름,45050,분할입금,2차 잔금 정산",
    "ORD-2026-009,2026-12-05 13:00,오세훈,87030,정산입금,최초 정산 입금",
    "ORD-2026-009,2026-12-06 09:15,오세훈,-20000,부분환불,1품목 부분 환불 차감",
    "ORD-2026-010,2026-12-06 11:30,송혜교,75000,정산입금,고객 초과 입금",
    "ORD-2026-011,2026-12-06 15:20,임시완,99000,정산입금,금액 불일치 확인 필요",
  ].join("\n");

  /* ------------------------------------------------------------------------
     Application State
     ------------------------------------------------------------------------ */
  const state = {
    orders: [],
    deposits: [],
    results: [],
    filter: "all", // 'all' | 'check'
    search: "",
  };

  /* DOM Elements */
  const el = {
    btnLoadSample: document.getElementById("btn-load-sample"),
    fileOrders: document.getElementById("file-orders"),
    fileDeposits: document.getElementById("file-deposits"),
    ordersStatus: document.getElementById("orders-status"),
    depositsStatus: document.getElementById("deposits-status"),
    feeRate: document.getElementById("input-fee-rate"),
    fixedFee: document.getElementById("input-fixed-fee"),
    tolerance: document.getElementById("input-tolerance"),
    btnRun: document.getElementById("btn-run-reconcile"),
    btnReset: document.getElementById("btn-reset"),
    runFeedback: document.getElementById("run-feedback"),
    kpiOrderTotal: document.getElementById("kpi-order-total"),
    kpiOrderCount: document.getElementById("kpi-order-count"),
    kpiDepositTotal: document.getElementById("kpi-deposit-total"),
    kpiExpectedNet: document.getElementById("kpi-expected-net"),
    kpiCheckCount: document.getElementById("kpi-check-count"),
    kpiNormalCount: document.getElementById("kpi-normal-count"),
    kpiDiffTotal: document.getElementById("kpi-diff-total"),
    kpiFeeSummary: document.getElementById("kpi-fee-summary"),
    countAll: document.getElementById("count-all"),
    countCheck: document.getElementById("count-check"),
    searchInput: document.getElementById("search-input"),
    btnExportCheck: document.getElementById("btn-export-check"),
    btnExportAll: document.getElementById("btn-export-all"),
    tbody: document.getElementById("results-tbody"),
  };

  /* ------------------------------------------------------------------------
     1. Encoding-Safe File Reader (UTF-8 -> EUC-KR Fallback) & CSV/TSV Parser
     ------------------------------------------------------------------------ */
  async function readFileWithEncoding(file) {
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    let encoding = "UTF-8";
    let text = "";

    try {
      text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch (_) {
      encoding = "EUC-KR";
      text = new TextDecoder("euc-kr").decode(bytes);
    }

    // Strip UTF-8 BOM if present
    if (text.charCodeAt(0) === 0xfeff) {
      text = text.slice(1);
    }
    return { text, encoding };
  }

  function detectDelimiter(headerLine) {
    const tabCount = (headerLine.match(/\t/g) || []).length;
    const commaCount = (headerLine.match(/,/g) || []).length;
    return tabCount > commaCount ? "\t" : ",";
  }

  function parseDelimitedText(rawText) {
    const text = (rawText || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
    if (!text) return [];

    const firstNewline = text.indexOf("\n");
    const headerLine = firstNewline === -1 ? text : text.slice(0, firstNewline);
    const delimiter = detectDelimiter(headerLine);

    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i += 1) {
      const ch = text[i];
      const next = text[i + 1];

      if (inQuotes) {
        if (ch === '"' && next === '"') {
          field += '"';
          i += 1;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === delimiter) {
        row.push(field.trim());
        field = "";
      } else if (ch === "\n") {
        row.push(field.trim());
        if (row.some((cell) => cell !== "")) {
          rows.push(row);
        }
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }

    row.push(field.trim());
    if (row.some((cell) => cell !== "")) {
      rows.push(row);
    }

    if (rows.length < 2) return [];

    const headers = rows[0].map((h) => h.replace(/^\uFEFF/, "").trim());
    return rows.slice(1).map((cells) => {
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = cells[idx] !== undefined ? cells[idx] : "";
      });
      return obj;
    });
  }

  function pickField(record, candidates) {
    const keys = Object.keys(record);
    for (const cand of candidates) {
      const lowerCand = cand.toLowerCase();
      const found = keys.find((k) => k.toLowerCase().replace(/\s+/g, "") === lowerCand.replace(/\s+/g, ""));
      if (found && record[found] !== "") {
        return record[found];
      }
    }
    return "";
  }

  function parseWon(val) {
    if (typeof val === "number" && Number.isFinite(val)) return Math.round(val);
    const cleaned = String(val || "").replace(/[^\d.-]/g, "");
    const num = Number(cleaned);
    return Number.isFinite(num) ? Math.round(num) : 0;
  }

  function normalizeOrders(rawRows) {
    return rawRows
      .map((r) => ({
        orderId: pickField(r, ["주문번호", "order_id", "orderid", "번호"]).trim(),
        date: pickField(r, ["주문일시", "주문일", "date", "order_date"]),
        customer: pickField(r, ["주문자", "고객명", "구매자", "customer", "buyer"]) || "-",
        product: pickField(r, ["상품명", "품목", "product", "item"]) || "-",
        amount: parseWon(pickField(r, ["주문금액", "결제금액", "상품금액", "amount", "order_amount"])),
        memo: pickField(r, ["비고", "메모", "memo", "note"]),
      }))
      .filter((o) => o.orderId !== "");
  }

  function normalizeDeposits(rawRows) {
    return rawRows
      .map((r) => ({
        orderId: pickField(r, ["주문번호", "order_id", "orderid", "참조번호", "번호"]).trim(),
        date: pickField(r, ["입금일시", "입금일", "정산일", "date", "deposit_date"]),
        sender: pickField(r, ["입금자", "주문자", "송금인", "sender", "customer"]) || "-",
        amount: parseWon(pickField(r, ["입금액", "정산액", "실입금액", "금액", "deposit", "amount"])),
        kind: pickField(r, ["구분", "유형", "상태", "type", "status"]),
        memo: pickField(r, ["메모", "비고", "적요", "memo", "note"]),
      }))
      .filter((d) => d.orderId !== "");
  }

  /* ------------------------------------------------------------------------
     2. Reconciliation Rule Engine
     ------------------------------------------------------------------------ */
  function runReconciliation() {
    if (!state.orders.length && !state.deposits.length) {
      setFeedback("먼저 가상 샘플을 불러오거나 CSV 파일을 선택해 주세요.", false);
      return;
    }

    const feeRate = Math.max(0, Number(el.feeRate.value) || 0);
    const fixedFee = Math.max(0, Math.round(Number(el.fixedFee.value) || 0));
    const tolerance = Math.max(0, Math.round(Number(el.tolerance.value) || 0));

    // Group deposits by orderId first (handles split deposits & partial refunds)
    const depositMap = new Map();
    state.deposits.forEach((dep) => {
      if (!depositMap.has(dep.orderId)) {
        depositMap.set(dep.orderId, []);
      }
      depositMap.get(dep.orderId).push(dep);
    });

    const results = [];
    const matchedOrderIds = new Set();

    state.orders.forEach((order) => {
      matchedOrderIds.add(order.orderId);
      const deps = depositMap.get(order.orderId) || [];
      const depositCount = deps.length;
      const depositSum = deps.reduce((acc, d) => acc + d.amount, 0);

      const expectedFee = Math.round(order.amount * (feeRate / 100)) + fixedFee;
      const expectedNet = order.amount - expectedFee;
      const diff = depositSum - expectedNet;

      const hasRefund = deps.some(
        (d) => d.amount < 0 || /환불/.test(d.kind) || /환불/.test(d.memo)
      );

      let status = "정상";
      let reason = "";

      if (depositCount === 0 || (depositSum === 0 && !hasRefund)) {
        status = "미입금";
        reason = "입금 내역 없음";
      } else if (hasRefund) {
        status = "부분환불/초과입금";
        reason = `환불 차감 반영 (${depositCount}건 합산)`;
      } else if (diff > tolerance) {
        status = "부분환불/초과입금";
        reason = `예상 정산액 대비 +${formatWon(diff)} 초과 입금`;
      } else if (Math.abs(diff) <= tolerance) {
        if (depositCount >= 2) {
          status = "분할입금 정상";
          reason = `${depositCount}회 분할 입금 합산 일치`;
        } else {
          status = "정상";
          reason = expectedFee > 0 ? "수수료 반영 후 정산 일치" : "전액 입금 일치";
        }
      } else {
        status = "차액 확인 필요";
        reason = `예상 정산액 대비 ${formatWon(diff)} 부족`;
      }

      const depositMemos = deps
        .map((d) => d.memo)
        .filter(Boolean)
        .join(" / ");

      results.push({
        orderId: order.orderId,
        customer: order.customer,
        product: order.product,
        orderAmount: order.amount,
        expectedFee,
        expectedNet,
        depositSum,
        diff,
        depositCount,
        status,
        needsCheck: status !== "정상" && status !== "분할입금 정상",
        memo: depositMemos ? `${reason} (${depositMemos})` : reason,
      });
    });

    // Catch orphan deposits that have no matching order
    depositMap.forEach((deps, orderId) => {
      if (matchedOrderIds.has(orderId)) return;
      const depositSum = deps.reduce((acc, d) => acc + d.amount, 0);
      results.push({
        orderId,
        customer: deps[0].sender || "-",
        product: "(주문표 미등록)",
        orderAmount: 0,
        expectedFee: 0,
        expectedNet: 0,
        depositSum,
        diff: depositSum,
        depositCount: deps.length,
        status: "차액 확인 필요",
        needsCheck: true,
        memo: "주문표에 존재하지 않는 미매칭 입금 건",
      });
    });

    state.results = results;
    renderAll(feeRate, fixedFee);

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    setFeedback(`대조 완료 (${results.length}건 · ${hh}:${mm}:${ss})`, true);
  }

  /* ------------------------------------------------------------------------
     3. Rendering KPIs, Filter Counts, and Table
     ------------------------------------------------------------------------ */
  function formatWon(num) {
    const sign = num < 0 ? "-" : "";
    return `${sign}${Math.abs(Math.round(num)).toLocaleString("ko-KR")}원`;
  }

  function formatDiffWon(num) {
    if (num === 0) return "0원";
    const sign = num > 0 ? "+" : "-";
    return `${sign}${Math.abs(Math.round(num)).toLocaleString("ko-KR")}원`;
  }

  function badgeClassFor(status) {
    if (status === "정상") return "badge-ok";
    if (status === "분할입금 정상") return "badge-split";
    if (status === "부분환불/초과입금") return "badge-warn";
    return "badge-err";
  }

  function renderAll(feeRate, fixedFee) {
    const all = state.results;
    const checked = all.filter((r) => r.needsCheck);
    const normalCount = all.length - checked.length;

    const totalOrder = all.reduce((s, r) => s + r.orderAmount, 0);
    const totalExpectedNet = all.reduce((s, r) => s + r.expectedNet, 0);
    const totalDeposit = all.reduce((s, r) => s + r.depositSum, 0);
    const totalDiff = all.reduce((s, r) => s + r.diff, 0);

    el.kpiOrderTotal.textContent = formatWon(totalOrder);
    el.kpiOrderCount.textContent = `주문 ${state.orders.length}건 · 입금행 ${state.deposits.length}건`;

    el.kpiDepositTotal.textContent = formatWon(totalDeposit);
    el.kpiExpectedNet.textContent = `예상 정산액 ${formatWon(totalExpectedNet)}`;

    el.kpiCheckCount.textContent = `${checked.length}건`;
    el.kpiCheckCount.classList.toggle("is-alert", checked.length > 0);
    el.kpiCheckCount.classList.toggle("is-ok", checked.length === 0 && all.length > 0);
    el.kpiNormalCount.textContent = `정상 ${normalCount}건`;

    el.kpiDiffTotal.textContent = formatDiffWon(totalDiff);
    el.kpiDiffTotal.classList.toggle("is-alert", totalDiff !== 0);
    el.kpiDiffTotal.classList.toggle("is-ok", totalDiff === 0 && all.length > 0);
    el.kpiFeeSummary.textContent = `수수료 ${feeRate}% + ${formatWon(fixedFee)} 기준`;

    el.countAll.textContent = String(all.length);
    el.countCheck.textContent = String(checked.length);

    el.btnExportAll.disabled = all.length === 0;
    el.btnExportCheck.disabled = checked.length === 0;

    renderTable();
  }

  function renderTable() {
    const query = state.search.trim().toLowerCase();
    const visible = state.results.filter((row) => {
      if (state.filter === "check" && !row.needsCheck) return false;
      if (!query) return true;
      const hay = `${row.orderId} ${row.customer} ${row.product} ${row.status} ${row.memo}`.toLowerCase();
      return hay.includes(query);
    });

    if (!visible.length) {
      const tr = document.createElement("tr");
      tr.className = "empty-row";
      const td = document.createElement("td");
      td.colSpan = 10;
      td.textContent = state.results.length
        ? "선택한 필터 또는 검색 조건에 해당하는 내역이 없습니다."
        : "상단의 [가상 샘플 불러오기]를 누르거나 주문표·입금표 CSV 파일을 업로드한 뒤 [대조 실행]을 눌러주세요.";
      tr.appendChild(td);
      el.tbody.replaceChildren(tr);
      return;
    }

    const frag = document.createDocumentFragment();
    visible.forEach((row) => {
      const tr = document.createElement("tr");
      if (row.needsCheck) tr.classList.add("is-flagged");

      const tdId = document.createElement("td");
      tdId.className = "order-id";
      tdId.textContent = row.orderId;

      const tdCustomer = document.createElement("td");
      const wrap = document.createElement("div");
      wrap.className = "customer-cell";
      const nameSpan = document.createElement("span");
      nameSpan.className = "customer-name";
      nameSpan.textContent = row.customer;
      const prodSpan = document.createElement("span");
      prodSpan.className = "product-name";
      prodSpan.textContent = row.product;
      wrap.append(nameSpan, prodSpan);
      tdCustomer.appendChild(wrap);

      const tdOrderAmt = makeNumCell(formatWon(row.orderAmount));
      const tdFee = makeNumCell(formatWon(row.expectedFee));
      const tdExpected = makeNumCell(formatWon(row.expectedNet));
      const tdDeposit = makeNumCell(formatWon(row.depositSum));

      const tdDiff = makeNumCell(formatDiffWon(row.diff));
      tdDiff.classList.add(row.diff < 0 ? "diff-neg" : row.diff > 0 ? "diff-pos" : "diff-zero");

      const tdCount = document.createElement("td");
      tdCount.className = "mono";
      tdCount.textContent = `${row.depositCount}회`;

      const tdStatus = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `badge ${badgeClassFor(row.status)}`;
      badge.textContent = row.status;
      tdStatus.appendChild(badge);

      const tdMemo = document.createElement("td");
      tdMemo.className = "memo-text";
      tdMemo.textContent = row.memo;

      tr.append(tdId, tdCustomer, tdOrderAmt, tdFee, tdExpected, tdDeposit, tdDiff, tdCount, tdStatus, tdMemo);
      frag.appendChild(tr);
    });

    el.tbody.replaceChildren(frag);
  }

  function makeNumCell(text) {
    const td = document.createElement("td");
    td.className = "num";
    td.textContent = text;
    return td;
  }

  function setFeedback(message, isOk) {
    el.runFeedback.textContent = message;
    el.runFeedback.classList.toggle("is-ok", Boolean(isOk));
  }

  /* ------------------------------------------------------------------------
     4. UTF-8 BOM CSV Download (Excel Korean-Safe)
     ------------------------------------------------------------------------ */
  function escapeCsvCell(value) {
    const str = String(value === undefined || value === null ? "" : value);
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  function downloadResultsCsv(rows, filenamePrefix) {
    if (!rows.length) return;
    const headers = [
      "주문번호",
      "주문자",
      "상품명",
      "주문금액",
      "예상수수료",
      "예상정산액",
      "실입금액",
      "차액",
      "입금횟수",
      "판정상태",
      "사유및메모",
    ];
    const lines = [headers.map(escapeCsvCell).join(",")];
    rows.forEach((r) => {
      lines.push(
        [
          r.orderId,
          r.customer,
          r.product,
          r.orderAmount,
          r.expectedFee,
          r.expectedNet,
          r.depositSum,
          r.diff,
          r.depositCount,
          r.status,
          r.memo,
        ]
          .map(escapeCsvCell)
          .join(",")
      );
    });

    const csvContent = "\uFEFF" + lines.join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filenamePrefix}_${today}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ------------------------------------------------------------------------
     5. Event Listeners
     ------------------------------------------------------------------------ */
  el.btnLoadSample.addEventListener("click", () => {
    state.orders = normalizeOrders(parseDelimitedText(SAMPLE_ORDERS_CSV));
    state.deposits = normalizeDeposits(parseDelimitedText(SAMPLE_DEPOSITS_CSV));

    el.ordersStatus.textContent = `가상 샘플 · ${state.orders.length}건 (UTF-8)`;
    el.ordersStatus.classList.add("is-loaded");
    el.depositsStatus.textContent = `가상 샘플 · ${state.deposits.length}건 (UTF-8)`;
    el.depositsStatus.classList.add("is-loaded");

    el.feeRate.value = "3.3";
    el.fixedFee.value = "0";
    el.tolerance.value = "10";

    runReconciliation();
  });

  el.fileOrders.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const { text, encoding } = await readFileWithEncoding(file);
    state.orders = normalizeOrders(parseDelimitedText(text));
    el.ordersStatus.textContent = `${file.name} · ${state.orders.length}건 (${encoding})`;
    el.ordersStatus.classList.add("is-loaded");
    if (state.deposits.length) runReconciliation();
  });

  el.fileDeposits.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const { text, encoding } = await readFileWithEncoding(file);
    state.deposits = normalizeDeposits(parseDelimitedText(text));
    el.depositsStatus.textContent = `${file.name} · ${state.deposits.length}건 (${encoding})`;
    el.depositsStatus.classList.add("is-loaded");
    if (state.orders.length) runReconciliation();
  });

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.getAttribute("data-preset");
      if (preset === "platform") {
        el.feeRate.value = "3.3";
        el.fixedFee.value = "0";
      } else if (preset === "bank") {
        el.feeRate.value = "0";
        el.fixedFee.value = "0";
      } else if (preset === "fixed") {
        el.feeRate.value = "0";
        el.fixedFee.value = "1000";
      }
      if (state.orders.length || state.deposits.length) {
        runReconciliation();
      }
    });
  });

  el.btnRun.addEventListener("click", runReconciliation);

  el.btnReset.addEventListener("click", () => {
    state.orders = [];
    state.deposits = [];
    state.results = [];
    state.filter = "all";
    state.search = "";

    el.fileOrders.value = "";
    el.fileDeposits.value = "";
    el.searchInput.value = "";
    el.ordersStatus.textContent = "파일 미선택";
    el.ordersStatus.classList.remove("is-loaded");
    el.depositsStatus.textContent = "파일 미선택";
    el.depositsStatus.classList.remove("is-loaded");
    el.feeRate.value = "3.3";
    el.fixedFee.value = "0";
    el.tolerance.value = "10";

    document.querySelectorAll("[data-filter]").forEach((tab) => {
      const isAll = tab.getAttribute("data-filter") === "all";
      tab.classList.toggle("is-active", isAll);
      tab.setAttribute("aria-selected", isAll ? "true" : "false");
    });

    renderAll(3.3, 0);
    setFeedback("초기화됨", false);
  });

  document.querySelectorAll("[data-filter]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.getAttribute("data-filter") || "all";
      state.filter = mode;
      document.querySelectorAll("[data-filter]").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderTable();
    });
  });

  el.searchInput.addEventListener("input", () => {
    state.search = el.searchInput.value || "";
    renderTable();
  });

  el.btnExportCheck.addEventListener("click", () => {
    const flagged = state.results.filter((r) => r.needsCheck);
    downloadResultsCsv(flagged, "doflow_check_needed");
  });

  el.btnExportAll.addEventListener("click", () => {
    downloadResultsCsv(state.results, "doflow_reconciled_all");
  });
})();
