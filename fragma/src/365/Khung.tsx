import { useLayoutEffect, useRef, useState } from "react"
import { chonMau, MAU_SAC, useMau, type DungCho, type Mau } from "./mau"

/** Khung xem thử mẫu @365/ui. Trong lưới: thu nhỏ cho vừa thẻ. Trong hộp xem: đúng cỡ máy đang chọn. */
export function Khung({ m, wide }: { m: Mau; wide?: boolean }) {
  const mau = useMau(m.phamVi)
  const o = useRef<HTMLDivElement>(null)
  const [co, dat] = useState({ width: 0, height: 0 })
  const [xong, bao] = useState(false)
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      if (width && height) dat({ width, height })
    })
    ro.observe(o.current!)
    return () => ro.disconnect()
  }, [])
  const nen = m.mobile ? 520 : (m.rongThe ?? 520)
  const tyLe = wide ? 1 : Math.min(1, co.width / nen)
  const rong = wide ? co.width : m.mobile ? 390 : co.width / tyLe
  // Trong thẻ, mẫu mở sẵn hộp thoại sẽ giữ phím Tab nên chỉ để xem.
  const chiXem = !wide && m.moSan
  return (
    <div
      ref={o}
      className="khung365"
      inert={chiXem}
      style={{ background: m.phamVi === "web" ? "#fff" : "#f3f8f8" }}
    >
      {!xong && (
        <span className="dangTai" role="status">
          Đang tải
        </span>
      )}
      {co.width > 0 && (
        <iframe
          key={mau.id}
          onLoad={() => bao(true)}
          src={"/xem365.html#" + m.id + "/" + mau.id + (wide ? "" : "/the")}
          title={"Xem thử " + m.ten}
          tabIndex={wide ? 0 : -1}
          style={{
            width: rong,
            height: co.height / tyLe,
            transform: tyLe < 1 ? "scale(" + tyLe + ")" : undefined,
            left: (co.width - rong * tyLe) / 2,
          }}
        />
      )}
    </div>
  )
}

export function ChonMau({ phamVi, vi }: { phamVi: DungCho; vi: boolean }) {
  const mau = useMau(phamVi)
  const nhan =
    phamVi === "web"
      ? vi
        ? "Màu thương hiệu"
        : "Brand color"
      : vi
        ? "Màu hệ thống"
        : "System color"
  return (
    <label className="chonMau365">
      <i style={{ background: mau.vars["--color-primary"] }} />
      <select
        aria-label={nhan}
        title={nhan}
        value={mau.id}
        onChange={(e) => chonMau(phamVi, e.target.value)}
      >
        {MAU_SAC.filter((c) => c.phamVi === phamVi).map((c) => (
          <option key={c.id} value={c.id}>
            {c.ten}
          </option>
        ))}
      </select>
    </label>
  )
}
