import * as R from "react"

/** Hiệu ứng chỉ chạy khi thấy được: tab đang mở và khối nằm trong màn hình. Khách tắt thì trình duyệt nhớ cho lần sau. */
export function useHieuUng(ten: string) {
  const khoa = "x365.tat." + ten
  const goc = R.useRef<HTMLDivElement>(null)
  const [tat, datTat] = R.useState(false)
  R.useEffect(() => {
    const e = goc.current!
    let thay = true
    const xet = () => e.toggleAttribute("data-dung", document.hidden || !thay)
    const nhin = new IntersectionObserver(([x]) => {
      thay = x.isIntersecting
      xet()
    })
    nhin.observe(e)
    document.addEventListener("visibilitychange", xet)
    try {
      datTat(localStorage.getItem(khoa) === "1")
    } catch {
      /* Trình duyệt chặn bộ nhớ: hiệu ứng vẫn chạy, vẫn tắt được. */
    }
    return () => {
      nhin.disconnect()
      document.removeEventListener("visibilitychange", xet)
    }
  }, [khoa])
  function doi() {
    datTat(!tat)
    try {
      localStorage.setItem(khoa, tat ? "0" : "1")
    } catch {
      /* Như trên. */
    }
  }
  return { goc, tat, doi }
}
