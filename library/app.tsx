import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Button, foldVi, KitEmpty, KitTabs, PageHeader, Toaster, toast, ToggleGroup } from "@365/ui";
import { ArrowLeft, Bot, Braces, Check, Code, Monitor, Search, SearchX, Smartphone } from "lucide-react";
import { lenhAI, LOAI, LUAT_CHUNG, maHtml, maReact, MAU_SAC, PHAM_VI } from "./catalog.mjs";
import type { Mau } from "./kieu";

type MauSac = (typeof MAU_SAC)[number];
type PhamVi = Mau["phamVi"];
type ChonMau = Record<PhamVi, string>;

const DU_LIEU = window.MAU_DU_LIEU;
const tenLoai = LOAI as Record<string, string>;
const mauCua = (id: string) => MAU_SAC.find((x) => x.id === id)!;

const LOAI_MA = {
  react: { nhan: "Mã React", viec: "Chép mã React", icon: Code, lay: (m: Mau, c: MauSac): string => maReact(m, c) },
  html: { nhan: "Mã HTML/Blade", viec: "Chép mã HTML/Blade", icon: Braces, lay: (m: Mau, c: MauSac): string => maHtml({ ...m, html: typeof m.html === "string" ? m.html : m.html[c.id] }, c) },
  ai: { nhan: "Lệnh cho AI", viec: "Chép lệnh cho AI", icon: Bot, lay: (m: Mau, c: MauSac): string => lenhAI(m, c) },
};
type LoaiMa = keyof typeof LOAI_MA;
const CAC_MA = Object.keys(LOAI_MA) as LoaiMa[];

const CHU_TIM = new Map(DU_LIEU.map((m) => [m.id, foldVi([m.ten, m.moTa, m.khiNao, m.tuKhoa, tenLoai[m.loai], PHAM_VI[m.phamVi], ...m.exports].join(" "))]));

async function chep(loai: LoaiMa, m: Mau, c: MauSac) {
  try {
    await navigator.clipboard.writeText(LOAI_MA[loai].lay(m, c));
    toast.success(LOAI_MA[loai].viec.replace("Chép", "Đã chép"), m.ten);
  } catch {
    toast.error("Trình duyệt không cho chép", "Mở mẫu ra, bôi đen đoạn mã rồi bấm Ctrl+C.");
  }
}

/** Khung xem thử: iframe rộng đúng `rong` px (điểm gãy như máy thật), thu nhỏ cho vừa chỗ. */
function KhungXem({ m, mau, rong, cao, nen = rong, tinh }: { m: Mau; mau: string; rong: number; cao: number; nen?: number; tinh?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => e.contentRect.width && setW(e.contentRect.width));
    ro.observe(ref.current!);
    return () => ro.disconnect();
  }, []);
  const tyLe = Math.min(1, w / nen);
  return (
    <div ref={ref} className="tv-khung" inert={tinh} aria-hidden={tinh} style={{ height: cao * tyLe }}>
      {w ? <iframe key={`${m.id}/${mau}`} src={`xem.html#${m.id}/${mau}${tinh ? "/the" : ""}`} title={`Xem thử ${m.ten}`} loading={tinh ? "lazy" : "eager"} tabIndex={tinh ? -1 : undefined}
        style={{ width: rong, height: cao, transform: `scale(${tyLe})`, left: Math.max(0, (w - rong * tyLe) / 2) }} /> : null}
    </div>
  );
}

function ChonMauSac({ phamVi, value, onChange }: { phamVi: PhamVi; value: string; onChange: (id: string) => void }) {
  return (
    <label className="kit-field">{phamVi === "noi-bo" ? "Màu hệ thống" : "Màu thương hiệu"}
      <span className="tv-mau"><i style={{ background: mauCua(value).vars["--color-primary"] }} />
        <select className="kit-input" value={value} onChange={(e) => onChange(e.target.value)}>
          {MAU_SAC.filter((x) => x.phamVi === phamVi).map((x) => <option key={x.id} value={x.id}>{x.ten}</option>)}
        </select>
      </span>
    </label>
  );
}

function The({ m, mau }: { m: Mau; mau: MauSac }) {
  return (
    <li className="tv-the">
      <div className="tv-the__xem">{m.mobile ? <KhungXem m={m} mau={mau.id} rong={390} cao={352} nen={520} tinh /> : <KhungXem m={m} mau={mau.id} rong={m.rongThe ?? 520} cao={(m.rongThe ?? 520) * 0.677} tinh />}</div>
      <div className="tv-the__chu">
        <h2><a id={`the-${m.id}`} href={`#/mau/${m.id}`}>{m.ten}</a></h2>
        <p className="tv-phu">{PHAM_VI[m.phamVi]}, {tenLoai[m.loai].toLowerCase()}</p>
        <p>{m.moTa}</p>
      </div>
      <div className="tv-the__nut" role="group" aria-label={`Chép mẫu ${m.ten}`}>
        {CAC_MA.map((k) => <Button key={k} size="sm" icon={LOAI_MA[k].icon} aria-label={`${LOAI_MA[k].viec}, mẫu ${m.ten}`} onClick={() => chep(k, m, mau)}>{{ react: "React", html: "HTML", ai: "Lệnh AI" }[k]}</Button>)}
      </div>
    </li>
  );
}

function ChiTiet({ m, mau, doiMau }: { m: Mau; mau: MauSac; doiMau: (id: string) => void }) {
  const [may, setMay] = useState(m.mobile || window.innerWidth < 768 ? "390" : "1366");
  const [ma, setMa] = useState<LoaiMa>("react");
  const dau = useRef<HTMLDivElement>(null);
  useEffect(() => { window.scrollTo(0, 0); dau.current?.focus(); }, []);
  return (
    <div className="tv-chitiet" ref={dau} tabIndex={-1}>
      <a className="kit-page-back" href="#/"><ArrowLeft aria-hidden width={16} height={16} />Tất cả mẫu</a>
      <PageHeader title={m.ten} description={m.moTa} />
      <div className="tv-thanh">
        <div className="kit-field"><span>Cỡ màn hình</span>
          <ToggleGroup label="Cỡ màn hình" value={may} onChange={setMay} options={[{ value: "1366", label: <><Monitor aria-hidden />Máy tính 1366</> }, { value: "390", label: <><Smartphone aria-hidden />Điện thoại 390</> }]} />
        </div>
        <ChonMauSac phamVi={m.phamVi} value={mau.id} onChange={doiMau} />
        <p className="tv-phu tv-nguon">{mau.hotline ? `Hotline ${mau.hotline}. ` : ""}Nguồn màu: {mau.nguon}</p>
      </div>
      <div className="tv-san"><KhungXem m={m} mau={mau.id} rong={Number(may)} cao={may === "390" ? 700 : 600} /></div>
      <div className="tv-cot">
        <section aria-labelledby="ma-chep">
          <h2 id="ma-chep">Chép để dùng</h2>
          <div className="tv-nutchep">{CAC_MA.map((k) => <Button key={k} variant={k === "react" ? "primary" : "secondary"} icon={LOAI_MA[k].icon} onClick={() => { setMa(k); void chep(k, m, mau); }}>{LOAI_MA[k].viec}</Button>)}</div>
          <KitTabs label="Xem trước nội dung sẽ chép" items={CAC_MA.map((k) => ({ key: k, label: LOAI_MA[k].nhan, current: k === ma, onSelect: () => setMa(k), panelId: "doan-ma" }))} />
          <pre id="doan-ma" role="tabpanel" aria-label={LOAI_MA[ma].nhan} tabIndex={0}><code>{LOAI_MA[ma].lay(m, mau)}</code></pre>
          {ma === "html" ? <p className="tv-phu">Bộ 365-ui chưa có component x-ui.* cho Blade. Đoạn này là HTML và class thật, dán thẳng vào file .blade.php được.{m.js ? ` Bạn cần tự viết JavaScript để ${m.js}.` : ""}</p> : null}
        </section>
        <aside>
          <h2>Khi nào dùng</h2><p>{m.khiNao}</p>
          <h2>Luật phải theo</h2>
          <ul>{[...m.luat, ...LUAT_CHUNG].map((l) => <li key={l}><Check aria-hidden />{l}</li>)}</ul>
          {m.exports.length ? <><h2>Component</h2><p><code>{m.exports.join(", ")}</code></p></> : null}
        </aside>
      </div>
    </div>
  );
}

function DanhSach({ an, chon, doiMau }: { an: boolean; chon: ChonMau; doiMau: (pv: PhamVi, id: string) => void }) {
  const [q, setQ] = useState("");
  const [phamVi, setPhamVi] = useState<PhamVi | "">("");
  const [loai, setLoai] = useState("");
  const tu = foldVi(q).split(/\s+/).filter(Boolean);
  const theoTim = DU_LIEU.filter((m) => (!phamVi || m.phamVi === phamVi) && tu.every((t) => CHU_TIM.get(m.id)!.includes(t)));
  const hien = theoTim.filter((m) => !loai || m.loai === loai);
  const boLoc = () => { setQ(""); setPhamVi(""); setLoai(""); };
  return (
    <div hidden={an}>
      <header className="tv-dau">
        <div><h1>Thư viện giao diện 365</h1><p>{DU_LIEU.length} mẫu dùng chung cho hệ thống nội bộ và web bán hàng. Tìm, xem thử, rồi chép về dùng.</p></div>
        <label className="tv-tim"><span className="sr-only">Tìm mẫu</span><Search aria-hidden /><input className="kit-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm mẫu, ví dụ: bang gia, nút xoá" /></label>
      </header>
      <div className="tv-loc">
        <div className="tv-thanh">
          <div className="kit-field"><span>Dùng cho</span><ToggleGroup<PhamVi | ""> label="Dùng cho" value={phamVi} onChange={setPhamVi} options={[{ value: "", label: "Tất cả" }, { value: "noi-bo", label: PHAM_VI["noi-bo"] }, { value: "web", label: PHAM_VI.web }]} /></div>
          {phamVi !== "web" ? <ChonMauSac phamVi="noi-bo" value={chon["noi-bo"]} onChange={(id) => doiMau("noi-bo", id)} /> : null}
          {phamVi !== "noi-bo" ? <ChonMauSac phamVi="web" value={chon.web} onChange={(id) => doiMau("web", id)} /> : null}
        </div>
        <div className="ui-chips" role="group" aria-label="Lọc theo loại">
          {["", ...Object.keys(LOAI)].map((k) => {
            const n = k ? theoTim.filter((m) => m.loai === k).length : theoTim.length;
            return <button key={k} type="button" className="ui-chip" aria-pressed={loai === k} disabled={!n && loai !== k} onClick={() => setLoai(k)}>{k ? tenLoai[k] : "Mọi loại"}<span className="ui-chip__count">{n}</span></button>;
          })}
        </div>
      </div>
      <p className="tv-phu" role="status">{hien.length ? `Đang hiện ${hien.length} mẫu` : "Không có mẫu nào khớp"}</p>
      {hien.length ? <ul className="tv-luoi">{hien.map((m) => <The key={m.id} m={m} mau={mauCua(chon[m.phamVi])} />)}</ul>
        : <KitEmpty icon={SearchX} title="Không tìm thấy mẫu" action={<Button onClick={boLoc}>Xoá bộ lọc</Button>}>Thử từ khác, hoặc bỏ bớt bộ lọc.</KitEmpty>}
    </div>
  );
}

const docDiaChi = () => location.hash.match(/^#\/mau\/([\w-]+)$/)?.[1];

function App() {
  const [id, setId] = useState(docDiaChi);
  const [chon, setChon] = useState<ChonMau>({ "noi-bo": "kho", web: "auto365" });
  const cuon = useRef(0);
  const truoc = useRef<string>(undefined);
  useEffect(() => {
    const doi = () => { const moi = docDiaChi(); if (moi) cuon.current = window.scrollY; setId(moi); };
    window.addEventListener("hashchange", doi);
    return () => window.removeEventListener("hashchange", doi);
  }, []);
  // Quay lại danh sách: về đúng chỗ đang xem, chọn sẵn thẻ vừa mở.
  useEffect(() => {
    if (!id && truoc.current) { document.getElementById(`the-${truoc.current}`)?.focus({ preventScroll: true }); window.scrollTo(0, cuon.current); }
    truoc.current = id;
  }, [id]);
  const m = DU_LIEU.find((x) => x.id === id);
  const doiMau = (pv: PhamVi, mau: string) => setChon((c) => ({ ...c, [pv]: mau }));
  return (
    <main className="tv ui-touch-scope">
      <DanhSach an={!!id} chon={chon} doiMau={doiMau} />
      {m ? <ChiTiet key={m.id} m={m} mau={mauCua(chon[m.phamVi])} doiMau={(x) => doiMau(m.phamVi, x)} /> : null}
      {id && !m ? <KitEmpty icon={SearchX} title="Không có mẫu này" action={<a className="kit-btn" href="#/">Xem tất cả mẫu</a>}>Địa chỉ có thể đã đổi.</KitEmpty> : null}
      <Toaster />
    </main>
  );
}

createRoot(document.getElementById("app")!).render(<App />);
