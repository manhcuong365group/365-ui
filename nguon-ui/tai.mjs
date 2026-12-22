#!/usr/bin/env node
// Tải nông các kho UI giấy phép mở trong nguon.json về ~/nguon-ui (ngoài mọi repo). Chỉ tải file để đọc: không cài, không chạy mã của họ.
// Dùng: node nguon-ui/tai.mjs   (chạy lại được; kho đã đúng commit thì không tải lại)
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const chay = promisify(execFile);
const nguon = JSON.parse(readFileSync(new URL("./nguon.json", import.meta.url), "utf8"));
const goc = join(homedir(), "nguon-ui");
const TRAN_MB = 500;
const DAU_GIAY_PHEP = { MIT: /MIT License|Permission is hereby granted, free of charge/i, "Apache-2.0": /Apache License\s+Version 2\.0/i };

function dungLuong(dir) {
  let tong = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    tong += e.isDirectory() ? dungLuong(p) : statSync(p).size;
  }
  return tong;
}

async function tai(n) {
  const dir = join(goc, n.ten);
  const git = (...a) => chay("git", ["-C", dir, ...a], { env: { ...process.env, GIT_TERMINAL_PROMPT: "0", GIT_LFS_SKIP_SMUDGE: "1" }, maxBuffer: 1 << 26 });
  if (!existsSync(join(dir, ".git"))) {
    mkdirSync(dir, { recursive: true });
    await git("init", "-q");
    await git("remote", "add", "origin", `https://github.com/${n.repo}.git`);
    for (const [k, v] of [["core.longpaths", "true"], ["core.autocrlf", "false"], ["core.symlinks", "false"], ["remote.origin.promisor", "true"], ["remote.origin.partialclonefilter", "blob:none"]]) await git("config", k, v);
  }
  await git("sparse-checkout", "set", "--no-cone", `/${n.license}`, ...n.lay);
  const head = await git("rev-parse", "HEAD").then((r) => r.stdout.trim(), () => "");
  if (head !== n.commit) {
    await git("fetch", "-q", "--depth", "1", "--no-tags", "--filter=blob:none", "origin", n.commit);
    await git("checkout", "-q", "--detach", n.commit);
  }
  if (!DAU_GIAY_PHEP[n.giayPhep].test(readFileSync(join(dir, n.license), "utf8"))) throw new Error(`${n.license} không khớp ${n.giayPhep}`);
  return dungLuong(dir);
}

const hang = [...nguon];
let tong = 0, loi = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let n; (n = hang.shift()); ) {
    try {
      const b = await tai(n);
      tong += b;
      console.log(`✓ ${n.ten.padEnd(15)} ${(b / 1e6).toFixed(1).padStart(6)} MB  ${n.giayPhep}  ${n.commit.slice(0, 10)}`);
    } catch (e) {
      loi++;
      console.error(`✗ ${n.ten}: ${e.stderr || e.message}`);
    }
  }
}));
console.log(`Tổng ${(tong / 1e6).toFixed(1)} MB (trần ${TRAN_MB} MB) tại ${goc}`);
if (loi || tong > TRAN_MB * 1e6) process.exit(1);
