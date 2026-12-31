export type Ten = { en: string[]; vi: string; goi: string[]; loai: string; dung: string; mau: string[]; khoa: string[] }
export const TEN_GOI: Ten[]
export function timTen(cau: string): { e: Ten; muc: number; d: number }[]
export function tenViet(ten: string, loai: string[]): string | undefined
export function hieuCau(cau: string): { ten: Ten[]; chac: Ten[]; loaiTim: string[]; tuTim: string[]; dungTen: boolean; mau: string[] }
