export type Mau = { [K in "id" | "ten" | "loai" | "moTa" | "khiNao" | "code"]: string } & {
  phamVi: "noi-bo" | "web"; exports: string[]; css: string[]; luat: string[]; tuKhoa?: string; js?: string; khung?: string; mobile?: boolean; rongThe?: number; moSan?: boolean;
  /** Do build.mjs thêm: HTML (một bản, hoặc mỗi thương hiệu một bản) và mã đã biên dịch. */
  html: string | Record<string, string>; js_react: string;
};

declare global { interface Window { MAU_DU_LIEU: Mau[] } }
