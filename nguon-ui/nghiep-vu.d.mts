export type Muc = { id: string; ten: string; mau: string[]; cum: string[] }
export const NGHIEP_VU: Muc[]
export const DU_AN: Muc[]
export function nhanViec(cau: string): Muc[]
export function nhanDuAn(cau: string): Muc[]
export function locTheoViec<T extends { duAn: string[]; nghiepVu: string[] }>(ds: T[], viec: Muc[], duAn: Muc[]): T[]
