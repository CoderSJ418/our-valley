// 照片墙打包脚本：压缩图 -> AES-256-GCM 加密内容包（零依赖）
// 用法：node scripts/make-photos.mjs --password 812
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const DIR = "photos_small";
const OUT = "photos.enc";
const CAP = "photos.captions.json";
const argv = process.argv.slice(2);
function argVal(name, def) {
  const hit = argv.find(a => a.indexOf("--" + name + "=") === 0);
  return hit ? hit.split("=").slice(1).join("=") : def;
}
const password = argVal("password", "812");

if (!fs.existsSync(DIR)) { console.error("missing dir:", DIR); process.exit(1); }
const captions = fs.existsSync(CAP) ? JSON.parse(fs.readFileSync(CAP, "utf8")) : {};
const files = fs.readdirSync(DIR).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).sort();
if (!files.length) { console.error("no images in", DIR); process.exit(1); }
const mimes = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };
const photos = files.map((f, i) => {
  const name = path.basename(f, path.extname(f));
  const cap = captions[name] || { caption: "第 " + (i + 1) + " 张回忆", date: "" };
  return { name, caption: cap.caption || "", date: cap.date || "", mime: mimes[path.extname(f).toLowerCase()] || "image/jpeg", data: fs.readFileSync(path.join(DIR, f)).toString("base64") };
});
const plain = JSON.stringify({ photos });
const salt = crypto.randomBytes(16);
const iv = crypto.randomBytes(12);
const key = crypto.pbkdf2Sync(password, salt, 100000, 32, "sha256");
const check = crypto.createHash("sha256").update(password, "utf8").digest("base64");
const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
const pkg = {
  v: 1,
  kdf: { algo: "PBKDF2", hash: "SHA-256", iterations: 100000, salt: salt.toString("base64") },
  check,
  iv: iv.toString("base64"),
  tag: cipher.getAuthTag().toString("base64"),
  data: enc.toString("base64")
};
fs.writeFileSync(OUT, JSON.stringify(pkg));
console.log("photos.enc:", fs.statSync(OUT).size, "bytes;", photos.length, "photos; password:", password);