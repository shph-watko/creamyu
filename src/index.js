import { APP_HTML } from "./site.js";
import { connect } from "cloudflare:sockets";

const SESSION_COOKIE = "creamyu_session";
const SESSION_DAYS = 30;
const PASSWORD_ITERATIONS = 100000;
const MAX_SLIP_BYTES = 5 * 1024 * 1024;
const MAX_ANNOUNCEMENT_FILE_BYTES = 20 * 1024 * 1024;
const PAYMENT_BANK_CODES = new Set(["BBL","KTB","BAY","KBANK","KKP","CIMBT","TISCO","TTB","SCB","BAAC","UOB","GSB","GHB","IBANK","SME","EXIM","LH","THAICREDIT","BOCT","MEGA","ICBCT","SCBT","SMTB","IOB","BNP","BOFA","JPMC","CITI","RHB","DB","HSBC","MIZUHO","OCBC","SMBC"]);
const COOKIE_CONSENT_DEFAULTS = Object.freeze({
  enabled:true,
  title:"เราใช้คุกกี้ (Cookies)",
  description:"เพื่อประสบการณ์การใช้งานที่ดีขึ้น เช่น จดจำการเข้าสู่ระบบ วิเคราะห์การใช้งาน และปรับเนื้อหาให้เหมาะกับคุณ",
  info_text:"คุณสามารถตั้งค่าการใช้คุกกี้ได้ในภายหลัง",
  settings_title:"ตั้งค่าคุกกี้",
  settings_description:"เลือกประเภทคุกกี้ที่อนุญาตให้เว็บไซต์ใช้ได้ คุณสามารถเปลี่ยนการตั้งค่าได้ทุกเมื่อ",
  necessary_title:"คุกกี้ที่จำเป็น",
  necessary_description:"จำเป็นต่อการเข้าสู่ระบบ ความปลอดภัย และการทำงานพื้นฐานของเว็บไซต์ ไม่สามารถปิดได้",
  preferences_title:"คุกกี้เพื่อการตั้งค่า",
  preferences_description:"ช่วยจดจำภาษาและตัวเลือกที่คุณกำหนด เพื่อให้ใช้งานได้สะดวกขึ้น",
  analytics_title:"คุกกี้วิเคราะห์การใช้งาน",
  analytics_description:"ช่วยให้ร้านเข้าใจภาพรวมการใช้งานและปรับปรุงเว็บไซต์ โดยใช้ข้อมูลเชิงสถิติ",
  marketing_title:"คุกกี้การตลาด",
  marketing_description:"ใช้เพื่อวัดผลแคมเปญและแสดงเนื้อหาประชาสัมพันธ์ที่เกี่ยวข้อง",
  preferences_enabled:true,
  analytics_enabled:true,
  marketing_enabled:true,
  accept_label:"ยอมรับทั้งหมด",
  settings_label:"ตั้งค่าคุกกี้",
  save_label:"บันทึกการตั้งค่า",
  reject_label:"ปฏิเสธคุกกี้เสริม",
  show_close:true,
  show_reject:true,
  illustration_enabled:true,
  illustration_url:"",
  policy_url:"/privacy",
  panel_color:"#f7f4ff",
  accent_color:"#b995f2",
  title_color:"#35294f",
  text_color:"#635a73",
  primary_color:"#793bd8",
  overlay_color:"#211a36",
  overlay_opacity:62,
  panel_radius:32,
  dialog_width:1260
});
async function getCookieConsentSettings(env){
  const rows=await env.DB.prepare("SELECT key,value FROM site_settings WHERE key LIKE 'cookie_%'").all();
  const stored=Object.fromEntries((rows.results||[]).map(row=>[row.key,row.value]));
  const output={version:Math.max(1,Number(stored.cookie_version)||1)};
  for(const [key,fallback] of Object.entries(COOKIE_CONSENT_DEFAULTS)){
    const raw=stored["cookie_"+key];
    if(raw===undefined){output[key]=fallback;continue;}
    if(typeof fallback==="boolean")output[key]=raw==="1"||raw==="true";
    else if(typeof fallback==="number")output[key]=Number.isFinite(Number(raw))?Number(raw):fallback;
    else output[key]=String(raw);
  }
  return output;
}
const ADMIN_PERMISSION_KEYS = new Set(["dashboard.view","wheel.view","wheel.manage","orders.view","orders.view_sensitive","orders.chat.view","orders.chat.send","orders.chat.end","orders.review_payment","orders.fulfill","orders.fulfill_24term","orders.delete","orders.refund","orders.refunds.view","orders.refunds.review","orders.sync_24term","games.view","games.create","games.edit","games.delete","games.packages.view","games.packages.manage","games.fields.view","games.fields.manage","games.import_24term","pages.view","pages.edit","settings.view","settings.edit","settings.brand","website.settings.view","website.settings.edit","posts.view","posts.manage","posts.moderate","posts.orders.view","members.view","members.restrict","members.credit","appeals.view","appeals.review","wallet.view","wallet.review","wallet.delete","agents.view","agents.manage","banners.view","banners.create","banners.edit","banners.delete","announcements.view","announcements.create","announcements.edit","announcements.delete","announcements.attachments","assets.upload","notifications.view","notifications.send","notifications.campaigns","notifications.campaigns_delete","reports.view","reviews.view","reviews.settings"]);
function parseAdminPermissions(value) {
  try {
    const parsed=Array.isArray(value)?value:JSON.parse(String(value||"[]"));
    return Array.isArray(parsed)?Array.from(new Set(parsed.filter(key=>ADMIN_PERMISSION_KEYS.has(key)))):[];
  } catch { return []; }
}
function validateAdminPermissions(value) {
  if(!Array.isArray(value)) throw new HttpError("กรุณาเลือกสิทธิ์ให้แอดมิน");
  const selected=new Set(value.map(x=>String(x||"")).filter(x=>ADMIN_PERMISSION_KEYS.has(x)));
  if(!selected.size) throw new HttpError("กรุณาเลือกสิทธิ์อย่างน้อย 1 รายการ");
  const dependencies={
    "wheel.manage":["wheel.view"],
    "orders.view_sensitive":["orders.view"],"orders.review_payment":["orders.view"],"orders.fulfill":["orders.view"],"orders.fulfill_24term":["orders.view"],"orders.delete":["orders.view"],"orders.refund":["orders.view"],"orders.refunds.view":["orders.view"],"orders.refunds.review":["orders.refunds.view"],"orders.chat.view":["orders.view"],"orders.chat.send":["orders.chat.view"],"orders.chat.end":["orders.chat.view"],"orders.sync_24term":["orders.view"],
    "games.create":["games.view","assets.upload"],"games.edit":["games.view","assets.upload"],"games.delete":["games.view"],"games.packages.view":["games.view"],"games.packages.manage":["games.view"],"games.fields.view":["games.view"],"games.fields.manage":["games.view"],"games.import_24term":["games.view"],
    "pages.edit":["pages.view"],"settings.edit":["settings.view","assets.upload"],"settings.brand":["settings.view"],"website.settings.edit":["website.settings.view","assets.upload"],"posts.manage":["posts.view","assets.upload"],"posts.moderate":["posts.view"],"posts.orders.view":["posts.view"],
    "members.restrict":["members.view","assets.upload"],"members.credit":["members.view"],"appeals.review":["appeals.view"],
    "wallet.review":["wallet.view"],"wallet.delete":["wallet.view"],"agents.manage":["agents.view"],
    "banners.create":["banners.view","assets.upload"],"banners.edit":["banners.view","assets.upload"],"banners.delete":["banners.view"],
    "announcements.create":["announcements.view"],"announcements.edit":["announcements.view"],"announcements.delete":["announcements.view"],"announcements.attachments":["announcements.view"],
    "notifications.send":["notifications.view","assets.upload"],"notifications.campaigns":["notifications.view"],"notifications.campaigns_delete":["notifications.view"],"reviews.settings":["reviews.view"]
  };
  for(const key of Array.from(selected))for(const dependency of (dependencies[key]||[]))selected.add(dependency);
  return Array.from(selected);
}
function isStoreOwner(user) { return !!(user&&user.role==="admin"&&Number(user.is_owner)===1); }
function hasAdminPermission(user,key) {
  return isStoreOwner(user)||parseAdminPermissions(user?.admin_permissions_json||user?.admin_permissions).includes(key);
}
function adminApiPermission(path,method) {
  if(path==="/api/admin/wheel"&&method==="GET")return "wheel.view";
  if(path==="/api/admin/wheel"&&method==="PUT")return "wheel.manage";
  if(path==="/api/admin/wheel/prizes"&&method==="POST")return "wheel.manage";
  if(/^\/api\/admin\/wheel\/prizes\/[^/]+$/.test(path)&&["PUT","DELETE"].includes(method))return "wheel.manage";
  if(path==="/api/admin/wheel/history"&&method==="GET")return "wheel.view";
  if(path==="/api/admin/wheel/coupons"&&method==="GET")return "wheel.view";
  if(/^\/api\/admin\/wheel\/coupons\/[^/]+$/.test(path)&&method==="PATCH")return "wheel.manage";
  if(path==="/api/admin/access"&&method==="GET")return null;
  if(path==="/api/admin/management"||path.startsWith("/api/admin/management/"))return "@owner";
  if(path==="/api/admin/create-admin/status"||path==="/api/admin/users/admin")return "@legacy";
  if(path==="/api/admin/brand-logo"&&method==="POST")return "settings.brand";
  if(path==="/api/admin/uploads/images"&&method==="POST")return "assets.upload";
  if(path==="/api/admin/package-images"&&method==="POST")return "games.packages.manage";
  if(path==="/api/admin/overview"&&method==="GET")return "reports.view";
  if(path==="/api/admin/reviews"&&method==="GET")return "reviews.view";
  if(path==="/api/admin/reviews/settings"&&method==="GET")return "reviews.view";
  if(path==="/api/admin/reviews/settings"&&method==="PUT")return "reviews.settings";
  if(path==="/api/admin/orders"&&method==="GET")return "orders.view";
  if(/^\/api\/admin\/orders\/[^/]+$/.test(path)&&method==="DELETE")return "orders.delete";
  if(/^\/api\/admin\/orders\/[^/]+\/slip$/.test(path)&&method==="GET")return "orders.view_sensitive";
  if(/^\/api\/admin\/orders\/[^/]+\/payment$/.test(path)&&method==="PATCH")return "orders.review_payment";
  if(/^\/api\/admin\/orders\/[^/]+\/fulfillment$/.test(path)&&method==="PATCH")return "orders.fulfill";
  if(/^\/api\/admin\/orders\/[^/]+\/24term(?:\/status)?$/.test(path)&&method==="POST")return "orders.fulfill_24term";
  if(/^\/api\/admin\/orders\/[^/]+\/player-data$/.test(path)&&method==="GET")return "orders.view_sensitive";
  if(path==="/api/admin/player-data/secure-legacy"&&method==="POST")return "orders.view_sensitive";
  if(path==="/api/admin/chat/inbox"&&method==="GET")return "orders.chat.view";
  if(path.startsWith("/api/admin/chat/orders/")&&method==="GET")return "orders.chat.view";
  if(path==="/api/admin/chat/start"&&method==="POST")return "orders.chat.send";
  if(path.startsWith("/api/admin/chat/threads/")&&method==="GET")return "orders.chat.view";
  if(path.startsWith("/api/admin/chat/threads/")&&path.endsWith("/messages")&&method==="POST")return "orders.chat.send";
  if(path.startsWith("/api/admin/chat/threads/")&&(path.endsWith("/typing")||path.endsWith("/read"))&&method==="POST")return "orders.chat.view";
  if(path.startsWith("/api/admin/chat/threads/")&&path.endsWith("/end")&&method==="POST")return "orders.chat.end";
  if(path.startsWith("/api/admin/chat/attachments/")&&method==="GET")return "orders.chat.view";
  if(/^\/api\/admin\/orders\/[^/]+\/refund$/.test(path)&&method==="POST")return "orders.refund";
  if(path==="/api/admin/order-refunds"&&method==="GET")return "orders.refunds.view";
  if(/^\/api\/admin\/order-refunds\/[^/]+$/.test(path)&&method==="PATCH")return "orders.refunds.review";
  if(path==="/api/admin/24term/sync"&&method==="POST")return "orders.sync_24term";
  if(path==="/api/admin/games"&&method==="GET")return "games.view";
  if(path==="/api/admin/games"&&method==="POST")return "games.create";
  if(/^\/api\/admin\/games\/[^/]+$/.test(path)&&method==="PUT")return "games.edit";
  if(/^\/api\/admin\/games\/[^/]+$/.test(path)&&method==="DELETE")return "games.delete";
  if(/^\/api\/admin\/games\/[^/]+\/packages$/.test(path)&&method==="GET")return "games.packages.view";
  if(/^\/api\/admin\/games\/[^/]+\/countries$/.test(path)&&method==="GET")return "games.packages.view";
  if(/^\/api\/admin\/games\/[^/]+\/countries$/.test(path)&&method==="POST")return "games.packages.manage";
  if(/^\/api\/admin\/games\/[^/]+\/countries$/.test(path)&&method==="DELETE")return "games.packages.manage";
  if(/^\/api\/admin\/games\/[^/]+\/packages(?:\/[^/]+)?$/.test(path)&&["POST","PUT","DELETE"].includes(method))return "games.packages.manage";
  if(/^\/api\/admin\/games\/[^/]+\/packages\/reorder$/.test(path)&&method==="PATCH")return "games.packages.manage";
  if(/^\/api\/admin\/games\/[^/]+\/fields$/.test(path)&&method==="GET")return "games.fields.view";
  if(/^\/api\/admin\/games\/[^/]+\/fields$/.test(path)&&method==="POST")return "games.fields.manage";
  if(/^\/api\/admin\/games\/[^/]+\/fields\/[^/]+$/.test(path)&&["PUT","DELETE"].includes(method))return "games.fields.manage";
  if(/^\/api\/admin\/games\/[^/]+\/player-id-field$/.test(path)&&method==="PUT")return "games.fields.manage";
  if(path==="/api/admin/integrations/24term/products"&&method==="GET")return "games.import_24term";
  if(path==="/api/admin/integrations/24term/products/detail"&&method==="GET")return "games.import_24term";
  if(path==="/api/admin/pages"&&method==="GET")return "pages.view";
  if(/^\/api\/admin\/pages\/(terms|privacy)$/.test(path)&&method==="PUT")return "pages.edit";
  if(path==="/api/admin/settings"&&method==="GET")return "settings.view";

  if(path==="/api/admin/settings"&&method==="PUT")return "settings.edit";
  if(path==="/api/admin/website-settings"&&method==="GET")return "website.settings.view";
  if(path==="/api/admin/website-settings"&&method==="PUT")return "website.settings.edit";
  if(path==="/api/admin/cookie-settings"&&method==="GET")return "website.settings.view";
  if(path==="/api/admin/cookie-settings"&&method==="PUT")return "website.settings.edit";
  if(path==="/api/admin/posts"&&method==="GET")return "posts.view";
  if(path==="/api/admin/posts"&&method==="POST")return "posts.manage";
  if(path.startsWith("/api/admin/posts/orders/")&&method==="GET")return "posts.orders.view";
  if(path.startsWith("/api/admin/posts/")&&path.endsWith("/comments")&&method==="GET")return "posts.view";
  if(path.startsWith("/api/admin/posts/")&&path.includes("/comments/")&&method==="DELETE")return "posts.moderate";
  if(path.startsWith("/api/admin/posts/")&&path.endsWith("/status")&&method==="PATCH")return "posts.manage";
  if(path.startsWith("/api/admin/posts/")&&method==="GET")return "posts.view";
  if(path.startsWith("/api/admin/posts/")&&["PUT","DELETE"].includes(method))return "posts.manage";
  if(path==="/api/admin/users"&&method==="GET")return "members.view";
  if(/^\/api\/admin\/users\/[^/]+\/restriction$/.test(path)&&method==="POST")return "members.restrict";
  if(/^\/api\/admin\/users\/[^/]+\/credit$/.test(path)&&method==="POST")return "members.credit";
  if(path==="/api/admin/ban-appeals"&&method==="GET")return "appeals.view";
  if(/^\/api\/admin\/ban-appeals\/[^/]+$/.test(path)&&["PATCH","DELETE"].includes(method))return "appeals.review";
  if(path==="/api/admin/wallet/deposits"&&method==="GET")return "wallet.view";
  if(/^\/api\/admin\/wallet\/deposits\/[^/]+\/slip$/.test(path)&&method==="GET")return "wallet.view";
  if(/^\/api\/admin\/wallet\/deposits\/[^/]+$/.test(path)&&method==="DELETE")return "wallet.delete";
  if(/^\/api\/admin\/wallet\/deposits\/[^/]+$/.test(path)&&method==="PATCH")return "wallet.review";
  if(path==="/api/admin/agents"&&method==="GET")return "agents.view";
  if(/^\/api\/admin\/agents\/[^/]+$/.test(path)&&method==="PATCH")return "agents.manage";
  if(path==="/api/admin/banners"&&method==="GET")return "banners.view";
  if(path==="/api/admin/banners"&&method==="POST")return "banners.create";
  if(/^\/api\/admin\/banners\/[^/]+$/.test(path)&&method==="PUT")return "banners.edit";
  if(/^\/api\/admin\/banners\/[^/]+$/.test(path)&&method==="DELETE")return "banners.delete";
  if(path==="/api/admin/announcements"&&method==="GET")return "announcements.view";
  if(path==="/api/admin/announcements"&&method==="POST")return "announcements.create";
  if(/^\/api\/admin\/announcements\/[^/]+$/.test(path)&&method==="GET")return "announcements.view";
  if(/^\/api\/admin\/announcements\/[^/]+$/.test(path)&&method==="PUT")return "announcements.edit";
  if(/^\/api\/admin\/announcements\/[^/]+$/.test(path)&&method==="DELETE")return "announcements.delete";
  if(/^\/api\/admin\/announcements\/[^/]+\/attachments$/.test(path)&&method==="POST")return "announcements.attachments";
  if(/^\/api\/admin\/announcements\/[^/]+\/attachments\/[^/]+$/.test(path)&&method==="DELETE")return "announcements.attachments";
  if(path==="/api/admin/reports"&&method==="GET")return "reports.view";
  if(path==="/api/admin/notification-campaigns"&&method==="GET")return "notifications.campaigns";
  if(new RegExp("^/api/admin/notification-campaigns/[^/]+/resend$").test(path)&&method==="POST")return "notifications.send";
  if(/^\/api\/admin\/notification-campaigns\/[^/]+$/.test(path)&&method==="DELETE")return "notifications.campaigns_delete";
  if(path==="/api/admin/notifications/send"&&method==="POST")return "notifications.send";
  if(path==="/api/admin/notifications"&&method==="GET")return "notifications.view";
  if(/^\/api\/admin\/notifications\/[^/]+\/read$/.test(path)&&method==="POST")return "notifications.view";
  return "@owner";
}
function enforceAdminApiPermission(admin,path,method) {
  const required=adminApiPermission(path,method);
  if(required==="@legacy")throw new HttpError("การสร้างแอดมินแบบเดิมถูกปิดแล้ว กรุณาใช้เมนูจัดการแอดมิน",410);
  if(required==="@owner"&&!isStoreOwner(admin))throw new HttpError("เฉพาะเจ้าของร้านเท่านั้นที่ดำเนินการนี้ได้",403);
  if(required&&!required.startsWith("@")&&!hasAdminPermission(admin,required))throw new HttpError("บัญชีนี้ไม่ได้รับสิทธิ์สำหรับรายการนี้",403);
}
const enc = new TextEncoder();

class HttpError extends Error {
  constructor(message, status) { super(message); this.status = status || 400; }
}
function json(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({ "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" }, headers || {})
  });
}
function randomId() { return crypto.randomUUID(); }
function randomToken() { return b64(crypto.getRandomValues(new Uint8Array(32))); }
function b64(bytes) {
  let s = "";
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function unb64(s) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  s += "=".repeat((4 - s.length % 4) % 4);
  return Uint8Array.from(atob(s), c => c.charCodeAt(0));
}
function hex(bytes) { return Array.from(new Uint8Array(bytes)).map(b => b.toString(16).padStart(2, "0")).join(""); }
async function digest(v) { return hex(await crypto.subtle.digest("SHA-256", typeof v === "string" ? enc.encode(v) : v)); }
function equal(a, b) {
  const x = enc.encode(String(a)); const y = enc.encode(String(b));
  if (x.length !== y.length) return false;
  let n = 0; for (let i = 0; i < x.length; i++) n |= x[i] ^ y[i];
  return n === 0;
}
async function passwordHash(password, saltText) {
  const salt = saltText ? unb64(saltText) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: PASSWORD_ITERATIONS, hash: "SHA-256" }, key, 256);
  return { hash: b64(bits), salt: b64(salt) };
}
function validatePassword(p, min) {
  min = min || 8;
  if (typeof p !== "string" || p.length < min || p.length > 128) throw new HttpError("รหัสผ่านต้องมีความยาวอย่างน้อย " + min + " ตัวอักษร");
  if (!/[a-z]/.test(p) || !/[A-Z]/.test(p) || !/[0-9]/.test(p)) throw new HttpError("รหัสผ่านต้องมีตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ และตัวเลข");
}
function getCookie(request, name) {
  const h = request.headers.get("Cookie") || "";
  const pair = h.split(";").map(x => x.trim()).find(x => x.startsWith(name + "="));
  return pair ? decodeURIComponent(pair.slice(name.length + 1)) : null;
}
function setCookie(request, token, age) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return SESSION_COOKIE + "=" + encodeURIComponent(token) + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" + (age || SESSION_DAYS * 86400) + secure;
}
function expiredCookie(request) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return SESSION_COOKIE + "=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" + secure;
}
function nowSql() { return new Date().toISOString().replace("T", " ").replace(/\.\d{3}Z$/, ""); }
function orderNumber() {
  const d = new Date();
  const date = String(d.getUTCFullYear()).slice(-2) + String(d.getUTCMonth() + 1).padStart(2, "0") + String(d.getUTCDate()).padStart(2, "0");
  return "CY" + date + "-" + randomToken().slice(0, 9).toUpperCase();
}
async function createSession(request, env, uid) {
  const token = randomToken();
  const hash = await digest(token);
  const expiry = new Date(Date.now() + SESSION_DAYS * 86400000).toISOString().replace("T", " ").replace(/\.\d{3}Z$/, "");
  await env.DB.prepare("INSERT INTO sessions(id,user_id,token_hash,expires_at) VALUES(?,?,?,?)").bind(randomId(), uid, hash, expiry).run();
  return setCookie(request, token);
}
async function currentUser(request, env) {
  const token = getCookie(request, SESSION_COOKIE);
  if (!token) return null;
  const u=await env.DB.prepare(
    "SELECT u.id,u.username,u.email,u.email_verified_at,u.role,u.agent_status,u.agent_suspended_until,u.agent_suspension_reason,u.agent_suspension_image_url,u.agent_revoked_reason,u.agent_revoked_image_url,u.agent_action_at,u.account_status,u.suspended_until,u.restriction_reason,u.restriction_image_url,u.restricted_at,u.is_owner,u.admin_permissions_json,u.created_at FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>datetime('now') LIMIT 1"
  ).bind(await digest(token)).first();
  if(!u)return null;
  if(u.account_status==="suspended"&&u.suspended_until){
    const expired=await env.DB.prepare("UPDATE users SET account_status='active',suspended_until=NULL,restriction_reason=NULL,restriction_image_url=NULL,restricted_at=NULL,updated_at=datetime('now') WHERE id=? AND account_status='suspended' AND suspended_until<=datetime('now')").bind(u.id).run();
    if(expired.meta.changes){u.account_status="active";u.suspended_until=null;u.restriction_reason=null;u.restriction_image_url=null;u.restricted_at=null;}
  }
  if(u.agent_suspended_until){
    const expiredAgent=await env.DB.prepare("UPDATE users SET agent_suspended_until=NULL,updated_at=datetime('now') WHERE id=? AND agent_suspended_until<=datetime('now')").bind(u.id).run();
    if(expiredAgent.meta.changes)u.agent_suspended_until=null;
  }
  return u;
}
function exposeUser(u) {
  if (!u) return null;
  return {
    id:u.id,username:u.username,email:u.email||null,email_verified_at:u.email_verified_at||null,email_verified:!!u.email_verified_at,
    role:u.role,agent_status:u.agent_status,agent_suspended_until:u.agent_suspended_until||null,
    agent_suspension_reason:u.agent_suspension_reason||null,agent_suspension_image_url:u.agent_suspension_image_url||null,
    agent_revoked_reason:u.agent_revoked_reason||null,agent_revoked_image_url:u.agent_revoked_image_url||null,
    account_status:u.account_status||"active",suspended_until:u.suspended_until||null,
    restriction_reason:u.restriction_reason||null,restriction_image_url:u.restriction_image_url||null,
    created_at:u.created_at,is_owner:isStoreOwner(u),admin_permissions:parseAdminPermissions(u.admin_permissions_json)
  };
}
function isActiveAgent(user){return !!(user&&user.agent_status==="approved"&&!user.agent_suspended_until);}
async function userRequired(request, env) {
  const u = await currentUser(request, env);
  if (!u) throw new HttpError("กรุณาเข้าสู่ระบบก่อนใช้งาน", 401);
  return u;
}
async function adminRequired(request, env) {
  const u = await userRequired(request, env);
  if (u.role !== "admin") throw new HttpError("บัญชีนี้ไม่มีสิทธิ์ใช้งานส่วนนี้", 403);
  return u;
}
function requireStoreOwner(user) {
  if(!isStoreOwner(user)) throw new HttpError("เฉพาะเจ้าของร้านเท่านั้นที่ดำเนินการนี้ได้",403);
  return user;
}
function checkOrigin(request) {
  if (!["POST","PUT","PATCH","DELETE"].includes(request.method)) return;
  const origin = request.headers.get("Origin");
  if (new URL(request.url).pathname==="/auth/provider/callback") return;
  if (origin && origin !== new URL(request.url).origin) throw new HttpError("ไม่สามารถดำเนินการคำขอนี้ได้", 403);
}
async function readJson(request) {
  try { return await request.json(); } catch { throw new HttpError("ข้อมูลที่ส่งมาไม่ถูกต้อง"); }
}
function usernameCheck(v) {
  const u = String(v || "").trim();
  if (!/^[A-Za-z0-9_.-]{3,24}$/.test(u)) throw new HttpError("ชื่อผู้ใช้ต้องมี 3–24 ตัวอักษร และใช้ภาษาอังกฤษ ตัวเลข . _ - เท่านั้น");
  return u;
}
function emailCheck(v) {
  const e = String(v || "").trim().toLowerCase();
  if (!e) return null;
  if (e.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) throw new HttpError("รูปแบบอีเมลไม่ถูกต้อง");
  return e;
}
async function createUser(env, values) {
  const uid = randomId();
  let pwd = { hash:null, salt:null };
  if (values.password) pwd = await passwordHash(values.password);
  await env.DB.batch([
    env.DB.prepare("INSERT INTO users(id,username,email,password_hash,password_salt,google_sub,role,accepted_terms_version,accepted_privacy_version,accepted_at) VALUES(?,?,?,?,?,?,?,?,?,?)")
      .bind(uid, values.username, values.email || null, pwd.hash, pwd.salt, values.googleSub || null, values.role || "customer", values.termsVersion || null, values.privacyVersion || null, values.termsVersion ? nowSql() : null),
    env.DB.prepare("INSERT OR IGNORE INTO wallets(user_id,balance_satang) VALUES(?,0)").bind(uid)
  ]);
  return uid;
}
async function audit(env, actor, action, kind, entity, detail) {
  await env.DB.prepare("INSERT INTO audit_logs(id,actor_id,action,entity_type,entity_id,details_json) VALUES(?,?,?,?,?,?)")
    .bind(randomId(), actor || null, action, kind, entity || null, JSON.stringify(detail || {})).run();
}
async function adminCount(env) {
  const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE role='admin'").first();
  return Number(r && r.n || 0);
}
async function setting(env, key) {
  const r = await env.DB.prepare("SELECT value FROM site_settings WHERE key=?").bind(key).first();
  return r ? r.value : "";
}
async function pageData(env, slug) {
  return env.DB.prepare("SELECT slug,title,html_content,version,updated_at FROM site_pages WHERE slug=?").bind(slug).first();
}
function sanitizeHtml(value) {
  let html = String(value || "").slice(0, 60000);
  html = html.replace(/<!--[\s\S]*?-->/g, "");
  html = html.replace(/<(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|video|audio)[^>]*>[\s\S]*?<\/\1\s*>/gi, "");
  html = html.replace(/<(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|video|audio)\b[^>]*\/?>/gi, "");
  const allowed = ["h1","h2","h3","h4","p","br","hr","strong","b","em","i","u","ul","ol","li","blockquote","a","code","pre"];
  return html.replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g, function(full, raw, attrs) {
    const name = raw.toLowerCase();
    if (!allowed.includes(name)) return "";
    if (full.startsWith("</")) return "</" + name + ">";
    if (name === "a") {
      const m = String(attrs).match(/\bhref\s*=\s*(['"])(.*?)\1/i);
      const href = m ? m[2].trim() : "";
      if (/^(https:\/\/|mailto:|\/|#)/i.test(href) && !/^javascript:/i.test(href)) return '<a href="' + href.replace(/"/g, "&quot;") + '" target="_blank" rel="noopener noreferrer">';
      return "<a>";
    }
    return "<" + name + ">";
  });
}

function sanitizeAnnouncementHtml(value) {
  let html=String(value||"").slice(0,60000);
  html=html.replace(/<!--[\s\S]*?-->/g,"");
  html=html.replace(/<(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|video|audio)[^>]*>[\s\S]*?<\/\1\s*>/gi,"");
  html=html.replace(/<(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|video|audio)\b[^>]*\/?>/gi,"");
  const allowed=["h1","h2","h3","h4","p","br","hr","strong","b","em","i","u","ul","ol","li","blockquote","a","code","pre","table","thead","tbody","tr","th","td"];
  return html.replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g,function(full,raw,attrs){
    const name=raw.toLowerCase(); if(!allowed.includes(name)) return "";
    if(full.startsWith("</")) return "</"+name+">";
    if(name==="a"){const m=String(attrs).match(/\bhref\s*=\s*(['"])(.*?)\1/i),href=m?m[2].trim():"";if(/^https:\/\//i.test(href)||/^mailto:/i.test(href)||/^\/(?!\/)/.test(href)||/^#/.test(href))return '<a href="'+href.replace(/"/g,"&quot;")+'" target="_blank" rel="noopener noreferrer">';return "<a>";}
    return "<"+name+">";
  });
}
function announcementMime(file) {
  const name=String(file?.name||"").toLowerCase(),ext=name.includes(".")?name.split(".").pop():"";
  const types={pdf:"application/pdf",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",doc:"application/msword",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",xls:"application/vnd.ms-excel",xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",ppt:"application/vnd.ms-powerpoint",pptx:"application/vnd.openxmlformats-officedocument.presentationml.presentation",txt:"text/plain",csv:"text/csv"};
  const mime=types[ext];if(!mime)throw new HttpError("รองรับเฉพาะ PDF, รูปภาพ, Word, Excel, PowerPoint, TXT และ CSV");
  if(file.type&&file.type!=="application/octet-stream"&&file.type!==mime)throw new HttpError("ชนิดไฟล์ไม่ตรงกับนามสกุลไฟล์");return mime;
}


function smtpBase64(bytes) {
  let binary="";
  for(const byte of bytes) binary+=String.fromCharCode(byte);
  return btoa(binary);
}
async function smtpReadReply(session) {
  const lines=[];
  while(true){
    const end=session.buffer.indexOf("\r\n");
    if(end>=0){
      const line=session.buffer.slice(0,end);
      session.buffer=session.buffer.slice(end+2);
      lines.push(line);
      if(/^\d{3} /.test(line)){
        return {code:Number(line.slice(0,3)),text:lines.join("\n")};
      }
      continue;
    }
    let timer;
    const result=await Promise.race([
      session.reader.read(),
      new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("SMTP server timeout")),12000)})
    ]).finally(()=>clearTimeout(timer));
    if(result.done)throw new Error("SMTP server closed the connection");
    session.buffer+=session.decoder.decode(result.value,{stream:true});
  }
}
async function smtpCommand(session,command,allowed){
  await session.writer.write(enc.encode(command+"\r\n"));
  const reply=await smtpReadReply(session);
  if(!allowed.includes(reply.code))throw new Error("SMTP response "+reply.code);
  return reply;
}
async function sendGmailOtp(env,to,otp,purpose) {
  const from=emailCheck(env.GMAIL_SMTP_USER);
  const appPassword=String(env.GMAIL_APP_PASSWORD||"").replace(/\s+/g,"");
  if(!from||!appPassword)throw new HttpError("ยังไม่ได้ตั้งค่า Gmail SMTP User และ Gmail App Password ใน Secrets ของ Worker",503);
  let socket,reader,writer;
  try {
    socket=connect({hostname:"smtp.gmail.com",port:465},{secureTransport:"on",allowHalfOpen:false});
    await socket.opened;
    reader=socket.readable.getReader();
    writer=socket.writable.getWriter();
    const session={reader,writer,decoder:new TextDecoder(),buffer:""};
    const greeting=await smtpReadReply(session);
    if(greeting.code!==220)throw new Error("SMTP greeting failed");
    await smtpCommand(session,"EHLO creamyu.mywebapp.website",[250]);
    await smtpCommand(session,"AUTH LOGIN",[334]);
    await smtpCommand(session,smtpBase64(enc.encode(from)),[334]);
    await smtpCommand(session,smtpBase64(enc.encode(appPassword)),[235]);
    await smtpCommand(session,"MAIL FROM:<"+from+">",[250]);
    await smtpCommand(session,"RCPT TO:<"+to+">",[250,251]);
    await smtpCommand(session,"DATA",[354]);
    let subject="รหัส OTP สำหรับผูกอีเมล CREAMYU",body="สวัสดีครับ\n\nรหัส OTP สำหรับยืนยันการผูกอีเมลกับบัญชี CREAMYU คือ\n\n"+otp+"\n\nรหัสนี้ใช้ได้ 10 นาที และใช้ได้เพียงครั้งเดียว\nห้ามเปิดเผยรหัสนี้แก่ผู้อื่น หากคุณไม่ได้เป็นผู้ร้องขอ สามารถละเว้นอีเมลฉบับนี้ได้\n\nCREAMYU";
    if(purpose==="password_reset"){subject="รหัส OTP สำหรับตั้งรหัสผ่านใหม่ CREAMYU";body="สวัสดีครับ\n\nรหัส OTP สำหรับตั้งรหัสผ่านใหม่ของบัญชี CREAMYU คือ\n\n"+otp+"\n\nรหัสนี้ใช้ได้ 10 นาทีและใช้ได้เพียงครั้งเดียว หากคุณไม่ได้เป็นผู้ร้องขอ กรุณาละเว้นอีเมลฉบับนี้และรักษาความปลอดภัยบัญชีของคุณ\n\nCREAMYU";}
    else if(purpose==="mfa_setup"){subject="รหัสยืนยันการเปิด 2FA CREAMYU";body="สวัสดีครับ\n\nรหัสสำหรับยืนยันการเปิดใช้งานการยืนยันตัวตนสองขั้นตอน (2FA) ของ CREAMYU คือ\n\n"+otp+"\n\nรหัสนี้ใช้ได้ 10 นาทีและใช้ได้เพียงครั้งเดียว หากคุณไม่ได้เป็นผู้ร้องขอ กรุณาละเว้นอีเมลฉบับนี้\n\nCREAMYU";}
    else if(purpose==="password_reset_2fa_notice"){subject="มีคำขอตั้งรหัสผ่านใหม่ CREAMYU";body="มีคำขอตั้งรหัสผ่านใหม่สำหรับบัญชี CREAMYU ของคุณ ระบบกำหนดให้ยืนยันด้วยรหัสจากแอป Authenticator ที่ผูกไว้ ไม่ใช่รหัสทางอีเมล หากคุณไม่ได้เป็นผู้ร้องขอ กรุณาเพิกเฉยและตรวจสอบความปลอดภัยบัญชีของคุณ\n\nCREAMYU";}
    else if(purpose==="password_reset_complete"){subject="รหัสผ่าน CREAMYU ถูกเปลี่ยนแล้ว";body="แจ้งให้ทราบว่ารหัสผ่านบัญชี CREAMYU ของคุณถูกเปลี่ยนเรียบร้อยแล้ว หากคุณไม่ได้เป็นผู้ดำเนินการ กรุณาติดต่อผู้ดูแลระบบทันที\n\nCREAMYU";}
    const bodyEncoded=smtpBase64(enc.encode(body)).match(/.{1,76}/g).join("\r\n");
    const message=[
      "From: CREAMYU <"+from+">",
      "To: "+to,
      "Subject: =?UTF-8?B?"+smtpBase64(enc.encode(subject))+"?=",
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: base64",
      "Date: "+new Date().toUTCString(),
      "Message-ID: <"+randomId()+"@creamyu.mywebapp.website>",
      "",
      bodyEncoded
    ].join("\r\n").replace(/\r\n\./g,"\r\n..");
    await writer.write(enc.encode(message+"\r\n.\r\n"));
    const sent=await smtpReadReply(session);
    if(sent.code!==250)throw new Error("SMTP message rejected");
    await smtpCommand(session,"QUIT",[221]);
  } catch(error) {
    console.error("creamyu_gmail_smtp_failed",error&&error.message?error.message:"unknown");
    if(error instanceof HttpError)throw error;
    throw new HttpError("ส่ง OTP ทาง Gmail ไม่สำเร็จ กรุณาตรวจสอบ Gmail App Password และลองอีกครั้ง",502);
  } finally {
    try{if(reader)reader.releaseLock()}catch{}
    try{if(writer)writer.releaseLock()}catch{}
    try{if(socket)await socket.close()}catch{}
  }
}
async function emailOtpHash(env,userId,email,otp) {
  const secret=String(env.GMAIL_APP_PASSWORD||"").replace(/\s+/g,"");
  if(!secret)throw new HttpError("ยังไม่ได้ตั้งค่า Gmail App Password ใน Worker",503);
  const key=await crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  return hex(await crypto.subtle.sign("HMAC",key,enc.encode(userId+"|"+email+"|"+otp)));
}
function sqlTimeMs(value) {
  if(!value)return 0;
  const text=String(value);
  const ms=Date.parse((text.includes("T")?text:text.replace(" ","T"))+(text.endsWith("Z")?"":"Z"));
  return Number.isFinite(ms)?ms:0;
}


function authChallengeCookie(request,token,age) {
  const secure=new URL(request.url).protocol==="https:"?"; Secure":"";
  return "creamyu_auth_challenge="+encodeURIComponent(token)+"; Path=/; HttpOnly; SameSite=Lax; Max-Age="+(age||600)+secure;
}
function expiredAuthChallengeCookie(request) {
  const secure=new URL(request.url).protocol==="https:"?"; Secure":"";
  return "creamyu_auth_challenge=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0"+secure;
}
const MFA_TRUST_COOKIE = "creamyu_mfa_trusted";
const MFA_TRUST_SECONDS = 7 * 24 * 60 * 60;
function mfaTrustedDeviceCookie(request,token,age) {
  const secure=new URL(request.url).protocol==="https:"?"; Secure":"";
  return MFA_TRUST_COOKIE+"="+encodeURIComponent(token)+"; Path=/; HttpOnly; SameSite=Lax; Max-Age="+(age||MFA_TRUST_SECONDS)+secure;
}
function expiredMfaTrustedDeviceCookie(request) {
  const secure=new URL(request.url).protocol==="https:"?"; Secure":"";
  return MFA_TRUST_COOKIE+"=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0"+secure;
}
async function isMfaTrustedDevice(request,env,userId) {
  const token=getCookie(request,MFA_TRUST_COOKIE);
  if(!token||!/^[A-Za-z0-9_-]{43}$/.test(token))return false;
  const tokenHash=await digest(token);
  const row=await env.DB.prepare("SELECT expires_at FROM mfa_trusted_devices WHERE token_hash=? AND user_id=?").bind(tokenHash,userId).first();
  if(!row)return false;
  if(sqlTimeMs(row.expires_at)<=Date.now()){
    await env.DB.prepare("DELETE FROM mfa_trusted_devices WHERE token_hash=?").bind(tokenHash).run();
    return false;
  }
  await env.DB.prepare("UPDATE mfa_trusted_devices SET last_used_at=datetime('now') WHERE token_hash=?").bind(tokenHash).run();
  return true;
}
async function issueMfaTrustedDevice(request,env,userId) {
  const token=randomToken(),tokenHash=await digest(token);
  const expiresAt=new Date(Date.now()+MFA_TRUST_SECONDS*1000).toISOString().slice(0,19).replace("T"," ");
  await env.DB.prepare("DELETE FROM mfa_trusted_devices WHERE expires_at<=datetime('now')").run();
  await env.DB.prepare("INSERT INTO mfa_trusted_devices(token_hash,user_id,expires_at) VALUES(?,?,?)").bind(tokenHash,userId,expiresAt).run();
  return mfaTrustedDeviceCookie(request,token,MFA_TRUST_SECONDS);
}
function jsonWithCookies(data,status,cookies,headers) {
  const h=new Headers({"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"});
  if(headers)for(const [key,value] of Object.entries(headers))h.set(key,value);
  for(const cookie of cookies||[])h.append("set-cookie",cookie);
  return new Response(JSON.stringify(data),{status:status||200,headers:h});
}
async function createAuthChallenge(request,env,userId,purpose,method,email,proofHash) {
  const token=randomToken(),challengeHash=await digest(token);
  const expires=new Date(Date.now()+10*60*1000).toISOString().replace("T"," ").replace(/\.\d{3}Z$/,"");
  await env.DB.prepare("DELETE FROM auth_challenges WHERE expires_at<=datetime('now')").run();
  await env.DB.prepare("INSERT INTO auth_challenges(challenge_hash,user_id,purpose,method,email,proof_hash,expires_at) VALUES(?,?,?,?,?,?,?)")
    .bind(challengeHash,userId||null,purpose,method,email||null,proofHash||null,expires).run();
  return {token,cookie:authChallengeCookie(request,token,600),challengeHash,expiresAt:expires};
}
async function requireAuthChallenge(request,env,purpose) {
  const token=getCookie(request,"creamyu_auth_challenge");
  if(!token)throw new HttpError("ไม่พบคำขอยืนยันตัวตน กรุณาเริ่มขั้นตอนใหม่",401);
  const challenge=await env.DB.prepare("SELECT challenge_hash,user_id,purpose,method,email,proof_hash,attempts,verified_at,expires_at FROM auth_challenges WHERE challenge_hash=?").bind(await digest(token)).first();
  if(!challenge||challenge.purpose!==purpose)throw new HttpError("คำขอยืนยันตัวตนไม่ถูกต้อง กรุณาเริ่มขั้นตอนใหม่",401);
  if(sqlTimeMs(challenge.expires_at)<=Date.now()){
    await env.DB.prepare("DELETE FROM auth_challenges WHERE challenge_hash=?").bind(challenge.challenge_hash).run();
    throw new HttpError("คำขอยืนยันตัวตนหมดอายุ กรุณาเริ่มใหม่",410);
  }
  if(Number(challenge.attempts)>=5)throw new HttpError("กรอกรหัสผิดเกินกำหนด กรุณาเริ่มขั้นตอนใหม่",429);
  return challenge;
}
async function mfaEncryptionKey(env) {
  const raw=String(env.MFA_ENCRYPTION_KEY||env.PLAYER_DATA_ENCRYPTION_KEY||"").trim();
  if(!/^[0-9a-f]{64}$/i.test(raw))throw new HttpError("ระบบ 2FA ยังไม่ได้ตั้งค่ากุญแจเข้ารหัส กรุณาติดต่อผู้ดูแลระบบ",503);
  const bytes=Uint8Array.from(raw.match(/.{2}/g),x=>parseInt(x,16));
  const material=await crypto.subtle.importKey("raw",bytes,"HKDF",false,["deriveKey"]);
  return crypto.subtle.deriveKey(
    {name:"HKDF",hash:"SHA-256",salt:enc.encode("CREAMYU MFA v1"),info:enc.encode("TOTP secret encryption")},
    material,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]
  );
}
async function encryptMfaSecret(env,secretBytes) {
  const iv=crypto.getRandomValues(new Uint8Array(12)),key=await mfaEncryptionKey(env);
  const ciphertext=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},key,secretBytes));
  const packed=new Uint8Array(iv.length+ciphertext.length);packed.set(iv);packed.set(ciphertext,iv.length);
  return b64(packed);
}
async function decryptMfaSecret(env,encoded) {
  const packed=unb64(String(encoded||""));
  if(packed.length<29)throw new HttpError("ข้อมูล Authenticator ไม่ถูกต้อง กรุณาติดต่อผู้ดูแลระบบ",500);
  const iv=packed.slice(0,12),ciphertext=packed.slice(12),key=await mfaEncryptionKey(env);
  try{return new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv},key,ciphertext))}
  catch{throw new HttpError("ไม่สามารถอ่านข้อมูล Authenticator ได้ กรุณาติดต่อผู้ดูแลระบบ",500)}
}
function base32Encode(bytes) {
  const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";let output="",buffer=0,bits=0;
  for(const byte of bytes){buffer=(buffer<<8)|byte;bits+=8;while(bits>=5){output+=alphabet[(buffer>>(bits-5))&31];bits-=5;}}
  if(bits)output+=alphabet[(buffer<<(5-bits))&31];
  return output;
}
async function totpCode(secret,step) {
  const counter=BigInt(step),message=new Uint8Array(8);let value=counter;
  for(let i=7;i>=0;i--){message[i]=Number(value&255n);value>>=8n;}
  const key=await crypto.subtle.importKey("raw",secret,{name:"HMAC",hash:"SHA-1"},false,["sign"]);
  const mac=new Uint8Array(await crypto.subtle.sign("HMAC",key,message)),offset=mac[mac.length-1]&15;
  const binary=((mac[offset]&127)<<24)|((mac[offset+1]&255)<<16)|((mac[offset+2]&255)<<8)|(mac[offset+3]&255);
  return String(binary%1000000).padStart(6,"0");
}
async function verifyTotpSecret(secret,code,lastStep) {
  const value=String(code||"").trim();
  if(!/^\d{6}$/.test(value))return {ok:false,step:null};
  const current=Math.floor(Date.now()/30000);
  for(const step of [current-1,current,current+1]){
    if(step<0||(lastStep!==null&&lastStep!==undefined&&step<=Number(lastStep)))continue;
    if(equal(await totpCode(secret,step),value))return {ok:true,step};
  }
  return {ok:false,step:null};
}
async function verifyUserMfa(env,userId,code) {
  const row=await env.DB.prepare("SELECT secret_enc,last_accepted_step,enabled_at FROM user_mfa WHERE user_id=?").bind(userId).first();
  if(!row||!row.enabled_at||!row.secret_enc)return {ok:false,recovery:false};
  const totp=await verifyTotpSecret(await decryptMfaSecret(env,row.secret_enc),code,row.last_accepted_step);
  if(totp.ok){
    const updated=await env.DB.prepare("UPDATE user_mfa SET last_accepted_step=?,updated_at=datetime('now') WHERE user_id=? AND enabled_at IS NOT NULL AND (last_accepted_step IS NULL OR last_accepted_step<?)")
      .bind(totp.step,userId,totp.step).run();
    if(updated.meta.changes)return {ok:true,recovery:false};
    return {ok:false,recovery:false};
  }
  const recovery=String(code||"").toUpperCase().replace(/[\s-]/g,"");
  if(recovery.length<16||recovery.length>32)return {ok:false,recovery:false};
  const codeHash=await digest(recovery);
  const deleted=await env.DB.prepare("DELETE FROM mfa_recovery_codes WHERE user_id=? AND code_hash=? AND used_at IS NULL").bind(userId,codeHash).run();
  if(deleted.meta.changes){
    await audit(env,userId,"auth.mfa.recovery_code.used","user",userId);
    return {ok:true,recovery:true};
  }
  return {ok:false,recovery:false};
}
async function createLoginResponse(request,env,user) {
  const mfa=await env.DB.prepare("SELECT enabled_at FROM user_mfa WHERE user_id=?").bind(user.id).first();
  if(mfa?.enabled_at && !await isMfaTrustedDevice(request,env,user.id)){
    const challenge=await createAuthChallenge(request,env,user.id,"login","totp",user.email,null);
    return json({success:true,requires_2fa:true},200,{"set-cookie":challenge.cookie});
  }
  return json({success:true,user:exposeUser(user)},200,{"set-cookie":await createSession(request,env,user.id)});
}
async function createOAuthLoginRedirect(request,env,userId) {
  const mfa=await env.DB.prepare("SELECT enabled_at FROM user_mfa WHERE user_id=?").bind(userId).first();
  if(mfa?.enabled_at && !await isMfaTrustedDevice(request,env,userId)){
    const user=await env.DB.prepare("SELECT email FROM users WHERE id=?").bind(userId).first();
    const challenge=await createAuthChallenge(request,env,userId,"login","totp",user?.email||null,null);
    return oauthRedirect(request,"/signin?mfa=1",challenge.cookie);
  }
  return oauthRedirect(request,"/",await createSession(request,env,userId));
}
async function sendResetNotice(env,email,kind) {
  if(!["password_reset_2fa_notice","password_reset_complete"].includes(kind)) {
    throw new HttpError("รูปแบบอีเมลแจ้งเตือนไม่ถูกต้อง",400);
  }
  return sendGmailOtp(env,email,"",kind);
}



async function rateKey(env, key) {
  const hash = await digest(key);
  const row = await env.DB.prepare("SELECT attempts,window_started_at FROM auth_rate_limits WHERE key_hash=?").bind(hash).first();
  if (row) {
    const start = new Date(String(row.window_started_at).replace(" ", "T") + "Z").getTime();
    if (Date.now() - start < 900000 && row.attempts >= 8) throw new HttpError("ลองเข้าสู่ระบบหลายครั้งเกินไป กรุณาลองใหม่ภายหลัง", 429);
  }
  return hash;
}
async function failedLogin(env, key) {
  const row = await env.DB.prepare("SELECT attempts,window_started_at FROM auth_rate_limits WHERE key_hash=?").bind(key).first();
  const start = row ? new Date(String(row.window_started_at).replace(" ", "T") + "Z").getTime() : 0;
  if (!row || Date.now() - start >= 900000) {
    await env.DB.prepare("INSERT INTO auth_rate_limits(key_hash,attempts,window_started_at) VALUES(?,1,?) ON CONFLICT(key_hash) DO UPDATE SET attempts=1,window_started_at=excluded.window_started_at").bind(key, nowSql()).run();
  } else {
    await env.DB.prepare("UPDATE auth_rate_limits SET attempts=attempts+1 WHERE key_hash=?").bind(key).run();
  }
}
async function slipMime(bytes) {
  if (bytes.length >= 8 && bytes[0]===137 && bytes[1]===80 && bytes[2]===78 && bytes[3]===71) return "image/png";
  if (bytes.length >= 3 && bytes[0]===255 && bytes[1]===216 && bytes[2]===255) return "image/jpeg";
  if (bytes.length >= 12 && String.fromCharCode(...bytes.slice(0,4))==="RIFF" && String.fromCharCode(...bytes.slice(8,12))==="WEBP") return "image/webp";
  return null;
}
function toB64(bytes) {
  let out = ""; const size = 32768;
  for (let i=0;i<bytes.length;i+=size) out += String.fromCharCode(...bytes.subarray(i, Math.min(i+size,bytes.length)));
  return btoa(out);
}
async function encryptPlayerData(env, value, fields) {
  if (!value || !Object.keys(value).length) return "";
  const hasSensitiveValue=(fields||[]).some(f=>["password","image","file"].includes(f.input_type) && (Array.isArray(value[f.field_key])?value[f.field_key].length>0:String(value[f.field_key]||"").length>0));
  const payload=enc.encode(JSON.stringify(value));
  if (!hasSensitiveValue) return "p."+b64(payload);
  const hexKey = String(env.PLAYER_DATA_ENCRYPTION_KEY || "");
  if (!/^[0-9a-fA-F]{64}$/.test(hexKey)) throw new HttpError("ระบบจัดเก็บข้อมูลรหัสผ่านยังไม่พร้อม กรุณาติดต่อแอดมิน",503);
  const raw = Uint8Array.from(hexKey.match(/../g), x => parseInt(x,16));
  const key = await crypto.subtle.importKey("raw",raw,{name:"AES-GCM"},false,["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipher = await crypto.subtle.encrypt({name:"AES-GCM",iv},key,payload);
  return "v1."+b64(iv)+"."+b64(new Uint8Array(cipher));
}
async function decryptPlayerData(env, value) {
  if (!value) return {};
  const parts=String(value).split(".");
  if(parts[0]==="p" && parts.length===2) return JSON.parse(new TextDecoder().decode(unb64(parts[1])));
  const hexKey = String(env.PLAYER_DATA_ENCRYPTION_KEY || "");
  if (!/^[0-9a-fA-F]{64}$/.test(hexKey)) throw new HttpError("ไม่สามารถเปิดข้อมูลผู้เล่นได้ เนื่องจากยังไม่ได้ตั้งค่ากุญแจเข้ารหัส",503);
  if (parts.length!==3 || parts[0]!=="v1") throw new HttpError("รูปแบบข้อมูลผู้เล่นไม่ถูกต้อง",500);
  const raw = Uint8Array.from(hexKey.match(/../g), x=>parseInt(x,16));
  const key = await crypto.subtle.importKey("raw",raw,{name:"AES-GCM"},false,["decrypt"]);
  const plain = await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64(parts[1])},key,unb64(parts[2]));
  return JSON.parse(new TextDecoder().decode(plain));
}
function satang(v) {
  const n = Number(v);
  if (!Number.isInteger(n) || n < 0 || n > 100000000) throw new HttpError("กรุณาตรวจสอบราคาสินค้า");
  return n;
}
async function issueRefund(env, orderId, ctx) {
  const order=await env.DB.prepare("SELECT id,user_id,total_satang,order_no FROM orders WHERE id=? AND payment_status='approved' AND fulfillment_status='failed'").bind(orderId).first();
  if(!order) return {refunded:false,amount_satang:0};
  const reference="refund:"+orderId;
  const results=await env.DB.batch([
    env.DB.prepare("INSERT OR IGNORE INTO wallet_transactions(id,user_id,type,amount_satang,status,reference,description) SELECT ?,user_id,'refund',total_satang,'completed',?,'คืนเครดิตจากออเดอร์ที่เติมไม่สำเร็จ' FROM orders WHERE id=? AND payment_status='approved' AND fulfillment_status='failed'")
      .bind(randomId(),reference,orderId),
    env.DB.prepare("UPDATE wallets SET balance_satang=balance_satang+(SELECT amount_satang FROM wallet_transactions WHERE reference=? AND type='refund'),updated_at=datetime('now') WHERE user_id=? AND changes()=1")
      .bind(reference,order.user_id)
  ]);
  if(results[0].meta.changes){
    await createAdminAlert(env,ctx,{type:"order_refund",title:"คืนเครดิตจากออเดอร์ที่เติมไม่สำเร็จ",message:"เลขออเดอร์ "+order.order_no+" · คืน "+(order.total_satang/100).toFixed(2)+" บาท",entity_type:"order",entity_id:orderId,link_url:"/admin"});
  }
  return {refunded:!!results[0].meta.changes,amount_satang:results[0].meta.changes?order.total_satang:0};
}
async function submit24TermOrder(env, orderId, ctx) {
  if(!env["TERM24_API_KEY"]) return {submitted:false,reason:"not_configured"};
  const order=await env.DB.prepare("SELECT o.*,p.provider_product_code,p.provider_package_id FROM orders o JOIN packages p ON p.id=o.package_id WHERE o.id=?").bind(orderId).first();
  if(!order || order.payment_status!=="approved" || order.provider!=="24term") return {submitted:false};
  if(!order.provider_product_code || !order.provider_package_id || !order.player_id) return {submitted:false,reason:"missing_mapping"};
  await env.DB.prepare("UPDATE orders SET fulfillment_status='sending',order_status='processing',updated_at=datetime('now') WHERE id=? AND payment_status='approved'").bind(orderId).run();
  let response;
  try {
    response=await fetch("https://24term.in.th/api/v1/topup",{
      method:"POST",
      headers:{"X-API-Key":env["TERM24_API_KEY"],"Content-Type":"application/json"},
      body:JSON.stringify({product_code:order.provider_product_code,package_id:order.provider_package_id,uid:order.player_id,reference:order.order_no}),
      signal:AbortSignal.timeout(30000)
    });
  }catch(error){
    await env.DB.prepare("UPDATE orders SET fulfillment_status='unknown',admin_note='ไม่สามารถยืนยันผลตอบกลับจาก 24Term ได้ กรุณาตรวจสอบด้วยเลขอ้างอิงเดิม',updated_at=datetime('now') WHERE id=?").bind(orderId).run();
    return {submitted:false,reason:"unknown"};
  }
  let result={};try{result=await response.json()}catch{}
  const info=result.data?.order||result.order||{},providerId=info.id||info.order_id||null,status=String(info.status||"").toLowerCase();
  if(response.ok && (result.success===true||result.statusCode===200||result.code==="OK")){
    await env.DB.prepare("UPDATE orders SET provider_order_id=?,fulfillment_status='processing',order_status='processing',admin_note='ส่งคำสั่งไปยัง 24Term แล้ว',updated_at=datetime('now') WHERE id=?").bind(providerId?String(providerId):null,orderId).run();
    return {submitted:true,provider_order_id:providerId};
  }
  if(response.status===409||result.code==="DUPLICATE_REFERENCE"||result.code==="duplicate_reference"){
    const done=status==="success"||status==="completed",failed=status==="canceled"||status==="cancelled"||status==="failed";
    await env.DB.prepare("UPDATE orders SET provider_order_id=?,fulfillment_status=?,order_status=?,completed_at=CASE WHEN ?='completed' THEN datetime('now') ELSE completed_at END,admin_note='ตรวจพบเลขอ้างอิงเดิมจาก 24Term',updated_at=datetime('now') WHERE id=?")
      .bind(providerId?String(providerId):null,done?"completed":failed?"failed":"processing",done?"completed":failed?"failed":"processing",done?"completed":"",orderId).run();
    if(done)await notifyOrderReviewReady(env,orderId,ctx);
    const refund=failed?await issueRefund(env,orderId,ctx):null;
    return {submitted:!failed,duplicate_reference:true,provider_order_id:providerId,refund:!!refund?.refunded};
  }
  const rejected=["TOPUP_REJECTED","PRODUCT_NOT_FOUND","PACKAGE_NOT_FOUND","VALIDATION_ERROR","PROVIDER_NOT_SUPPORTED","INSUFFICIENT_BALANCE","DEBIT_FAILED"];
  if(rejected.includes(String(result.code||""))){
    await env.DB.prepare("UPDATE orders SET fulfillment_status='failed',order_status='failed',admin_note=?,updated_at=datetime('now') WHERE id=?").bind("24Term rejected: "+String(result.code),orderId).run();
    const refund=await issueRefund(env,orderId,ctx);
    return {submitted:false,reason:String(result.code),refund:!!refund.refunded};
  }
  await env.DB.prepare("UPDATE orders SET fulfillment_status='unknown',admin_note='24Term ตอบกลับไม่ชัดเจน กรุณาตรวจสอบก่อนส่งซ้ำ',updated_at=datetime('now') WHERE id=?").bind(orderId).run();
  return {submitted:false,reason:"unknown"};
}

const OAUTH_CALLBACK = "https://creamyu.mywebapp.website/auth/provider/callback";
const SOCIAL_PROVIDERS = ["facebook","discord","line","x","tiktok","steam","roblox"];
function providerReady(env,provider) {
  if(provider==="facebook")return !!(env.FACEBOOK_APP_ID&&env.FACEBOOK_APP_SECRET);
  if(provider==="discord")return !!(env.DISCORD_CLIENT_ID&&env.DISCORD_CLIENT_SECRET);
  if(provider==="line")return !!(env.LINE_CHANNEL_ID&&env.LINE_CHANNEL_SECRET);
  if(provider==="x")return !!(env.X_CLIENT_ID&&env.X_CLIENT_SECRET);
  if(provider==="tiktok")return !!(env.TIKTOK_CLIENT_KEY&&env.TIKTOK_CLIENT_SECRET);
  if(provider==="steam")return true;
  if(provider==="roblox")return !!(env.ROBLOX_CLIENT_ID&&env.ROBLOX_CLIENT_SECRET);
  return false;
}
function providerStatus(env) {
  return SOCIAL_PROVIDERS.map(id=>({id,available:providerReady(env,id)}));
}
function base64Basic(value) {
  const bytes=enc.encode(value);let binary="";
  for(const byte of bytes)binary+=String.fromCharCode(byte);
  return btoa(binary);
}
function randomVerifier() { return randomToken().replace(/-/g,"A").slice(0,64); }
async function pkceChallenge(verifier) { return b64(await crypto.subtle.digest("SHA-256",enc.encode(verifier))); }
function oauthRedirectTarget(request,query) {
  const target=new URL("/signin",new URL(request.url));
  if(query)for(const [key,value] of Object.entries(query))target.searchParams.set(key,value);
  return target;
}
function oauthRedirect(request,location,cookie) {
  const headers=new Headers({"cache-control":"no-store","location":location});
  if(cookie)headers.append("set-cookie",cookie);
  return new Response(null,{status:302,headers});
}
async function oauthStart(request,env,provider,flow,acceptTerms) {
  if(!SOCIAL_PROVIDERS.includes(provider))throw new HttpError("ไม่รองรับแพลตฟอร์มนี้",404);
  if(!providerReady(env,provider))throw new HttpError("แพลตฟอร์มนี้ยังไม่ได้ตั้งค่า Client ID/Secret ใน Cloudflare",503);
  let user=null;
  if(flow==="link")user=await userRequired(request,env);
  else if(flow!=="login")throw new HttpError("รูปแบบการเชื่อมต่อไม่ถูกต้อง");
  const state=randomToken(),stateHash=await digest(state),nonce=randomToken();
  const verifier=["x","roblox"].includes(provider)?randomVerifier():null;
  const expiry=new Date(Date.now()+10*60*1000).toISOString().replace("T"," ").replace(/\.\d{3}Z$/,"");
  await env.DB.prepare("DELETE FROM oauth_transactions WHERE expires_at<=datetime('now')").run();
  await env.DB.prepare("INSERT INTO oauth_transactions(state_hash,provider,flow,user_id,code_verifier,nonce,accept_terms,expires_at) VALUES(?,?,?,?,?,?,?,?)")
    .bind(stateHash,provider,flow,user?.id||null,verifier,nonce,acceptTerms?1:0,expiry).run();
  const params=new URLSearchParams({response_type:"code",redirect_uri:OAUTH_CALLBACK,state});
  let endpoint="";
  if(provider==="facebook"){
    endpoint="https://www.facebook.com/v27.0/dialog/oauth";
    params.set("client_id",env.FACEBOOK_APP_ID);params.set("scope","public_profile,email");
  }else if(provider==="discord"){
    endpoint="https://discord.com/oauth2/authorize";
    params.set("client_id",env.DISCORD_CLIENT_ID);params.set("scope","identify email");
  }else if(provider==="line"){
    endpoint="https://access.line.me/oauth2/v2.1/authorize";
    params.set("client_id",env.LINE_CHANNEL_ID);params.set("scope","openid profile");params.set("nonce",nonce);
  }else if(provider==="x"){
    endpoint="https://x.com/i/oauth2/authorize";
    params.set("client_id",env.X_CLIENT_ID);params.set("scope","tweet.read users.read");params.set("code_challenge",await pkceChallenge(verifier));params.set("code_challenge_method","S256");
  }else if(provider==="tiktok"){
    endpoint="https://www.tiktok.com/v2/auth/authorize/";
    params.set("client_key",env.TIKTOK_CLIENT_KEY);params.set("scope","user.info.basic");
  }else if(provider==="steam"){
    endpoint="https://steamcommunity.com/openid/login";
    const steam=new URLSearchParams({
      "openid.ns":"http://specs.openid.net/auth/2.0",
      "openid.mode":"checkid_setup",
      "openid.return_to":OAUTH_CALLBACK+"?state="+encodeURIComponent(state),
      "openid.realm":"https://creamyu.mywebapp.website/",
      "openid.identity":"http://specs.openid.net/auth/2.0/identifier_select",
      "openid.claimed_id":"http://specs.openid.net/auth/2.0/identifier_select"
    });
    return endpoint+"?"+steam.toString();
  }else if(provider==="roblox"){
    endpoint="https://apis.roblox.com/oauth/v1/authorize";
    params.set("client_id",env.ROBLOX_CLIENT_ID);params.set("scope","openid profile");params.set("code_challenge",await pkceChallenge(verifier));params.set("code_challenge_method","S256");params.set("nonce",nonce);
  }
  return endpoint+"?"+params.toString();
}
async function formPost(url,values,authorization) {
  const headers={"content-type":"application/x-www-form-urlencoded"};
  if(authorization)headers.authorization=authorization;
  const response=await fetch(url,{method:"POST",headers,body:new URLSearchParams(values),signal:AbortSignal.timeout(15000)});
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw new HttpError("แพลตฟอร์มปฏิเสธการยืนยันตัวตน กรุณาตรวจสอบการตั้งค่าแอป",502);
  return data;
}
async function jsonGet(url,token,provider) {
  const response=await fetch(url,{headers:{authorization:"Bearer "+token},signal:AbortSignal.timeout(15000)});
  const data=await response.json().catch(()=>({}));
  if(!response.ok){
    if(provider==="x"){
      const detail=String(data.detail||(data.errors||[]).map(x=>x.detail||x.title||x.message).filter(Boolean).join("; ")||data.title||"").replace(/[\\r\\n]+/g," ").slice(0,240);
      console.error("creamyu_x_profile_fetch_failed",{httpStatus:response.status,type:data.type||null,detail});
      throw new HttpError("X ไม่อนุญาตให้อ่านข้อมูลโปรไฟล์ ("+response.status+")"+(detail?": "+detail:""),502);
    }
    throw new HttpError("ไม่สามารถอ่านข้อมูลโปรไฟล์จากแพลตฟอร์มได้",502);
  }
  return data;
}
function providerIdentity(provider,id,username,displayName,avatar,email,emailVerified) {
  id=String(id||"").trim();
  if(!id||id.length>255)throw new HttpError("แพลตฟอร์มไม่ส่งรหัสบัญชีผู้ใช้กลับมา",502);
  return {provider,id,username:String(username||displayName||"").slice(0,120),displayName:String(displayName||username||provider).slice(0,160),avatarUrl:/^https:\/\//i.test(String(avatar||""))?String(avatar).slice(0,1000):null,email:emailCheck(email),emailVerified:emailVerified===true||emailVerified==="true"};
}
async function exchangeProviderCode(env,provider,code,tx) {
  const id=tx.provider,redirect=OAUTH_CALLBACK;
  let token={},identity=null;
  if(id==="facebook"){
    const url=new URL("https://graph.facebook.com/v27.0/oauth/access_token");
    Object.entries({client_id:env.FACEBOOK_APP_ID,client_secret:env.FACEBOOK_APP_SECRET,redirect_uri:redirect,code}).forEach(([k,v])=>url.searchParams.set(k,v));
    const response=await fetch(url,{signal:AbortSignal.timeout(15000)});token=await response.json().catch(()=>({}));
    if(!response.ok||!token.access_token){
      const metaError=token.error||{};
      const detail=String(metaError.message||token.error_description||token.message||"").replace(/[\\r\\n]+/g," ").slice(0,220);
      console.error("creamyu_facebook_token_exchange_failed",{
        httpStatus:response.status,
        code:metaError.code||null,
        subcode:metaError.error_subcode||null,
        type:metaError.type||null,
        fbtraceId:metaError.fbtrace_id||null,
        detail
      });
      throw new HttpError(detail?"Facebook ปฏิเสธการแลก Token: "+detail:"Facebook ไม่ส่ง access token กลับมา กรุณาตรวจสอบ App ID, App Secret และ Redirect URI",502);
    }
    const profile=await jsonGet("https://graph.facebook.com/v27.0/me?fields=id,name,email,picture.type(large)&access_token="+encodeURIComponent(token.access_token),token.access_token);
    identity=providerIdentity(id,profile.id,profile.name,profile.name,profile.picture?.data?.url,profile.email,false);
  }else if(id==="discord"){
    token=await formPost("https://discord.com/api/oauth2/token",{client_id:env.DISCORD_CLIENT_ID,client_secret:env.DISCORD_CLIENT_SECRET,grant_type:"authorization_code",code,redirect_uri:redirect});
    const profile=await jsonGet("https://discord.com/api/users/@me",token.access_token);
    const avatar=profile.avatar?"https://cdn.discordapp.com/avatars/"+profile.id+"/"+profile.avatar+".png?size=256":null;
    identity=providerIdentity(id,profile.id,profile.username,profile.global_name||profile.username,avatar,profile.email,profile.verified===true);
  }else if(id==="line"){
    token=await formPost("https://api.line.me/oauth2/v2.1/token",{grant_type:"authorization_code",code,redirect_uri:redirect,client_id:env.LINE_CHANNEL_ID,client_secret:env.LINE_CHANNEL_SECRET});
    if(!token.access_token)throw new HttpError("LINE ไม่ส่ง access token กลับมา",502);
    let verified=null;
    if(token.id_token){
      const response=await fetch("https://api.line.me/oauth2/v2.1/verify",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:env.LINE_CHANNEL_ID,id_token:token.id_token,nonce:tx.nonce})});
      verified=await response.json().catch(()=>({}));
      if(!response.ok||!verified.sub||verified.nonce!==tx.nonce)throw new HttpError("LINE ID token ไม่ผ่านการตรวจสอบ",401);
    }
    const profile=await jsonGet("https://api.line.me/v2/profile",token.access_token);
    identity=providerIdentity(id,verified?.sub||profile.userId,profile.displayName,profile.displayName,profile.pictureUrl,verified?.email,verified?.email_verified==="true");
  }else if(id==="x"){
    const auth="Basic "+base64Basic(env.X_CLIENT_ID+":"+env.X_CLIENT_SECRET);
    token=await formPost("https://api.x.com/2/oauth2/token",{code,grant_type:"authorization_code",client_id:env.X_CLIENT_ID,redirect_uri:redirect,code_verifier:tx.code_verifier},auth);
    const profile=await jsonGet("https://api.x.com/2/users/me?user.fields=profile_image_url,name,username",token.access_token,"x");
    identity=providerIdentity(id,profile.data?.id,profile.data?.username,profile.data?.name,profile.data?.profile_image_url,null,false);
  }else if(id==="tiktok"){
    token=await formPost("https://open.tiktokapis.com/v2/oauth/token/",{client_key:env.TIKTOK_CLIENT_KEY,client_secret:env.TIKTOK_CLIENT_SECRET,code,grant_type:"authorization_code",redirect_uri:redirect});
    if(!token.access_token)throw new HttpError("TikTok ไม่ส่ง access token กลับมา",502);
    const profile=await jsonGet("https://open.tiktokapis.com/v2/user/info/?fields=open_id,display_name,avatar_url",token.access_token);
    identity=providerIdentity(id,profile.data?.user?.open_id,profile.data?.user?.display_name,profile.data?.user?.display_name,profile.data?.user?.avatar_url,null,false);
  }else if(id==="roblox"){
    token=await formPost("https://apis.roblox.com/oauth/v1/token",{client_id:env.ROBLOX_CLIENT_ID,client_secret:env.ROBLOX_CLIENT_SECRET,grant_type:"authorization_code",code,redirect_uri:redirect,code_verifier:tx.code_verifier});
    const profile=await jsonGet("https://apis.roblox.com/oauth/v1/userinfo",token.access_token);
    identity=providerIdentity(id,profile.sub,profile.preferred_username,profile.name||profile.nickname,profile.picture,profile.email,profile.email_verified===true||profile.email_verified==="true");
  }
  if(!identity)throw new HttpError("ไม่สามารถอ่านข้อมูลบัญชีจากแพลตฟอร์มนี้ได้",502);
  return identity;
}
async function finishProviderIdentity(request,env,tx,identity) {
  if(tx.flow==="link"){
    // The single-use OAuth transaction was created only after authentication and is bound to this user.
    // Use its user_id here so providers that return with cross-site POST (Apple form_post) can complete.
    const current=await env.DB.prepare("SELECT id FROM users WHERE id=?").bind(tx.user_id).first();
    if(!current)throw new HttpError("ไม่พบบัญชี CREAMYU สำหรับการเชื่อมต่อ",401);
    const existing=await env.DB.prepare("SELECT user_id FROM connected_accounts WHERE provider=? AND provider_user_id=?").bind(identity.provider,identity.id).first();
    if(existing&&existing.user_id!==current.id)throw new HttpError("บัญชีแพลตฟอร์มนี้ถูกผูกกับสมาชิกคนอื่นแล้ว",409);
    const own=await env.DB.prepare("SELECT provider_user_id FROM connected_accounts WHERE user_id=? AND provider=?").bind(current.id,identity.provider).first();
    if(own&&own.provider_user_id!==identity.id)throw new HttpError("คุณผูกบัญชีแพลตฟอร์มนี้ไว้แล้ว กรุณายกเลิกการผูกบัญชีเดิมก่อน",409);
    await env.DB.prepare("INSERT INTO connected_accounts(id,user_id,provider,provider_user_id,username,display_name,avatar_url) VALUES(?,?,?,?,?,?,?) ON CONFLICT(user_id,provider) DO UPDATE SET username=excluded.username,display_name=excluded.display_name,avatar_url=excluded.avatar_url,updated_at=datetime('now')")
      .bind(randomId(),current.id,identity.provider,identity.id,identity.username,identity.displayName,identity.avatarUrl).run();
    await audit(env,current.id,"account.provider.link","connected_account",identity.provider,{provider_user_id:identity.id});
    return oauthRedirect(request,"/account?connected="+encodeURIComponent(identity.provider));
  }
  if(tx.flow!=="login")throw new HttpError("ไม่รู้จักรูปแบบการยืนยันตัวตน",400);
  let linked=await env.DB.prepare("SELECT u.id,u.username,u.email,u.email_verified_at,u.role,u.agent_status,u.created_at FROM connected_accounts c JOIN users u ON u.id=c.user_id WHERE c.provider=? AND c.provider_user_id=?").bind(identity.provider,identity.id).first();
  if(!linked&&identity.provider==="google")linked=await env.DB.prepare("SELECT id,username,email,email_verified_at,role,agent_status,created_at FROM users WHERE google_sub=?").bind(identity.id).first();
  if(linked){
    await audit(env,linked.id,"auth.provider.login","connected_account",identity.provider);
    return createOAuthLoginRedirect(request,env,linked.id);
  }
  if(tx.accept_terms!==1)throw new HttpError("กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัวก่อนสร้างบัญชีใหม่",400);
  const email=identity.emailVerified?emailCheck(identity.email):null;
  if(email){
    const emailOwner=await env.DB.prepare("SELECT id FROM users WHERE email=? COLLATE NOCASE").bind(email).first();
    if(emailOwner)throw new HttpError("อีเมลนี้มีบัญชี CREAMYU อยู่แล้ว กรุณาเข้าสู่ระบบบัญชีเดิมแล้วผูกแพลตฟอร์มจากหน้า 'บัญชีของฉัน'",409);
  }
  const terms=await pageData(env,"terms"),privacy=await pageData(env,"privacy");
  const base=(identity.provider+"_"+identity.id.replace(/[^A-Za-z0-9]/g,"").slice(-12)).slice(0,24);
  let username=base||("user_"+randomToken().slice(0,8)),suffix=0;
  while(await env.DB.prepare("SELECT id FROM users WHERE username=? COLLATE NOCASE").bind(username).first()){
    suffix++;username=(base.slice(0,18)+"_"+suffix).slice(0,24);
    if(suffix>20)username="user_"+randomToken().slice(0,12);
  }
  const uid=await createUser(env,{username,email,termsVersion:terms?.version||"1.0",privacyVersion:privacy?.version||"1.0"});
  if(email)await env.DB.prepare("UPDATE users SET email_verified_at=datetime('now') WHERE id=?").bind(uid).run();
  await env.DB.prepare("INSERT INTO connected_accounts(id,user_id,provider,provider_user_id,username,display_name,avatar_url) VALUES(?,?,?,?,?,?,?)")
    .bind(randomId(),uid,identity.provider,identity.id,identity.username,identity.displayName,identity.avatarUrl).run();
  await audit(env,uid,"auth.provider.register","connected_account",identity.provider);
  return oauthRedirect(request,"/",await createSession(request,env,uid));
}
async function oauthCallback(request,env) {
  let returnPath="/signin";
  try{
    const url=new URL(request.url),params=request.method==="POST"?new URLSearchParams(await request.text()):url.searchParams;
    const state=String(params.get("state")||"");
    if(!state)throw new HttpError("ไม่พบ OAuth state",400);
    const tx=await env.DB.prepare("SELECT state_hash,provider,flow,user_id,code_verifier,nonce,accept_terms,expires_at FROM oauth_transactions WHERE state_hash=?").bind(await digest(state)).first();
    if(!tx)throw new HttpError("คำขอเข้าสู่ระบบหมดอายุหรือไม่ถูกต้อง กรุณาเริ่มใหม่",400);
    returnPath=tx.flow==="link"?"/account":"/signin";
    await env.DB.prepare("DELETE FROM oauth_transactions WHERE state_hash=?").bind(tx.state_hash).run();
    if(sqlTimeMs(tx.expires_at)<=Date.now())throw new HttpError("คำขอเข้าสู่ระบบหมดอายุ กรุณาลองใหม่",410);
    if(!SOCIAL_PROVIDERS.includes(tx.provider))throw new HttpError("ช่องทางเข้าสู่ระบบนี้ไม่รองรับแล้ว กรุณาเริ่มเข้าสู่ระบบด้วยช่องทางอื่น",400);
    const providerError=params.get("error");
    if(providerError)throw new HttpError("คุณยกเลิกหรือไม่อนุญาตให้เชื่อมต่อแพลตฟอร์ม",400);
    let identity;
    if(tx.provider==="steam"){
      const claimed=params.get("openid.claimed_id")||"",openidIdentity=params.get("openid.identity")||"",returnTo=params.get("openid.return_to")||"";
      const expected=new URL(OAUTH_CALLBACK);expected.searchParams.set("state",state);
      let returned=null;try{returned=new URL(returnTo)}catch{}
      const returnParams=returned?Array.from(returned.searchParams.entries()):[];
      const returnMatches=!!returned&&returned.protocol===expected.protocol&&returned.host===expected.host&&returned.pathname===expected.pathname&&returnParams.length===1&&returnParams[0][0]==="state"&&returnParams[0][1]===state&&!returned.hash;
      const signed=new Set(String(params.get("openid.signed")||"").split(",").map(x=>x.trim()).filter(Boolean));
      const requiredSigned=["op_endpoint","return_to","response_nonce","assoc_handle","claimed_id","identity"];
      const endpoint=params.get("openid.op_endpoint")||"";
      const responseNonce=params.get("openid.response_nonce")||"";
      const validClaimedId=/^https?:\/\/steamcommunity\.com\/openid\/id\/\d+$/.test(claimed);
      if(params.get("openid.ns")!=="http://specs.openid.net/auth/2.0"||params.get("openid.mode")!=="id_res"||!returnMatches||!validClaimedId||openidIdentity!==claimed||!["https://steamcommunity.com/openid/","https://steamcommunity.com/openid/login"].includes(endpoint)||requiredSigned.some(field=>!signed.has(field))||!responseNonce||responseNonce.length>255||!params.get("openid.assoc_handle")||!params.get("openid.sig"))
        throw new HttpError("Steam OpenID response ไม่ถูกต้อง",401);
      const verify=new URLSearchParams();
      for(const [key,value] of params.entries())if(key.startsWith("openid."))verify.set(key,value);
      verify.set("openid.mode","check_authentication");
      const check=await fetch("https://steamcommunity.com/openid/login",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:verify,signal:AbortSignal.timeout(15000)});
      const text=await check.text();
      if(!check.ok||!/\bis_valid:true\b/.test(text))throw new HttpError("Steam ไม่ยืนยันตัวตนของบัญชีนี้",401);
      const steamId=claimed.split("/").pop();
      identity=providerIdentity("steam",steamId,steamId,"Steam "+steamId,null,null,false);
    }else{
      const code=String(params.get("code")||"");
      if(!code)throw new HttpError("แพลตฟอร์มไม่ส่ง authorization code กลับมา",400);
      identity=await exchangeProviderCode(env,tx.provider,code,tx);
    }
    return await finishProviderIdentity(request,env,tx,identity);
  }catch(error){
    console.error("creamyu_oauth_callback_failed",error&&error.message?error.message:"unknown");
    const message=error instanceof HttpError?error.message:"การเชื่อมต่อแพลตฟอร์มไม่สำเร็จ กรุณาตรวจสอบการตั้งค่าแล้วลองใหม่";
    const target=new URL(returnPath,new URL(request.url).origin);
    target.searchParams.set("oauth_error",message);
    return oauthRedirect(request,target.toString());
  }
}



function lineLiffLoginPage(liffId) {
  const safeLiffId=JSON.stringify(String(liffId||""));
  return `<!doctype html>
<html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#fff7fc"><title>เข้าสู่ระบบด้วย LINE — CREAMYU</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:linear-gradient(145deg,#fff7fc,#f6efff);color:#30283a;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}.card{width:min(420px,100%);padding:32px 24px;border:1px solid #f0e7f1;border-radius:26px;background:#fff;box-shadow:0 18px 55px rgba(116,76,128,.10);text-align:center}.brand{display:flex;align-items:center;justify-content:center;gap:11px;font-size:25px;font-weight:800}.mark{width:48px;height:48px;border-radius:17px;display:grid;place-items:center;background:linear-gradient(145deg,#bd78a0,#a989c8);color:white;font-size:22px}.spinner{width:38px;height:38px;margin:26px auto 14px;border:4px solid #f4e8f1;border-top-color:#bd78a0;border-radius:50%;animation:spin .8s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}p{color:#887d91;margin:8px 0 0;font-size:14px;line-height:1.7}#error{display:none;margin-top:18px;padding:13px;border-radius:13px;background:#fff0f1;color:#ad5265;font-size:13px;overflow-wrap:anywhere}a{display:inline-block;margin-top:18px;color:#a45c9a}
</style><script src="https://static.line-scdn.net/liff/edge/2/sdk.js"></script></head>
<body><main class="card"><div class="brand"><span class="mark">✦</span><span>CREAMYU</span></div><div class="spinner" id="spinner"></div><h2 id="title">กำลังยืนยันบัญชี LINE</h2><p id="message">กรุณาเปิดแอป LINE และรอสักครู่ ระบบกำลังเชื่อมต่อบัญชีของคุณอย่างปลอดภัย</p><div id="error" role="alert"></div><a id="back" href="/signin" style="display:none">กลับไปหน้าเข้าสู่ระบบ</a></main>
<script>
(function(){
 "use strict";
 const LIFF_ID=${safeLiffId};
 const message=document.getElementById("message"),title=document.getElementById("title"),spinner=document.getElementById("spinner"),errorBox=document.getElementById("error"),back=document.getElementById("back");
 function fail(text){spinner.style.display="none";title.textContent="ไม่สามารถเข้าสู่ระบบด้วย LINE ได้";message.textContent="กรุณาตรวจสอบการตั้งค่า LINE หรือกลับไปลองใหม่อีกครั้ง";errorBox.textContent=text||"เกิดข้อผิดพลาด กรุณาลองใหม่";errorBox.style.display="block";back.style.display="inline-block"}
 async function run(){
   if(!window.liff)throw new Error("โหลดบริการ LINE ไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ต");
   await liff.init({liffId:LIFF_ID});
   const state=new URLSearchParams(location.search).get("state");
   if(!state)throw new Error("ไม่พบสถานะคำขอเข้าสู่ระบบ กรุณากลับไปเริ่มใหม่จากหน้า CREAMYU");
   if(!liff.isLoggedIn()){
     liff.login({redirectUri:location.origin+"/line-login/?state="+encodeURIComponent(state)});
     return;
   }
   const idToken=liff.getIDToken();
   if(!idToken)throw new Error("ไม่ได้รับ ID token จาก LINE กรุณาตรวจสอบว่า LIFF เปิดสิทธิ์ openid แล้ว");
   message.textContent="ตรวจสอบบัญชี LINE กับระบบ CREAMYU...";
   const response=await fetch("/api/auth/providers/line/liff/complete",{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json"},body:JSON.stringify({state,id_token:idToken})});   const data=await response.json().catch(()=>({}));
   if(!response.ok||data.success!==true)throw new Error(data.message||"ยืนยันบัญชี LINE ไม่สำเร็จ");
   location.replace(data.redirect_to||"/signin");
 }
 run().catch(error=>fail(error&&error.message?error.message:"เกิดข้อผิดพลาด กรุณาลองใหม่"));
})();
</script></body></html>`;
}

async function verifyGoogleCredential(env,credential) {
  if(!env.GOOGLE_CLIENT_ID)throw new HttpError("Google Sign-in ยังไม่ได้ตั้งค่า",503);
  if(!credential||String(credential).length>10000)throw new HttpError("ข้อมูลจาก Google ไม่ถูกต้อง");
  const verifyUrl=new URL("https://oauth2.googleapis.com/tokeninfo");verifyUrl.searchParams.set("id_token",String(credential));
  const response=await fetch(verifyUrl,{signal:AbortSignal.timeout(12000)});
  if(!response.ok)throw new HttpError("ไม่สามารถยืนยันบัญชี Google ได้",401);
  const t=await response.json();
  if(t.aud!==env.GOOGLE_CLIENT_ID||!["accounts.google.com","https://accounts.google.com"].includes(t.iss)||Number(t.exp||0)*1000<=Date.now()||t.email_verified!=="true"||!t.sub)
    throw new HttpError("บัญชี Google ไม่ผ่านการตรวจสอบ",401);
  return t;
}

const VAPID_PUBLIC_KEY = "BNtNmts8KpgNBk2Vm9LXaF6U4Q0-xgOsjuuY7DuFaOrQQ1lfNGo-deN06_62K6JQaMQswYVTxGj9bopXT_C27eo";
function bytesJoin(){const parts=Array.from(arguments),length=parts.reduce((n,x)=>n+x.length,0),out=new Uint8Array(length);let offset=0;for(const part of parts){out.set(part,offset);offset+=part.length;}return out;}
function allowedPushEndpoint(value){try{const u=new URL(value);return u.protocol==="https:"&&(u.hostname==="fcm.googleapis.com"||u.hostname==="updates.push.services.mozilla.com"||u.hostname==="web.push.apple.com"||u.hostname.endsWith(".notify.windows.com"));}catch{return false;}}
async function hkdfBits(ikm,salt,info,length){const key=await crypto.subtle.importKey("raw",ikm,{name:"HKDF"},false,["deriveBits"]);return new Uint8Array(await crypto.subtle.deriveBits({name:"HKDF",hash:"SHA-256",salt,info},key,length*8));}
async function vapidAuthorization(endpoint,env){
 const url=new URL(endpoint),pub=unb64(VAPID_PUBLIC_KEY),d=String(env.VAPID_PRIVATE_KEY||"");if(!d)throw new Error("VAPID private key is not configured");
 const jwk={kty:"EC",crv:"P-256",x:b64(pub.slice(1,33)),y:b64(pub.slice(33,65)),d,ext:true,key_ops:["sign"]};
 const key=await crypto.subtle.importKey("jwk",jwk,{name:"ECDSA",namedCurve:"P-256"},false,["sign"]);
 const head=b64(enc.encode(JSON.stringify({typ:"JWT",alg:"ES256"}))),claims=b64(enc.encode(JSON.stringify({aud:url.origin,exp:Math.floor(Date.now()/1000)+43200,sub:"mailto:"+String(env.GMAIL_SMTP_USER||"support@creamyu.mywebapp.website")}))),unsigned=head+"."+claims;
 const signature=await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},key,enc.encode(unsigned));return "vapid t="+unsigned+"."+b64(new Uint8Array(signature))+", k="+VAPID_PUBLIC_KEY;
}
async function sendWebPush(subscription,payload,env){
 const endpoint=String(subscription.endpoint||"");if(!allowedPushEndpoint(endpoint))throw new Error("Push endpoint host is not allowed");
 const userPublic=unb64(String(subscription.p256dh||"")),authSecret=unb64(String(subscription.auth||""));if(userPublic.length!==65||authSecret.length<16)throw new Error("Invalid push subscription keys");
 const serverKeys=await crypto.subtle.generateKey({name:"ECDH",namedCurve:"P-256"},true,["deriveBits"]),importedUser=await crypto.subtle.importKey("raw",userPublic,{name:"ECDH",namedCurve:"P-256"},false,[]);
 const shared=new Uint8Array(await crypto.subtle.deriveBits({name:"ECDH",public:importedUser},serverKeys.privateKey,256)),serverPublic=new Uint8Array(await crypto.subtle.exportKey("raw",serverKeys.publicKey));
 const info=bytesJoin(enc.encode("WebPush: info\u0000"),userPublic,serverPublic),ikm=await hkdfBits(shared,authSecret,info,32),salt=crypto.getRandomValues(new Uint8Array(16));
 const cek=await hkdfBits(ikm,salt,enc.encode("Content-Encoding: aes128gcm\u0000"),16),nonce=await hkdfBits(ikm,salt,enc.encode("Content-Encoding: nonce\u0000"),12),key=await crypto.subtle.importKey("raw",cek,{name:"AES-GCM"},false,["encrypt"]);
 const plain=bytesJoin(enc.encode(JSON.stringify(payload)),new Uint8Array([2])),cipher=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:nonce,tagLength:128},key,plain));
 const header=bytesJoin(salt,new Uint8Array([0,0,16,0]),new Uint8Array([serverPublic.length]),serverPublic);
 return await fetch(endpoint,{method:"POST",headers:{"Authorization":await vapidAuthorization(endpoint,env),"TTL":"86400","Urgency":"normal","Content-Encoding":"aes128gcm","Content-Type":"application/octet-stream"},body:bytesJoin(header,cipher)});
}
async function sendGmailHtml(env,to,subject,html,text){
 const from=emailCheck(env.GMAIL_SMTP_USER),password=String(env.GMAIL_APP_PASSWORD||"").replace(/\s+/g,"");if(!from||!password)throw new Error("Gmail SMTP is not configured");
 let socket,reader,writer;
 try{
  socket=connect({hostname:"smtp.gmail.com",port:465},{secureTransport:"on",allowHalfOpen:false});await socket.opened;reader=socket.readable.getReader();writer=socket.writable.getWriter();
  const session={reader,writer,decoder:new TextDecoder(),buffer:""},greeting=await smtpReadReply(session);if(greeting.code!==220)throw new Error("SMTP greeting failed");
  await smtpCommand(session,"EHLO creamyu.mywebapp.website",[250]);await smtpCommand(session,"AUTH LOGIN",[334]);await smtpCommand(session,smtpBase64(enc.encode(from)),[334]);await smtpCommand(session,smtpBase64(enc.encode(password)),[235]);await smtpCommand(session,"MAIL FROM:<"+from+">",[250]);await smtpCommand(session,"RCPT TO:<"+emailCheck(to)+">",[250,251]);await smtpCommand(session,"DATA",[354]);
  const boundary="----CREAMYU_"+randomId().replace(/-/g,""),encodeBody=value=>(smtpBase64(enc.encode(String(value||""))).match(/.{1,76}/g)||[""]).join("\r\n");
  const message=["From: CREAMYU <"+from+">","To: "+emailCheck(to),"Subject: =?UTF-8?B?"+smtpBase64(enc.encode(subject))+"?=","MIME-Version: 1.0","Content-Type: multipart/alternative; boundary=\""+boundary+"\"","Date: "+new Date().toUTCString(),"Message-ID: <"+randomId()+"@creamyu.mywebapp.website>","","--"+boundary,"Content-Type: text/plain; charset=UTF-8","Content-Transfer-Encoding: base64","",encodeBody(text),"--"+boundary,"Content-Type: text/html; charset=UTF-8","Content-Transfer-Encoding: base64","",encodeBody(html),"--"+boundary+"--",""].join("\r\n").replace(/\r\n\./g,"\r\n..");
  await writer.write(enc.encode(message+"\r\n.\r\n"));const sent=await smtpReadReply(session);if(sent.code!==250)throw new Error("SMTP message rejected");await smtpCommand(session,"QUIT",[221]);
 }finally{try{if(reader)reader.releaseLock()}catch{}try{if(writer)writer.releaseLock()}catch{}try{if(socket)await socket.close()}catch{}}
}

function brandLogoUploadPage(){
 return `<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#fff7fc"><title>เปลี่ยนโลโก้ CREAMYU</title>
<style>
*{box-sizing:border-box}body{margin:0;padding:24px;background:#fff8fc;color:#30283a;font-family:Arial,Tahoma,sans-serif}.wrap{max-width:560px;margin:36px auto}.card{background:#fff;border:1px solid #f0e7f1;border-radius:24px;padding:26px;box-shadow:0 18px 55px rgba(116,76,128,.10)}.brand{display:flex;align-items:center;justify-content:center;gap:12px;font-size:24px;font-weight:800;margin-bottom:24px}.mark{width:44px;height:44px;border-radius:14px;background:#b97794;color:white;display:grid;place-items:center}.hint{color:#897f91;font-size:14px;line-height:1.7}.preview{width:190px;height:190px;object-fit:cover;border-radius:24px;border:1px solid #eee0e8;display:block;margin:20px auto;background:#fff5f9}.field{display:grid;gap:8px;margin:18px 0}.field label{font-weight:700;font-size:13px}.field input{width:100%;padding:13px;border:1px solid #e9dfe7;border-radius:12px;background:#fff}.btn{width:100%;border:0;border-radius:13px;padding:14px;background:#b97794;color:#fff;font-weight:700;font-size:15px}.btn:disabled{opacity:.5}.status{margin-top:15px;padding:12px;border-radius:12px;background:#f9f0f4;color:#7b5369;font-size:13px;line-height:1.6;display:none}.status.show{display:block}.back{display:block;text-align:center;color:#a45d83;margin-top:18px}
</style></head><body><main class="wrap"><section class="card"><div class="brand"><span class="mark">✦</span><span>CREAMYU</span></div><h1 style="font-size:22px;margin:0 0 8px">เปลี่ยนโลโก้ระบบ</h1><p class="hint">อัปโหลดโลโก้เพียงครั้งเดียว ระบบจะอัปเดตโลโก้เว็บไซต์ อีเมล Web Push และสร้างไอคอนแอปสำหรับ Android / iPhone ให้โดยอัตโนมัติ</p>
<img id="preview" class="preview" src="/brand/creamyu-logo.jpg?v=4" alt="โลโก้ CREAMYU">
<form id="form"><div class="field"><label for="logo">เลือกไฟล์โลโก้ (JPG)</label><input id="logo" type="file" accept="image/jpeg,.jpg,.jpeg" required></div><button id="submit" class="btn" type="submit">บันทึกโลโก้ใหม่</button></form><div id="status" class="status" role="status"></div><a class="back" href="/admin">กลับไปหน้าจัดการระบบ</a></section></main>
<script>
const input=document.getElementById("logo"),preview=document.getElementById("preview"),form=document.getElementById("form"),button=document.getElementById("submit"),statusBox=document.getElementById("status");
let previewUrl="";
async function makeIconBlob(bitmap,size){const canvas=document.createElement("canvas");canvas.width=size;canvas.height=size;const context=canvas.getContext("2d");if(!context)throw new Error("ไม่สามารถสร้างไฟล์ไอคอนได้");context.fillStyle="#fff7fc";context.fillRect(0,0,size,size);const scale=Math.min(size*.86/bitmap.width,size*.86/bitmap.height),width=bitmap.width*scale,height=bitmap.height*scale;context.drawImage(bitmap,(size-width)/2,(size-height)/2,width,height);return await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error("สร้างไฟล์ไอคอนไม่สำเร็จ")),"image/jpeg",.92));}
input.addEventListener("change",()=>{const f=input.files&&input.files[0];if(!f)return;if(f.type!=="image/jpeg"){statusBox.textContent="กรุณาเลือกไฟล์ JPG ที่ดาวน์โหลดจากหน้านี้";statusBox.className="status show";input.value="";return;}if(f.size>5*1024*1024){statusBox.textContent="ไฟล์ต้องมีขนาดไม่เกิน 5 MB";statusBox.className="status show";input.value="";return;}if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=URL.createObjectURL(f);preview.src=previewUrl;statusBox.className="status";});
form.addEventListener("submit",async event=>{event.preventDefault();const f=input.files&&input.files[0];if(!f){statusBox.textContent="กรุณาเลือกไฟล์โลโก้ก่อน";statusBox.className="status show";return;}button.disabled=true;button.textContent="กำลังสร้างไอคอน...";statusBox.className="status";let bitmap=null;
try{bitmap=await createImageBitmap(f);const data=new FormData();data.append("file",f);for(const [name,size] of [["icon192",192],["icon512",512],["apple180",180],["favicon32",32]])data.append(name,await makeIconBlob(bitmap,size),name+".jpg");const response=await fetch("/api/admin/brand-logo",{method:"POST",body:data,credentials:"same-origin"});const result=await response.json().catch(()=>({}));if(!response.ok||!result.success)throw new Error(result.message||"อัปโหลดไม่สำเร็จ");preview.src="/brand/creamyu-logo.jpg?v=4&refresh="+Date.now();statusBox.textContent="เปลี่ยนโลโก้และสร้างไอคอนแอปขนาด 192, 512, 180 และ 32 พิกเซลเรียบร้อยแล้ว";statusBox.className="status show";input.value="";}catch(error){statusBox.textContent=error.message||"อัปโหลดไม่สำเร็จ";statusBox.className="status show";}finally{if(bitmap)bitmap.close();button.disabled=false;button.textContent="บันทึกโลโก้ใหม่";}});
fetch("/api/auth/me",{credentials:"same-origin"}).then(r=>r.json()).then(d=>{if(!d.user){statusBox.textContent="กรุณาเข้าสู่ระบบบัญชีผู้ดูแลก่อนอัปโหลด";statusBox.className="status show";button.disabled=true;}else if(d.user.role!=="admin"){statusBox.textContent="หน้านี้สำหรับผู้ดูแลระบบเท่านั้น";statusBox.className="status show";button.disabled=true;}}).catch(()=>{});
</script></body></html>`;
}
function adminCreatePage(){
 return `<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#fff7fc"><title>เพิ่มผู้ดูแลระบบ | CREAMYU</title>
<style>
*{box-sizing:border-box}body{margin:0;padding:22px;background:#fff8fc;color:#30283a;font-family:Arial,Tahoma,sans-serif}.wrap{max-width:560px;margin:28px auto}.card{background:#fff;border:1px solid #f0e7f1;border-radius:24px;padding:26px;box-shadow:0 18px 55px rgba(116,76,128,.10)}.brand{display:flex;align-items:center;justify-content:center;gap:11px;font-size:23px;font-weight:800;margin-bottom:22px}.brand img{width:42px;height:42px;object-fit:cover;border-radius:14px}.eyebrow{text-align:center;color:#b477a6;font-size:11px;letter-spacing:1.2px;font-weight:700}.title{text-align:center;font-size:23px;margin:6px 0}.desc{text-align:center;color:#897f91;font-size:13px;line-height:1.75;margin:0 0 18px}.notice{border:1px solid #f1d8e8;background:#fff6fb;color:#895b7d;border-radius:13px;padding:12px 14px;font-size:12px;line-height:1.7;margin:18px 0}.field{display:grid;gap:8px;margin:17px 0}.field label{font-weight:700;font-size:13px}.field input{width:100%;padding:13px;border:1px solid #e9dfe7;border-radius:12px;background:#fff;color:#30283a;font:inherit;outline:none}.field input:focus{border-color:#c786ad;box-shadow:0 0 0 3px #f9eaf3}.input-wrap{display:flex;position:relative}.input-wrap input{padding-right:48px}.eye{position:absolute;right:7px;top:7px;width:36px;height:36px;border:0;background:transparent;color:#897f91;border-radius:9px;cursor:pointer}.strength{height:6px;background:#f2eaf0;border-radius:20px;overflow:hidden}.strength span{display:block;width:8%;height:100%;background:#e77d91;transition:.2s}.strength-label,.help,.match{font-size:11px;color:#897f91;line-height:1.6}.match{min-height:16px}.terms{display:flex;align-items:flex-start;gap:9px;color:#716678;font-size:12px;line-height:1.7;margin:18px 0}.terms input{margin-top:4px;accent-color:#b97794}.terms a{color:#a45d83;text-decoration:underline}.btn{width:100%;border:0;border-radius:13px;padding:14px;background:linear-gradient(110deg,#d87eac,#9979d0);color:#fff;font-weight:700;font-size:15px;cursor:pointer}.btn:disabled{opacity:.55;cursor:wait}.status{display:none;margin-top:15px;padding:12px;border-radius:12px;background:#f9f0f4;color:#7b5369;font-size:13px;line-height:1.7;white-space:pre-wrap}.status.show{display:block}.back{display:block;text-align:center;color:#a45d83;margin-top:18px;font-size:13px;text-decoration:none}.small{text-align:center;color:#a49aa9;font-size:11px;margin-top:16px}
</style></head><body><main class="wrap"><section class="card"><div class="brand"><img src="/brand/creamyu-logo.jpg?v=4" alt="CREAMYU"><span>CREAMYU</span></div><div class="eyebrow">ADMINISTRATION</div><h1 class="title">เพิ่มผู้ดูแลระบบ</h1><p class="desc">สร้างบัญชีผู้ดูแลระบบเพิ่มเติม ด้วยแบบฟอร์มเดียวกับการสมัครสมาชิก</p>
<div class="notice">บัญชีที่สร้างจากหน้านี้จะได้รับสิทธิ์ผู้ดูแลระบบเต็มรูปแบบ สามารถเข้าถึงและจัดการข้อมูลหลังบ้านของ CREAMYU ได้</div>
<form id="admin-create-form" novalidate>
<div class="field"><label for="admin-username">ชื่อผู้ใช้</label><input id="admin-username" name="username" required minlength="3" maxlength="24" pattern="[A-Za-z0-9_.-]+" autocomplete="username" placeholder="3–24 ตัวอักษร ภาษาอังกฤษหรือตัวเลข"><span class="help">ใช้ตัวอักษรภาษาอังกฤษ ตัวเลข จุด ขีดกลาง หรือขีดล่าง</span></div>
<div class="field"><label for="admin-password">รหัสผ่าน</label><div class="input-wrap"><input id="admin-password" name="password" type="password" required minlength="8" maxlength="128" autocomplete="new-password" placeholder="ตั้งรหัสผ่านอย่างน้อย 8 ตัวอักษร" oninput="checkAdminPassword()"><button class="eye" type="button" onclick="toggleAdminEye('admin-password',this)" aria-label="แสดงรหัสผ่าน"><i class="fa-regular fa-eye"></i></button></div><div class="strength"><span id="admin-strength-bar"></span></div><div class="strength-label" id="admin-strength-label">ระดับความปลอดภัยของรหัสผ่าน: ยังไม่ได้กรอก</div><span class="help">ต้องมีอย่างน้อย 8 ตัวอักษร พร้อมตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ และตัวเลข</span></div>
<div class="field"><label for="admin-confirm">ยืนยันรหัสผ่าน</label><div class="input-wrap"><input id="admin-confirm" name="confirm" type="password" required autocomplete="new-password" placeholder="กรอกรหัสผ่านอีกครั้ง" oninput="checkAdminConfirm()"><button class="eye" type="button" onclick="toggleAdminEye('admin-confirm',this)" aria-label="แสดงรหัสผ่าน"><i class="fa-regular fa-eye"></i></button></div><div id="admin-confirm-msg" class="match"></div></div>
<div class="field"><label for="admin-email">อีเมล <span style="font-weight:400;color:#a89eac">(ไม่บังคับ)</span></label><input id="admin-email" name="email" type="email" maxlength="254" autocomplete="email" placeholder="name@example.com"></div>
<label class="terms"><input type="checkbox" id="admin-accept" required><span>ฉันได้อ่านและยอมรับ <a href="/terms">เงื่อนไขการให้บริการ</a> และ <a href="/privacy">นโยบายความเป็นส่วนตัว</a></span></label>
<button id="admin-create-submit" class="btn" type="submit">สร้างบัญชีผู้ดูแลระบบ</button></form>
<div id="admin-create-status" class="status" role="status" aria-live="polite"></div>
<a class="back" href="/admin">กลับไปหน้าจัดการร้านค้า</a><div class="small">การสร้างบัญชีนี้จะถูกบันทึกในประวัติการดำเนินการของระบบ</div></section></main>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
<script>
const adminForm=document.getElementById("admin-create-form"),adminStatus=document.getElementById("admin-create-status"),adminSubmit=document.getElementById("admin-create-submit");
function toggleAdminEye(id,button){const field=document.getElementById(id);field.type=field.type==="password"?"text":"password";button.innerHTML=field.type==="password"?'<i class="fa-regular fa-eye"></i>':'<i class="fa-regular fa-eye-slash"></i>';}
function checkAdminPassword(){const password=document.getElementById("admin-password").value;let score=0;if(password.length>=8)score++;if(/[a-z]/.test(password)&&/[A-Z]/.test(password))score++;if(/[0-9]/.test(password))score++;if(/[^A-Za-z0-9]/.test(password))score++;const labels=["อ่อนมาก","อ่อน","ปานกลาง","ดี","แข็งแรง"],widths=["8%","25%","50%","75%","100%"];const bar=document.getElementById("admin-strength-bar");bar.style.width=widths[score];bar.style.background=score<2?"#e77d91":score<4?"#e5b05e":"#77bd91";document.getElementById("admin-strength-label").textContent="ระดับความปลอดภัยของรหัสผ่าน: "+(password?labels[score]:"ยังไม่ได้กรอก");checkAdminConfirm();}
function checkAdminConfirm(){const password=document.getElementById("admin-password").value,confirm=document.getElementById("admin-confirm").value,msg=document.getElementById("admin-confirm-msg");if(!confirm){msg.textContent="";return}msg.textContent=password===confirm?"รหัสผ่านตรงกัน":"รหัสผ่านไม่ตรงกัน";msg.style.color=password===confirm?"#4f9b6d":"#c45b72";}
adminForm.addEventListener("submit",async event=>{event.preventDefault();const data=new FormData(adminForm),username=String(data.get("username")||"").trim(),password=String(data.get("password")||""),confirm=String(data.get("confirm")||""),email=String(data.get("email")||"").trim();if(!/^[A-Za-z0-9_.-]{3,24}$/.test(username)){adminStatus.textContent="ชื่อผู้ใช้ต้องมี 3–24 ตัวอักษร และใช้ภาษาอังกฤษ ตัวเลข . _ - เท่านั้น";adminStatus.className="status show";return}if(password.length<8||password.length>128||!/[a-z]/.test(password)||!/[A-Z]/.test(password)||!/[0-9]/.test(password)){adminStatus.textContent="รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร และมีตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ และตัวเลข";adminStatus.className="status show";return}if(password!==confirm){adminStatus.textContent="รหัสผ่านและการยืนยันไม่ตรงกัน";adminStatus.className="status show";return}if(!document.getElementById("admin-accept").checked){adminStatus.textContent="กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัว";adminStatus.className="status show";return}adminSubmit.disabled=true;adminSubmit.textContent="กำลังสร้างบัญชี...";adminStatus.className="status";try{const response=await fetch("/api/admin/users/admin",{method:"POST",headers:{"content-type":"application/json"},credentials:"same-origin",body:JSON.stringify({username,password,confirm,email,accept_terms:true,accept_privacy:true})});const result=await response.json().catch(()=>({}));if(!response.ok||!result.success)throw new Error(result.message||"ไม่สามารถสร้างบัญชีได้");document.querySelector(".card").innerHTML='<div class="brand"><img src="/brand/creamyu-logo.jpg?v=4" alt="CREAMYU"><span>CREAMYU</span></div><div class="eyebrow">LINK USED</div><h1 class="title">สร้างบัญชีแอดมินสำเร็จ</h1><p class="desc">บัญชีผู้ดูแลระบบถูกสร้างเรียบร้อยแล้ว ลิงก์นี้ถูกใช้งานและปิดถาวร ไม่สามารถเปิดเพื่อสร้างบัญชีซ้ำได้</p><div class="notice">ให้ผู้ดูแลคนใหม่เข้าสู่ระบบด้วยชื่อผู้ใช้และรหัสผ่านที่ตั้งไว้</div><a class="btn" style="display:block;text-align:center;text-decoration:none" href="/admin">กลับไปหน้าจัดการร้านค้า</a>';}catch(error){adminStatus.textContent=error.message||"เกิดข้อผิดพลาด กรุณาลองใหม่";adminStatus.className="status show";}finally{adminSubmit.disabled=false;adminSubmit.textContent="สร้างบัญชีผู้ดูแลระบบ";}});
</script></body></html>`;
}
function emailHtml(n){
 const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const title=esc(n.title),message=esc(n.message).replace(/\r?\n/g,"<br>"),image=n.image_url?'<img src="'+esc(new URL(n.image_url,"https://creamyu.mywebapp.website").href)+'" alt="'+title+'" style="display:block;width:100%;max-width:560px;height:auto;border-radius:14px;margin:0 auto 22px">':"",link=new URL(n.link_url||"/","https://creamyu.mywebapp.website").href;
 return '<!doctype html><html lang="th"><head><meta charset="utf-8"></head><body style="margin:0;padding:24px 10px;background:#fff7fc;font-family:Arial,Tahoma,sans-serif;color:#30283a"><div style="max-width:620px;margin:0 auto;background:#fff;border:1px solid #f0e7f1;border-radius:22px;overflow:hidden"><div style="padding:24px;background:#fff0f8;text-align:center"><img src="https://creamyu.mywebapp.website/brand/creamyu-logo.jpg?v=4" width="76" height="76" alt="CREAMYU" style="display:block;margin:0 auto 10px;border-radius:19px"><div style="font-size:22px;font-weight:700">CREAMYU</div><div style="font-size:12px;color:#897f91;margin-top:4px">ข่าวสารและการแจ้งเตือนจากร้านค้า</div></div><div style="padding:28px 26px"><div style="font-size:12px;font-weight:700;color:#b45f9f;letter-spacing:1px;margin-bottom:8px">แจ้งเตือนจาก CREAMYU</div><h1 style="font-size:22px;line-height:1.4;margin:0 0 18px">'+title+'</h1>'+image+'<div style="font-size:15px;line-height:1.9;color:#65596d">'+message+'</div><div style="text-align:center;margin:28px 0 8px"><a href="'+esc(link)+'" style="display:inline-block;padding:13px 24px;border-radius:13px;background:#b66f98;color:#fff;text-decoration:none;font-weight:700">'+(n.category==="post"?"ดูโพสต์":n.category==="review"?"เขียนรีวิวคำสั่งซื้อ":"เปิด CREAMYU")+'</a></div><p style="font-size:11px;color:#a49aa9;line-height:1.7;margin:23px 0 0">คุณได้รับอีเมลนี้เนื่องจากเป็นสมาชิกหรือผู้ใช้บริการ CREAMYU</p></div><div style="padding:17px;background:#fffafd;border-top:1px solid #f0e7f1;text-align:center;font-size:11px;color:#897f91">© '+new Date().getFullYear()+' CREAMYU · เติมเกมง่าย ๆ ในสไตล์ที่เป็นคุณ</div></div></body></html>';
}
async function dispatchNotification(env,id){
 const n=await env.DB.prepare("SELECT * FROM notifications WHERE id=?").bind(id).first();if(!n)return;
 const absolute=value=>value?new URL(value,"https://creamyu.mywebapp.website").href:"";
 const normalizedPushMessage=String(n.message||"").replace(/\s+/g," ").trim(),pushCharacters=Array.from(normalizedPushMessage);
 const pushMessage=n.category==="post"&&pushCharacters.length>120?pushCharacters.slice(0,117).join("")+"...":n.message;
 if(Number(n.send_push)===1){
  const rows=await env.DB.prepare("SELECT id,endpoint,p256dh,auth FROM push_subscriptions WHERE (? IS NULL OR user_id=?)").bind(n.user_id,n.user_id).all(),payload={title:n.title,body:pushMessage,icon:"https://creamyu.mywebapp.website/app-icons/creamyu-192.jpg?v=5",badge:"https://creamyu.mywebapp.website/app-icons/creamyu-notification-badge.png?v=1",image:n.image_url?absolute(n.image_url):undefined,tag:"creamyu-"+n.id,data:{url:n.link_url||"/"}},list=rows.results||[];
  for(let i=0;i<list.length;i+=8)await Promise.all(list.slice(i,i+8).map(async sub=>{try{const response=await sendWebPush(sub,payload,env);if(response.status===404||response.status===410)await env.DB.prepare("DELETE FROM push_subscriptions WHERE id=?").bind(sub.id).run();else if(!response.ok)console.error("creamyu_push_delivery_failed",response.status);}catch(error){console.error("creamyu_push_delivery_failed",error&&error.message?error.message:"unknown");}}));
  await env.DB.prepare("UPDATE notifications SET push_sent_at=datetime('now') WHERE id=?").bind(id).run();
 }
 if(Number(n.send_email)===1){
  const rows=n.user_id?await env.DB.prepare("SELECT email FROM users WHERE id=? AND email IS NOT NULL AND email_verified_at IS NOT NULL").bind(n.user_id).all():await env.DB.prepare("SELECT email FROM users WHERE email IS NOT NULL AND email_verified_at IS NOT NULL ORDER BY id").all();
  const recipients=rows.results||[],html=emailHtml(n),textBody=n.title+"\n\n"+n.message+"\n\nเปิด CREAMYU: "+absolute(n.link_url||"/");
  for(let i=0;i<recipients.length;i+=5)await Promise.all(recipients.slice(i,i+5).map(async user=>{try{await sendGmailHtml(env,user.email,"CREAMYU: "+n.title,html,textBody);}catch(error){console.error("creamyu_notification_email_failed",error&&error.message?error.message:"unknown");}}));
  await env.DB.prepare("UPDATE notifications SET email_sent_at=datetime('now') WHERE id=?").bind(id).run();
 }
}
async function createUserNotification(env,userId,values,ctx,channels){
 const v=values||{},c=channels||{},id=randomId();
 await env.DB.prepare("INSERT INTO notifications(id,user_id,title,message,image_url,link_url,category,send_push,send_email) VALUES(?,?,?,?,?,?,?,?,?)").bind(id,userId,String(v.title||"แจ้งเตือนจาก CREAMYU").slice(0,160),String(v.message||"").slice(0,3000),v.image_url||null,v.link_url||"/",String(v.category||"system").slice(0,40),c.push===false?0:1,c.email===false?0:1).run();
 const task=dispatchNotification(env,id).catch(error=>console.error("creamyu_notification_dispatch_failed",error&&error.message?error.message:"unknown"));
 if(ctx&&typeof ctx.waitUntil==="function")ctx.waitUntil(task);else await task;return id;
}


function wheelBangkokDateTime(date=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(date).filter(x=>x.type!=="literal").map(x=>[x.type,x.value]));
 return parts.year+"-"+parts.month+"-"+parts.day+" "+parts.hour+":"+parts.minute+":"+parts.second;
}
function wheelBangkokDateKey(date=new Date()){return wheelBangkokDateTime(date).slice(0,10)}
function wheelSqlUtc(date=new Date()){return date.toISOString().replace("T"," ").replace(/\.\d{3}Z$/,"")}
function wheelParseUtc(value){
 if(!value)return new Date();
 const raw=String(value).trim();
 const parsed=new Date(raw.includes("T")?raw:raw.replace(" ","T")+"Z");
 return Number.isFinite(parsed.getTime())?parsed:new Date();
}
function wheelCampaignOpen(campaign,when=new Date()){
 if(!campaign||Number(campaign.active)!==1)return false;
 const local=wheelBangkokDateTime(when);
 return local>=String(campaign.starts_at||"")&&local<String(campaign.ends_at||"");
}
function wheelBangkokInputToUtc(value){
 const raw=String(value||"").trim();
 if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(raw))throw new HttpError("กรุณากำหนดวันหมดอายุให้ถูกต้อง");
 const date=new Date(raw+":00+07:00");
 if(!Number.isFinite(date.getTime()))throw new HttpError("วันหมดอายุไม่ถูกต้อง");
 return wheelSqlUtc(date);
}
function wheelNormalizeLocalDateTime(value){
 const raw=String(value||"").trim().replace("T"," ");
 if(!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}(?::\d{2})?$/.test(raw))throw new HttpError("กรุณากำหนดวันและเวลาให้ถูกต้อง");
 return raw.length===16?raw+":00":raw;
}
function wheelSecureRandomInt(maxExclusive){
 if(!Number.isSafeInteger(maxExclusive)||maxExclusive<1||maxExclusive>0x100000000)throw new Error("invalid_random_range");
 const range=0x100000000,limit=range-(range%maxExclusive),buffer=new Uint32Array(1);
 let value=0;
 do{crypto.getRandomValues(buffer);value=buffer[0]}while(value>=limit);
 return value%maxExclusive;
}
async function grantWheelTopupCredit(env,orderId){
 const order=await env.DB.prepare("SELECT id,user_id,completed_at FROM orders WHERE id=? AND order_status='completed' AND fulfillment_status='completed'").bind(orderId).first();
 if(!order||!order.completed_at)return false;
 const campaign=await env.DB.prepare("SELECT * FROM wheel_campaigns WHERE id='new-year-2026'").first();
 const completedAt=wheelParseUtc(order.completed_at),localTime=wheelBangkokDateTime(completedAt),creditDate=localTime.slice(0,10);
 if(!wheelCampaignOpen(campaign,completedAt)||Number(campaign.daily_topup_limit||0)<1)return false;
 const existing=await env.DB.prepare("SELECT id FROM wheel_spin_credits WHERE earning_order_id=? LIMIT 1").bind(order.id).first();
 if(existing)return false;
 const slot=await env.DB.prepare("SELECT COUNT(*) AS total FROM wheel_spin_credits WHERE campaign_id=? AND user_id=? AND credit_type='topup' AND credit_date=?").bind(campaign.id,order.user_id,creditDate).first();
 const nextSlot=Number(slot?.total||0)+1,limit=Math.max(0,Math.min(10,Number(campaign.daily_topup_limit)||0));
 if(nextSlot>limit)return false;
 const result=await env.DB.prepare("INSERT OR IGNORE INTO wheel_spin_credits(id,campaign_id,user_id,credit_type,credit_date,slot_index,earning_order_id,status) SELECT ?,?,?, 'topup',?,?,?,'available' WHERE (SELECT COUNT(*) FROM wheel_spin_credits WHERE campaign_id=? AND user_id=? AND credit_type='topup' AND credit_date=?)<?")
  .bind(randomId(),campaign.id,order.user_id,creditDate,nextSlot,order.id,campaign.id,order.user_id,creditDate,limit).run();
 if(result.meta.changes){
  await audit(env,order.user_id,"wheel.credit.earned","wheel_spin_credit",order.id,{credit_type:"topup",credit_date:creditDate});
  return true;
 }
 return false;
}
async function notifyOrderReviewReady(env,orderId,ctx){
  const order=await env.DB.prepare("SELECT id,user_id,order_no,game_name_snapshot,package_name_snapshot FROM orders WHERE id=? AND order_status='completed'").bind(orderId).first();
  if(!order)return false;
  await grantWheelTopupCredit(env,orderId);
  await env.DB.prepare("INSERT OR IGNORE INTO order_review_prompts(order_id,user_id,status) VALUES(?,?,'pending')").bind(order.id,order.user_id).run();
  const claim=await env.DB.prepare("UPDATE order_review_prompts SET notified_at='dispatching',updated_at=datetime('now') WHERE order_id=? AND status='pending' AND notified_at IS NULL RETURNING order_id").bind(order.id).first();
  if(!claim)return false;
  try{
    const product=[order.game_name_snapshot,order.package_name_snapshot].filter(Boolean).join(' · ');
    await createUserNotification(env,order.user_id,{
      title:"คำสั่งซื้อ "+order.order_no+" สำเร็จแล้ว",
      message:"คำสั่งซื้อ "+order.order_no+" ของคุณสำเร็จแล้ว"+(product?" · รายการ "+product:"")+" รีวิวคำสั่งซื้อตอนนี้เลย",
      link_url:"/?review_order="+encodeURIComponent(order.id),category:"review"
    },ctx,{push:true,email:true});
    await env.DB.prepare("UPDATE order_review_prompts SET notified_at=datetime('now'),updated_at=datetime('now') WHERE order_id=? AND notified_at='dispatching'").bind(order.id).run();
    return true;
  }catch(error){
    await env.DB.prepare("UPDATE order_review_prompts SET notified_at=NULL,updated_at=datetime('now') WHERE order_id=? AND notified_at='dispatching'").bind(order.id).run();
    throw error;
  }
}
async function dispatchAdminAlert(env,alert){
 const exclude=String(alert.exclude_user_id||"")||null;
 const [adminRows,pushRows]=await Promise.all([
  env.DB.prepare("SELECT id,email FROM users WHERE role='admin' AND email IS NOT NULL AND email<>'' AND email_verified_at IS NOT NULL AND (? IS NULL OR id<>?) ORDER BY is_owner DESC,id").bind(exclude,exclude).all(),
  env.DB.prepare("SELECT ps.id,ps.endpoint,ps.p256dh,ps.auth FROM push_subscriptions ps JOIN users u ON u.id=ps.user_id WHERE u.role='admin' AND (? IS NULL OR u.id<>?) ORDER BY ps.updated_at DESC").bind(exclude,exclude).all()
 ]);
 const link=String(alert.link_url||"/admin"),body=String(alert.message||"").replace(/\s+/g," ").trim();
 const payload={
  title:String(alert.title||"แจ้งเตือนจาก CREAMYU"),
  body:Array.from(body).slice(0,240).join(""),
  icon:"https://creamyu.mywebapp.website/app-icons/creamyu-192.jpg?v=5",
  badge:"https://creamyu.mywebapp.website/app-icons/creamyu-notification-badge.png?v=1",
  tag:"creamyu-admin-"+String(alert.id||randomId()),
  data:{url:link}
 };
 const subscriptions=pushRows.results||[];
 for(let i=0;i<subscriptions.length;i+=8){
  await Promise.all(subscriptions.slice(i,i+8).map(async sub=>{
   try{
    const response=await sendWebPush(sub,payload,env);
    if(response.status===404||response.status===410)await env.DB.prepare("DELETE FROM push_subscriptions WHERE id=?").bind(sub.id).run();
    else if(!response.ok)console.error("creamyu_admin_push_delivery_failed",response.status);
   }catch(error){console.error("creamyu_admin_push_delivery_failed",error&&error.message?error.message:"unknown");}
  }));
 }
 const recipients=adminRows.results||[],emailNotice={title:payload.title,message:String(alert.message||""),image_url:alert.image_url||null,link_url:link,category:"admin_alert"},html=emailHtml(emailNotice),textBody=payload.title+"\n\n"+String(alert.message||"")+"\n\nเปิดระบบหลังบ้าน CREAMYU: "+new URL(link,"https://creamyu.mywebapp.website").href;
 for(let i=0;i<recipients.length;i+=5){
  await Promise.all(recipients.slice(i,i+5).map(async admin=>{
   try{await sendGmailHtml(env,admin.email,"CREAMYU: "+payload.title,html,textBody);}
   catch(error){console.error("creamyu_admin_email_delivery_failed",error&&error.message?error.message:"unknown");}
  }));
 }
}
async function createAdminAlert(env,ctx,values){
 const v=values||{},id=randomId(),title=String(v.title||"แจ้งเตือนจาก CREAMYU").slice(0,160),message=String(v.message||"").slice(0,3000);
 await env.DB.prepare("INSERT INTO admin_notifications(id,type,title,message,entity_type,entity_id) VALUES(?,?,?,?,?,?)")
  .bind(id,String(v.type||"system").slice(0,60),title,message,v.entity_type||null,v.entity_id||null).run();
 const alert={id,title,message,link_url:v.link_url||"/admin",image_url:v.image_url||null,exclude_user_id:v.exclude_user_id||null};
 const task=dispatchAdminAlert(env,alert).catch(error=>console.error("creamyu_admin_alert_dispatch_failed",error&&error.message?error.message:"unknown"));
 if(ctx&&typeof ctx.waitUntil==="function")ctx.waitUntil(task);else await task;
 return id;
}


const BACKUP_R2_PREFIX="backups/";
const BACKUP_PAGE_SIZE=40;
const RESTORE_KEEP_TABLES=new Set(["sessions","auth_challenges","auth_rate_limits","oauth_transactions","mfa_trusted_devices","line_liff_token_uses"]);
function backupSqlIdent(name){
 const value=String(name||"");
 if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(value))throw new Error("invalid_sql_identifier");
 return '"'+value.replace(/"/g,'""')+'"';
}
function backupJobView(job){
 return {
  id:job.id,kind:job.kind,source_backup_id:job.source_backup_id||null,safety_backup_id:job.safety_backup_id||null,
  status:job.status,phase:job.phase,progress:Number(job.progress||0),
  total_tables:Number(job.total_tables||0),processed_tables:Number(job.processed_tables||0),
  total_rows:Number(job.total_rows||0),processed_rows:Number(job.processed_rows||0),
  total_objects:Number(job.total_objects||0),processed_objects:Number(job.processed_objects||0),
  total_bytes:Number(job.total_bytes||0),processed_bytes:Number(job.processed_bytes||0),
  created_at:job.created_at,completed_at:job.completed_at||null,error_message:job.error_message||null
 };
}
async function backupGetManifest(bucket,id){
 const object=await bucket.get(BACKUP_R2_PREFIX+id+"/manifest.json");
 if(!object)throw new HttpError("ไม่พบไฟล์สำรองข้อมูลนี้",404);
 try{return JSON.parse(await object.text());}
 catch{throw new HttpError("ไฟล์สำรองข้อมูลเสียหายหรืออ่านไม่ได้",500);}
}
async function backupListLiveObjects(bucket){
 let cursor=null,totalObjects=0,totalBytes=0;
 do{
  const page=await bucket.list({limit:1000,...(cursor?{cursor}:{})});
  for(const item of page.objects||[]){
   if(String(item.key||"").startsWith(BACKUP_R2_PREFIX))continue;
   totalObjects++;totalBytes+=Number(item.size||0);
  }
  cursor=page.truncated?page.cursor:null;
 }while(cursor);
 return {totalObjects,totalBytes};
}
async function backupReadCurrentTables(db){
 const tableRows=await db.prepare("SELECT name,sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT IN ('_cf_KV','backup_jobs') ORDER BY name").all();
 const tables=[];
 for(const table of tableRows.results||[]){
  const name=String(table.name||"");
  if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name))continue;
  const ident=backupSqlIdent(name);
  const [count,columns,foreignKeys]=await Promise.all([
   db.prepare("SELECT COUNT(*) AS total FROM "+ident).first(),
   db.prepare("PRAGMA table_info("+ident+")").all(),
   db.prepare("PRAGMA foreign_key_list("+ident+")").all()
  ]);
  tables.push({
   name,sql:table.sql||"",row_count:Number(count?.total||0),
   columns:(columns.results||[]).map(x=>({name:x.name,type:x.type,notnull:Number(x.notnull||0),default_value:x.dflt_value,primary_key:Number(x.pk||0),hidden:Number(x.hidden||0)})),
   foreign_keys:(foreignKeys.results||[]).map(x=>({table:x.table,from:x.from,to:x.to}))
  });
 }
 return tables;
}
function backupDependencyOrder(tables){
 const byName=new Map((tables||[]).map(x=>[x.name,x]));
 const visited=new Set(),visiting=new Set(),result=[];
 const visit=name=>{
  if(visited.has(name)||visiting.has(name))return;
  visiting.add(name);
  const table=byName.get(name);
  for(const fk of table?.foreign_keys||[])if(byName.has(fk.table))visit(fk.table);
  visiting.delete(name);visited.add(name);result.push(name);
 };
 for(const name of [...byName.keys()].sort())visit(name);
 return result;
}
async function backupSetJob(env,id,values){
 const fields=Object.assign({},values||{});
 const allowed=["kind","source_backup_id","safety_backup_id","status","phase","progress","total_tables","processed_tables","total_rows","processed_rows","total_objects","processed_objects","total_bytes","processed_bytes","state_json","completed_at","error_message"];
 const entries=Object.entries(fields).filter(([key])=>allowed.includes(key));
 if(!entries.length)return;
 const sql="UPDATE backup_jobs SET "+entries.map(([key])=>key+"=?").join(",")+" WHERE id=?";
 await env.DB.prepare(sql).bind(...entries.map(([,value])=>value),id).run();
}
async function backupCopyAsset(bucket,sourceKey,targetKey){
 const source=await bucket.get(sourceKey);
 if(!source)throw new Error("backup_source_object_missing:"+sourceKey);
 const httpMetadata=source.httpMetadata||{};
 const customMetadata=source.customMetadata||{};
 await bucket.put(targetKey,source.body,{
  httpMetadata,customMetadata
 });
 return {
  original_key:sourceKey,backup_key:targetKey,size:Number(source.size||0),
  http_metadata:httpMetadata,custom_metadata:customMetadata
 };
}

const NOTIFICATION_BADGE_PNG_BASE64 = "iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAIG0lEQVR42u2cT4wcxRXGf69nFhxks7tEWNY6u2w2m/iAQ4CECwdHgghFyVqRkCJFglwiRCIOxj7llEuk5BaSMygXQqKsRhZaraUQBDkgRKKYf4oihLGwvZFtwSaeZbEl493tejnsKyg1Mz09M93j8Wx9UqnnT0911feq3/teVfVARERERERERERERERERERERERERERERERERERERERERERERERERERKmQMitT1cTqlB3GowIqIm7gBlBVAWpAKiK6k0dzL1xInxesiUgavJ8FDgKzwK3ATSPO+QbwMXAO+LeInGvHTakGMEuLiDhVHQceAX4EfAv4wg69Aa4CbwB/Bv4kImvmkjXvbpAeyE+8r1PVnwC/sBHvkZpP3GmxtBa8/w/wSxH5fZazvgzgK1LV3cAzNuoBtqyuZAcG4DAQOzvW7bNF4DERudLOCNKN2xERVdVJ4ARwvxGfWIn4DM5KHfg7sCAiTc9h1wYwn5/YbfYi8G1gExiLXOfCc/QK8JANWBcaoejITSyiP9UH+dqmjDLGjKtDwG+Mw6SrO8DLKVV9EHjJrFiPg7sreM6+IyIvhxK1iAG8jz8J3G0qp9bD6P/Y/KIEnyWWL1yXwO2cc0mSOHudJElSVSzznL0N3GduyHU0gKrWRWRLVR8GjvdAvto1PgLuAdYz348DbwETwbmDyFgxArKEO1MrVRrhYRF53nPbyZV42fREn/5agUsicjlDxNag44CRr0By/vz5UxsbG68A7Nq169DU1NQBU3pSkRHUuHw+4DbX9aCqc6p6TbfhtDv485uqepuqiqomVsQ+a/ZYdy9wqpo2m01dWlo6mpkquWlpaelos9lUVU0raI+v7xNVnQs5but+7PhT++FWHxdtWv6AES/2enLABthyzuni4uKxoC11KwKwuLh4zDnXa387Xt+Oj4cct1U/dnzOfrRZkPCw+JF0KccAlzLnhqU0pGmaqqqeOXPmfaBm/Qv9jBghtZWVldPhb0qE5/A5b4C8qO+MqINd5AySKX5qYqyDVg7PDUtp8GonSZIXg1lKzeYpIpKurq6+0eL7Upphx4PGbVovMO0wXTBnyErNsPHrbTqjwCXTyaERr7tErXDSDmAGmBCRtXrOiQp8CZjsYAAvH9dbSE3/nTPjkJkLWbfcImkhQ0uVqKbzcc495N1rZqCIuaHa3r17v9nPdH0BA0wA+4G1Tv5/oUAADgPtnhLl4p4KAvSWc04bjUY2CNd8XGo0Gp8LwhYLNlV1s4S44Ov9XhEF9GSBANxOakpY8ib6MqVKifqpDF1eXv6cDF1eXj66tramqpo659QM0Yrw1L7rJxAfocCczldHbeFEVWVyclIXFhZ+e+HChZ9dvXr11fX19T379u37xtTU1AEffywRqzJh+0qRJOyFEXNB25V1GNn++4oSNs/liby5f8wVvOMbVsAAa6o6a9relwk7jrdyQ+ZqxjPn+jJrdVaWpHnfnqbpVsa3V5mw+ev8S1VrkiNBbwdOmxopokI6ydB7ROQj3wG7xoQpnfFhkaE2Q5qcPXv2zNzc3NeCiTsN3FhNRHRlZeXdmZmZef+bLico/wfcWc+RoPuNgKISUDJEhqi3qUOALwJ7hiVIWMKWBAlbLS9hm5mZme8yYfM8TALT9ZwTZu11N1PQ2sbamx2W7bSNoUd1gd8Zp3N5BpjvIR2XnOmJTtMXQ0H4gBI2X9eBZIAS1OcDknk9VDBfns7Ozs41Go0jthxLkLAhIluNRuPI9PT0PJD2sZJ2IE+CvtTHNHQhiVql1BxUwtZju70S+oe0UUB14B27Cxy97/sZyiXJLlfO5OLFi6daJWx9JGK+r6vtDLDPJOjukogZykX5YVg7rudI0N0ljso8iTq88xbbBCd+94RzTgBJkqS0hft6iwUDB3w5I5fKWpBu9/mwbdCScNRbkK1k10q9gwLSkjvVSg8P677SgbStnQHmB9jBt4BPgkWZ6z3yHbDLREPlRqi3ICWcKq0qOPq9pb8TkWNDGoCfAo5R8VZMaaGAxoB3gbmKRoDv0B9F5NFgb8ywxAE/WehU9Vngx1UaoZUB9gPvAbdUoM19R/4KfN+T3svThRWP/iTg5wTw3aqMkLR4PV0R+al14CTwQ+/uho38TJuctfWf1va0SgN4su/IxIOyyK9ZcnfY9ojKMJKfMYKIyBXgsHmFWtlGaOXfby/ZJ/tc4kO2H9X50BY0hpb80AjW1lVgAfjA+uKqNEDZUlOAKzby3yv6/OwQGSG1Np+2O+FyIFcrMcB/S5KgGvpRETlpe+JvGPIzRqiLyOth/CpVuQXT0HeVsDnWBdPYj1q9N/xjTcF+qUeCqfq+ptHDyv3GqDFVPRXsWO5n89HRUSE/4GnMjkU2rXUcqO0s/PM+Kt+w469HjfwWPP0q0+euF6uyFfu74FZVPdfDiphvyDO+oXnbEm9gA0hghKd7MIL3LKutKvcbcw8Fd8BmgQp9A45bA2ujSH7GCJ6r44ER0oLu+ZqqPtCucl/xD1T1ckDypt0Rvmxm7pA/WAyRUSY/FC5Wxqzv4fbDVlx541xW1cOdKvdGOKiqf+lg1XP+uSc/OtghCPuqqo+r6koHrl5Q1a97jjs9J/xp0qSq91s2eC9wG3DNphb+BiyLyHqR/8cZYSOE/590GHiA7YWtm4Em8CZwQkRey3Jb5DYr9JcG7HAU4cA/A0G32W7wVKELZkp92fH/F5e5G/x+0nDLpfcOaWQpIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiJigPg/lb7jseqozs8AAAAASUVORK5CYII=";
const SW_SOURCE = "const CACHE_NAME=\"creamyu-shell-v12\";\nself.addEventListener(\"install\",event=>{self.skipWaiting();event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll([\"/\",\"/manifest.webmanifest?v=3\",\"/app-icons/creamyu-512.jpg?v=5\",\"/app-icons/creamyu-192.jpg?v=5\",\"/app-icons/creamyu-notification-badge.png?v=1\"]).catch(()=>{})));});\nself.addEventListener(\"activate\",event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)));await self.clients.claim();})());});\nself.addEventListener(\"fetch\",event=>{if(event.request.method!==\"GET\"||event.request.mode!==\"navigate\")return;event.respondWith(fetch(event.request).catch(async()=>await caches.match(\"/\")||Response.error()));});\nself.addEventListener(\"push\",event=>{let data={};try{data=event.data?event.data.json():{};}catch(error){data={body:event.data?event.data.text():\"\"};}const options={body:data.body||\"มีการแจ้งเตือนใหม่จาก CREAMYU\",icon:data.icon||\"/app-icons/creamyu-192.jpg?v=5\",badge:data.badge||\"/app-icons/creamyu-notification-badge.png?v=1\",image:data.image||undefined,tag:data.tag||\"creamyu-notification\",data:data.data||{url:\"/\"},renotify:false};event.waitUntil(self.registration.showNotification(data.title||\"CREAMYU\",options));});\nself.addEventListener(\"notificationclick\",event=>{event.notification.close();const path=event.notification.data&&event.notification.data.url||\"/\",target=new URL(path,self.location.origin).href;event.waitUntil(self.clients.matchAll({type:\"window\",includeUncontrolled:true}).then(clients=>{for(const client of clients){if(client.url.startsWith(self.location.origin)){client.navigate(target);return client.focus();}}return self.clients.openWindow(target);}));});";

function chatSafeFileName(value){
 const raw=String(value||"attachment").split("/").pop().split("\\").pop();
 return raw.replaceAll("\r","_").replaceAll("\n","_").replaceAll("\0","_").replaceAll('"',"_").slice(0,160)||"attachment";
}
function chatFileMime(file,bytes){
 const name=chatSafeFileName(file?.name),dot=name.lastIndexOf("."),ext=dot>=0?name.slice(dot+1).toLowerCase():"";
 const imageMime=slipMime(bytes);
 if(ext==="png"&&imageMime==="image/png")return "image/png";
 if((ext==="jpg"||ext==="jpeg")&&imageMime==="image/jpeg")return "image/jpeg";
 if(ext==="webp"&&imageMime==="image/webp")return "image/webp";
 if(ext==="gif"&&bytes.length>=6&&["GIF87a","GIF89a"].includes(String.fromCharCode(...bytes.slice(0,6))))return "image/gif";
 if(ext==="pdf"&&String.fromCharCode(...bytes.slice(0,5))==="%PDF-")return "application/pdf";
 const zip=bytes.length>=4&&bytes[0]===0x50&&bytes[1]===0x4b&&[0x03,0x05,0x07].includes(bytes[2])&&[0x04,0x06,0x08].includes(bytes[3]);
 if(zip&&ext==="docx")return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
 if(zip&&ext==="xlsx")return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
 if(zip&&ext==="pptx")return "application/vnd.openxmlformats-officedocument.presentationml.presentation";
 if(zip&&ext==="zip")return "application/zip";
 const ole=bytes.length>=8&&bytes[0]===0xD0&&bytes[1]===0xCF&&bytes[2]===0x11&&bytes[3]===0xE0;
 if(ole&&ext==="doc")return "application/msword";
 if(ole&&ext==="xls")return "application/vnd.ms-excel";
 if(ole&&ext==="ppt")return "application/vnd.ms-powerpoint";
 if((ext==="txt"||ext==="csv")&&!bytes.includes(0)){
  if(ext==="csv")return "text/csv";
  return "text/plain";
 }
 return null;
}
async function chatThreadPayload(env,threadId,viewerType){
 const thread=await env.DB.prepare("SELECT t.*,u.username,u.email FROM chat_threads t JOIN users u ON u.id=t.user_id WHERE t.id=?").bind(threadId).first();
 if(!thread)throw new HttpError("ไม่พบการสนทนานี้",404);
 const rows=await env.DB.prepare("SELECT m.*,u.username AS sender_name,o.order_no,o.game_name_snapshot,o.package_name_snapshot,o.total_satang,o.order_status,o.payment_status FROM chat_messages m LEFT JOIN users u ON u.id=m.sender_id LEFT JOIN orders o ON o.id=m.order_id WHERE m.thread_id=? ORDER BY m.created_at DESC LIMIT 100").bind(threadId).all();
 const messages=(rows.results||[]).reverse();
 const ids=messages.map(x=>x.id);
 let attachments=[];
 if(ids.length){
  const marks=ids.map(()=>"?").join(",");
  const files=await env.DB.prepare("SELECT id,message_id,file_name,mime_type,file_size,created_at FROM chat_attachments WHERE message_id IN ("+marks+") ORDER BY created_at,id").bind(...ids).all();
  attachments=files.results||[];
 }
 const byMessage={};
 for(const file of attachments)(byMessage[file.message_id]||(byMessage[file.message_id]=[])).push({
  id:file.id,name:file.file_name,type:file.mime_type,size:Number(file.file_size||0),
  url:(viewerType==="admin"?"/api/admin/chat/attachments/":"/api/chat/attachments/")+encodeURIComponent(file.id)
 });
 const typingRows=await env.DB.prepare("SELECT actor_type FROM chat_typing WHERE thread_id=? AND updated_at>=datetime('now','-8 seconds')").bind(threadId).all();
 const typing={admin:false,customer:false};
 for(const item of typingRows.results||[])if(item.actor_type!==viewerType)typing[item.actor_type]=true;
 const unread=await env.DB.prepare("SELECT COUNT(*) AS total FROM chat_messages WHERE thread_id=? AND sender_type<>? AND sender_type<>'system' AND read_at IS NULL").bind(threadId,viewerType).first();
 return {
  thread:{
   id:thread.id,user_id:thread.user_id,username:thread.username,email:thread.email||"",
   status:thread.status,started_from_order_id:thread.started_from_order_id,
   started_at:thread.started_at,ended_at:thread.ended_at,last_message_at:thread.last_message_at
  },
  messages:messages.map(message=>({...message,attachments:byMessage[message.id]||[]})),
  typing,unread_count:Number(unread?.total||0)
 };
}
async function chatSendMessage(env,thread,actorType,actorId,request,ctx){
 if(thread.status!=="active")throw new HttpError("การสนทนานี้จบแล้ว ไม่สามารถส่งข้อความเพิ่มเติมได้",409);
 const isForm=(request.headers.get("content-type")||"").toLowerCase().includes("multipart/form-data");
 const data=isForm?await request.formData():await readJson(request);
 const content=String(data.get?data.get("message")||"":data.message||"").trim().slice(0,3000);
 const requestedOrderId=String(data.get?data.get("order_id")||"":data.order_id||"").trim();
 const files=isForm?data.getAll("files").filter(file=>file instanceof File&&file.size>0):[];
 if(files.length>5)throw new HttpError("แนบไฟล์ได้สูงสุด 5 ไฟล์ต่อข้อความ");
 let totalBytes=0;
 const prepared=[];
 for(const file of files){
  totalBytes+=Number(file.size||0);
  if(file.size>10*1024*1024||totalBytes>25*1024*1024)throw new HttpError("ไฟล์แต่ละไฟล์ต้องไม่เกิน 10 MB และรวมกันไม่เกิน 25 MB");
  const bytes=new Uint8Array(await file.arrayBuffer()),mime=chatFileMime(file,bytes);
  if(!mime)throw new HttpError("ชนิดไฟล์ไม่รองรับ กรุณาใช้รูปภาพ, PDF, DOC/DOCX, XLS/XLSX, PPT/PPTX, TXT หรือ CSV");
  prepared.push({file,bytes,mime,name:chatSafeFileName(file.name)});
 }
 let order=null;
 if(requestedOrderId){
  if(actorType!=="admin")throw new HttpError("ไม่สามารถแนบคำสั่งซื้อจากบัญชีลูกค้าได้",403);
  order=await env.DB.prepare("SELECT id,order_no,game_name_snapshot,package_name_snapshot,total_satang,order_status FROM orders WHERE id=? AND user_id=?").bind(requestedOrderId,thread.user_id).first();
  if(!order)throw new HttpError("ไม่พบคำสั่งซื้อของลูกค้าท่านนี้",404);
 }
 if(!content&&!prepared.length&&!order)throw new HttpError("กรุณาพิมพ์ข้อความ แนบไฟล์ หรือเลือกคำสั่งซื้อก่อนส่ง");
 const messageId=randomId(),messageType=order?"order":"text";
 const messageContent=content|| (order?"แนบรายละเอียดคำสั่งซื้อ "+order.order_no:"");
 await env.DB.prepare("INSERT INTO chat_messages(id,thread_id,sender_type,sender_id,message_type,content,order_id) VALUES(?,?,?,?,?,?,?)")
  .bind(messageId,thread.id,actorType,actorId,messageType,messageContent,order?.id||null).run();
 const savedObjects=[];
 try{
  for(const item of prepared){
   const id=randomId(),key="chat-attachments/"+thread.id+"/"+id;
   await env.ASSETS.put(key,item.bytes,{
    httpMetadata:{contentType:item.mime,cacheControl:"private, no-store"},
    customMetadata:{thread_id:thread.id,message_id:messageId,uploaded_by:actorId,original_name:item.name,mime_type:item.mime,file_size:String(item.bytes.length)}
   });
   savedObjects.push(key);
   await env.DB.prepare("INSERT INTO chat_attachments(id,message_id,object_key,file_name,mime_type,file_size) VALUES(?,?,?,?,?,?)")
    .bind(id,messageId,key,item.name,item.mime,item.bytes.length).run();
  }
 }catch(error){
  for(const key of savedObjects){try{await env.ASSETS.delete(key)}catch{}}
  await env.DB.prepare("DELETE FROM chat_messages WHERE id=?").bind(messageId).run();
  throw new HttpError("บันทึกไฟล์แนบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง",500);
 }
 await env.DB.batch([
  env.DB.prepare("UPDATE chat_threads SET last_message_at=datetime('now'),updated_at=datetime('now') WHERE id=?").bind(thread.id),
  env.DB.prepare("DELETE FROM chat_typing WHERE thread_id=? AND actor_type=?").bind(thread.id,actorType)
 ]);
 if(actorType==="admin"){
  const shortMessage=content|| (prepared.length?"ส่งไฟล์แนบให้คุณ":order?"ส่งรายละเอียดคำสั่งซื้อ "+order.order_no:"มีข้อความใหม่จากร้านค้า");
  await createUserNotification(env,thread.user_id,{
   title:"ข้อความใหม่จาก CREAMYU",
   message:shortMessage,
   link_url:"/messages?thread="+encodeURIComponent(thread.id),
   category:"chat"
  },ctx,{push:true,email:true});
 }else{
  const snippet=content||(prepared.length?"ส่งไฟล์แนบ":"ส่งรายละเอียดคำสั่งซื้อ");
  await createAdminAlert(env,ctx,{type:"chat_customer_message",title:"ข้อความใหม่จากลูกค้า",message:"ลูกค้า "+thread.user_id+" ส่งข้อความใหม่ · "+snippet.slice(0,180),entity_type:"chat_thread",entity_id:thread.id,link_url:"/admin?chat="+encodeURIComponent(thread.id)});
 }
 return {success:true,message_id:messageId};
}
async function chatMediaResponse(env,attachmentId,threadId){
 const row=await env.DB.prepare("SELECT object_key,file_name,mime_type,file_size FROM chat_attachments WHERE id=? AND message_id IN (SELECT id FROM chat_messages WHERE thread_id=?)").bind(attachmentId,threadId).first();
 if(!row)throw new HttpError("ไม่พบไฟล์แนบ",404);
 const object=await env.ASSETS.get(row.object_key);
 if(!object)throw new HttpError("ไม่พบไฟล์แนบ",404);
 const name=chatSafeFileName(row.file_name),encoded=encodeURIComponent(name),inline=String(row.mime_type||"").startsWith("image/");
 const headers=new Headers({
  "content-type":row.mime_type||"application/octet-stream",
  "content-disposition":(inline?"inline":"attachment")+"; filename=\"attachment\"; filename*=UTF-8''"+encoded,
  "cache-control":"private, no-store",
  "x-content-type-options":"nosniff",
  "cross-origin-resource-policy":"same-origin"
 });
 return new Response(object.body,{headers});
}

async function api(request, env, ctx) {
  checkOrigin(request);
  const url = new URL(request.url), path = url.pathname, method = request.method;
  const mutating=["POST","PUT","PATCH","DELETE"].includes(method);
  const restrictionExempt=path==="/api/auth/login"||path==="/api/auth/google"||path==="/api/auth/logout"||path==="/api/auth/mfa/verify"||path==="/api/auth/mfa/cancel"||path.startsWith("/api/auth/password-reset/")||
    path==="/api/push/subscribe"||path.startsWith("/api/notifications/")||path==="/api/account/ban-appeal";
  if(mutating&&!path.startsWith("/api/admin/")&&!restrictionExempt){
    const actor=await currentUser(request,env);
    if(actor&&actor.role!=="admin"){
      if(actor.account_status==="banned")throw new HttpError("บัญชีของคุณถูกแบน ไม่สามารถทำรายการได้",423);
      if(actor.account_status==="suspended")throw new HttpError("บัญชีของคุณถูกระงับการใช้งาน"+(actor.suspended_until?" ถึง "+actor.suspended_until:"")+" ไม่สามารถทำรายการได้",423);
    }
  }

  const adminInviteStatus=path.match(/^\/api\/admin-invites\/([A-Za-z0-9_-]{43})\/status$/);
  if(adminInviteStatus&&method==="GET"){
    const tokenHash=await digest(adminInviteStatus[1]);
    const invite=await env.DB.prepare("SELECT expires_at,used_at,revoked_at FROM admin_invites WHERE token_hash=?").bind(tokenHash).first();
    if(!invite)return json({success:true,valid:false,message:"ไม่พบลิงก์เชิญนี้"});
    const expiryMs=Date.parse(String(invite.expires_at||"").replace(" ","T")+"Z");
    const valid=!invite.used_at&&!invite.revoked_at&&Number.isFinite(expiryMs)&&expiryMs>Date.now();
    return json({success:true,valid,expires_at:invite.expires_at,message:valid?"ลิงก์เชิญนี้ยังใช้งานได้":"ลิงก์เชิญหมดอายุ ถูกยกเลิก หรือถูกใช้งานแล้ว"});
  }
  if(path==="/api/admin-invites/redeem"&&method==="POST"){
    const b=await readJson(request),token=String(b.token||"");
    if(!/^[A-Za-z0-9_-]{43}$/.test(token))throw new HttpError("ลิงก์เชิญไม่ถูกต้อง",410);
    const username=usernameCheck(b.username),password=String(b.password||""),confirm=String(b.confirm||""),email=emailCheck(b.email);
    validatePassword(password);
    if(password!==confirm)throw new HttpError("รหัสผ่านและการยืนยันไม่ตรงกัน");
    if(b.accept_terms!==true||b.accept_privacy!==true)throw new HttpError("กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัว");
    const tokenHash=await digest(token);
    const invite=await env.DB.prepare("SELECT id,permissions_json FROM admin_invites WHERE token_hash=? AND used_at IS NULL AND revoked_at IS NULL AND expires_at>datetime('now')").bind(tokenHash).first();
    if(!invite)throw new HttpError("ลิงก์เชิญหมดอายุ ถูกยกเลิก หรือถูกใช้งานแล้ว",410);
    const permissions=parseAdminPermissions(invite.permissions_json);
    if(!permissions.length)throw new HttpError("ลิงก์เชิญนี้ไม่มีสิทธิ์แอดมินที่ถูกต้อง กรุณาติดต่อเจ้าของร้าน",410);
    const terms=await pageData(env,"terms"),privacy=await pageData(env,"privacy"),uid=randomId(),pwd=await passwordHash(password),auditId=randomId();
    try{
      const results=await env.DB.batch([
        env.DB.prepare("UPDATE admin_invites SET used_at=datetime('now') WHERE token_hash=? AND used_at IS NULL AND revoked_at IS NULL AND expires_at>datetime('now')").bind(tokenHash),
        env.DB.prepare("INSERT INTO users(id,username,email,password_hash,password_salt,google_sub,role,is_owner,admin_permissions_json,accepted_terms_version,accepted_privacy_version,accepted_at) SELECT ?,?,?,?,?,NULL,'admin',0,permissions_json,?,?,datetime('now') FROM admin_invites WHERE token_hash=? AND used_at IS NOT NULL AND used_by IS NULL AND revoked_at IS NULL AND changes()=1").bind(uid,username,email,pwd.hash,pwd.salt,terms?terms.version:"1.0",privacy?privacy.version:"1.0",tokenHash),
        env.DB.prepare("UPDATE admin_invites SET used_by=? WHERE token_hash=? AND used_at IS NOT NULL AND used_by IS NULL AND EXISTS (SELECT 1 FROM users WHERE id=?)").bind(uid,tokenHash,uid),
        env.DB.prepare("INSERT OR IGNORE INTO wallets(user_id,balance_satang) SELECT ?,0 WHERE changes()=1").bind(uid),
        env.DB.prepare("INSERT INTO audit_logs(id,actor_id,action,entity_type,entity_id,details_json) SELECT ?,created_by,'admin.invite.redeem','user',?,? FROM admin_invites WHERE id=? AND used_by=? AND changes()=1").bind(auditId,uid,JSON.stringify({username,email,invite_id:invite.id,permissions}),invite.id,uid)
      ]);
      if(!results[0]?.meta?.changes||!results[1]?.meta?.changes||!results[2]?.meta?.changes)throw new HttpError("ลิงก์เชิญถูกใช้ไปแล้วหรือหมดอายุ",410);
      return json({success:true,user:{id:uid,username,email,role:"admin",permissions}},201,{"set-cookie":await createSession(request,env,uid)});
    }catch(error){
      if(error instanceof HttpError)throw error;
      if(String(error&&error.message||"").includes("UNIQUE"))throw new HttpError("ชื่อผู้ใช้หรืออีเมลนี้ถูกใช้งานแล้ว");
      throw error;
    }
  }

  if (path === "/api/push/public-key" && method === "GET") return json({success:true,public_key:VAPID_PUBLIC_KEY});
  if (path === "/api/push/subscribe" && method === "POST") {
    const body=await readJson(request),endpoint=String(body.endpoint||""),p256dh=String(body.keys?.p256dh||""),auth=String(body.keys?.auth||"");
    if(!allowedPushEndpoint(endpoint)||endpoint.length>2048||p256dh.length<80||auth.length<16)throw new HttpError("ข้อมูลการสมัครรับการแจ้งเตือนไม่ถูกต้อง");
    const user=await currentUser(request,env);
    await env.DB.prepare("INSERT INTO push_subscriptions(id,user_id,endpoint,p256dh,auth) VALUES(?,?,?,?,?) ON CONFLICT(endpoint) DO UPDATE SET user_id=COALESCE(excluded.user_id,push_subscriptions.user_id),p256dh=excluded.p256dh,auth=excluded.auth,updated_at=datetime('now')").bind(randomId(),user?.id||null,endpoint,p256dh,auth).run();
    return json({success:true});
  }
  if (path === "/api/push/subscribe" && method === "DELETE") {
    const body=await readJson(request),endpoint=String(body.endpoint||"");if(!allowedPushEndpoint(endpoint)||endpoint.length>2048)throw new HttpError("ข้อมูลการสมัครรับการแจ้งเตือนไม่ถูกต้อง");
    await env.DB.prepare("DELETE FROM push_subscriptions WHERE endpoint=?").bind(endpoint).run();return json({success:true});
  }
  if (path === "/api/notifications" && method === "GET") {
    const user=await userRequired(request,env);
    const rows=await env.DB.prepare("SELECT n.id,n.title,n.message,n.image_url,n.link_url,n.category,n.created_at,CASE WHEN r.notification_id IS NULL THEN 0 ELSE 1 END AS is_read FROM notifications n LEFT JOIN notification_reads r ON r.notification_id=n.id AND r.user_id=? WHERE n.user_id=? OR n.user_id IS NULL ORDER BY n.created_at DESC LIMIT 80").bind(user.id,user.id).all();
    return json({success:true,notifications:rows.results||[]});
  }
  const userNotificationRead=path.match(/^\/api\/notifications\/([^/]+)\/read$/);
  if(userNotificationRead&&method==="POST"){
    const user=await userRequired(request,env),id=decodeURIComponent(userNotificationRead[1]);
    await env.DB.prepare("INSERT OR IGNORE INTO notification_reads(notification_id,user_id) SELECT id,? FROM notifications WHERE id=? AND (user_id=? OR user_id IS NULL)").bind(user.id,id,user.id).run();
    return json({success:true});
  }


  if (path === "/api/account/ban-appeal" && (method === "GET" || method === "POST")) {
    const user=await userRequired(request,env);
    if(user.account_status!=="banned")throw new HttpError("บัญชีนี้ไม่ได้อยู่ในสถานะแบน");
    if(method==="GET"){
      const [profile,platforms,appeal]=await Promise.all([
        env.DB.prepare("SELECT username,email,ban_appeal_submitted_at,COALESCE((SELECT display_name FROM connected_accounts WHERE user_id=users.id AND display_name IS NOT NULL AND display_name<>'' ORDER BY created_at LIMIT 1),username) AS account_name FROM users WHERE id=?").bind(user.id).first(),
        env.DB.prepare("SELECT provider,username,display_name,avatar_url FROM connected_accounts WHERE user_id=? ORDER BY provider").bind(user.id).all(),
        env.DB.prepare("SELECT id,appeal_message,image_url,status,admin_note,created_at,reviewed_at FROM ban_appeals WHERE user_id=?").bind(user.id).first()
      ]);
      return json({success:true,profile:{username:profile?.username||"",account_name:profile?.account_name||profile?.username||"",email:profile?.email||"",platforms:platforms.results||[]},appeal:appeal||null,has_submitted:!!profile?.ban_appeal_submitted_at});
    }
    const form=await request.formData(),message=String(form.get("appeal_message")||"").trim().slice(0,4000),file=form.get("image");
    if(message.length<20)throw new HttpError("กรุณาอธิบายคำโต้แย้งอย่างน้อย 20 ตัวอักษร");
    let imageBytes=null,imageMime=null;
    if(file instanceof File&&file.size>0){
      if(file.size>MAX_SLIP_BYTES)throw new HttpError("รูปภาพต้องมีขนาดไม่เกิน 5 MB");
      imageBytes=new Uint8Array(await file.arrayBuffer());imageMime=await slipMime(imageBytes);
      if(!imageMime)throw new HttpError("รองรับเฉพาะไฟล์ JPG, PNG หรือ WEBP");
    }
    const reserved=await env.DB.prepare("UPDATE users SET ban_appeal_submitted_at=datetime('now') WHERE id=? AND account_status='banned' AND ban_appeal_submitted_at IS NULL").bind(user.id).run();
    if(!reserved.meta.changes)throw new HttpError("บัญชีนี้ส่งคำร้องโต้แย้งไปแล้ว ไม่สามารถส่งซ้ำได้");
    let imageUrl=null,imageObjectKey=null;
    if(imageBytes){
      const imageId=randomId(),ext=imageMime==="image/png"?"png":imageMime==="image/webp"?"webp":"jpg";
      imageObjectKey="images/"+imageId+"."+ext;
      try{
        await env.ASSETS.put(imageObjectKey,imageBytes,{httpMetadata:{contentType:imageMime,cacheControl:"public, max-age=31536000, immutable"}});
        imageUrl="/media/"+imageId;
      }catch(error){
        await env.DB.prepare("UPDATE users SET ban_appeal_submitted_at=NULL WHERE id=? AND NOT EXISTS(SELECT 1 FROM ban_appeals WHERE user_id=?)").bind(user.id,user.id).run();
        throw error;
      }
    }
    const id=randomId();
    try{
      await env.DB.prepare("INSERT INTO ban_appeals(id,user_id,appeal_message,image_url) VALUES(?,?,?,?)").bind(id,user.id,message,imageUrl).run();
    }catch(error){
      if(imageObjectKey)await env.ASSETS.delete(imageObjectKey);
      await env.DB.prepare("UPDATE users SET ban_appeal_submitted_at=NULL WHERE id=? AND NOT EXISTS(SELECT 1 FROM ban_appeals WHERE user_id=?)").bind(user.id,user.id).run();
      if(String(error&&error.message||"").includes("UNIQUE"))throw new HttpError("บัญชีนี้ส่งคำร้องโต้แย้งไปแล้ว ไม่สามารถส่งซ้ำได้");
      throw error;
    }
    await createAdminAlert(env,ctx,{type:"ban_appeal",title:"มีคำร้องโต้แย้งปลดแบนบัญชีใหม่",message:"ผู้ใช้ "+user.username+" ส่งคำร้องโต้แย้งปลดแบน",entity_type:"ban_appeal",entity_id:id,link_url:"/admin"});
    await audit(env,user.id,"ban_appeal.submit","ban_appeal",id,{has_image:!!imageUrl});
    return json({success:true,appeal:{id,status:"pending"}},201);
  }

  if (path === "/api/healthz" && method === "GET") return json({success:true, service:"creamyu"});
  if (path === "/api/config" && method === "GET") return json({success:true,user:exposeUser(await currentUser(request,env)),google_client_id:env.GOOGLE_CLIENT_ID || "",facebook_app_id:env.FACEBOOK_APP_ID||"",line_liff_id:env.LINE_LIFF_ID||"",oauth_providers:Object.fromEntries(providerStatus(env).map(p=>[p.id,p.available])),cookie_consent:await getCookieConsentSettings(env)});
  if (path === "/api/auth/me" && method === "GET") return json({success:true,user:exposeUser(await currentUser(request,env))});
  if (path === "/api/public-settings" && method === "GET") {
    const rows=await env.DB.prepare("SELECT key,value FROM site_settings WHERE key IN ('store_contact_url','promptpay_id','promptpay_qr_url','bank_code','bank_name','bank_account_number','bank_account_name','truemoney_phone','truemoney_account_name','truemoney_qr_url','brand_icon_url','hero_image_url','hero_primary_button_bg','hero_primary_button_text','hero_secondary_button_bg','hero_secondary_button_text','hero_bg_overlay_color','hero_bg_overlay_opacity','hero_bg_zoom','hero_bg_position','hero_title_color','hero_copy_color','hero_title_size','hero_copy_size','hero_button_scale','hero_title_weight','hero_copy_weight','hero_button_weight','hero_primary_button_opacity','hero_secondary_button_opacity','theme_bg_color','theme_bg_image_url','site_theme')").all();
    const s=Object.fromEntries((rows.results||[]).map(x=>[x.key,x.value]));
    return json({
      success:true,
      contact_url:s.store_contact_url||"",
      website:{
        brand_icon_url:s.brand_icon_url||"",hero_image_url:s.hero_image_url||"",
        primary_button_bg:s.hero_primary_button_bg||"#b97794",primary_button_text:s.hero_primary_button_text||"#ffffff",
        secondary_button_bg:s.hero_secondary_button_bg||"#ffffff",secondary_button_text:s.hero_secondary_button_text||"#675b69",
        hero_bg_overlay_color:s.hero_bg_overlay_color||"#ffffff",hero_bg_overlay_opacity:s.hero_bg_overlay_opacity??"20",
        hero_bg_zoom:s.hero_bg_zoom??"100",hero_bg_position:s.hero_bg_position||"center",
        hero_title_color:s.hero_title_color||"#2d2334",hero_copy_color:s.hero_copy_color||"#65596d",
        hero_title_size:s.hero_title_size??"50",hero_copy_size:s.hero_copy_size??"15",hero_button_scale:s.hero_button_scale??"100",
        hero_title_weight:s.hero_title_weight??"700",hero_copy_weight:s.hero_copy_weight??"500",hero_button_weight:s.hero_button_weight??"600",
        primary_button_opacity:s.hero_primary_button_opacity??"100",secondary_button_opacity:s.hero_secondary_button_opacity??"100",
        theme_bg_color:s.theme_bg_color||"#ffffff",theme_bg_image_url:s.theme_bg_image_url||"",site_theme:s.site_theme||"default"
      },
      payment:{
        dynamic_promptpay_enabled:!!(env.THUNDER_API_KEY&&s.promptpay_id),
        promptpay_id:s.promptpay_id||"",
        promptpay_qr_url:s.promptpay_qr_url||"",
        bank_code:s.bank_code||"",
        bank_name:s.bank_name||"",
        bank_account_number:s.bank_account_number||"",
        bank_account_name:s.bank_account_name||"",
        truemoney_phone:s.truemoney_phone||"",
        truemoney_account_name:s.truemoney_account_name||"",
        truemoney_qr_url:s.truemoney_qr_url||""
      }
    });
  }

  if (path === "/api/auth/providers" && method === "GET")
    return json({success:true,providers:[{id:"google",available:!!env.GOOGLE_CLIENT_ID},...providerStatus(env)]});

  if (path === "/api/account/providers" && method === "GET") {
    const u=await userRequired(request,env);
    const rows=await env.DB.prepare("SELECT provider,provider_user_id,username,display_name,avatar_url,created_at FROM connected_accounts WHERE user_id=? ORDER BY provider").bind(u.id).all();
    const accounts=rows.results||[];
    const own=await env.DB.prepare("SELECT google_sub FROM users WHERE id=?").bind(u.id).first();
    if(own?.google_sub&&!accounts.some(x=>x.provider==="google"))accounts.push({provider:"google",provider_user_id:own.google_sub,username:null,display_name:"Google Account",avatar_url:null,created_at:null});
    return json({success:true,accounts});
  }
  if (path === "/api/account/providers/google/link" && method === "POST") {
    const u=await userRequired(request,env),body=await readJson(request),t=await verifyGoogleCredential(env,String(body.credential||""));
    const existing=await env.DB.prepare("SELECT id FROM users WHERE google_sub=? AND id<>?").bind(t.sub,u.id).first();
    if(existing)throw new HttpError("บัญชี Google นี้ถูกผูกกับสมาชิกคนอื่นแล้ว",409);
    const current=await env.DB.prepare("SELECT google_sub FROM users WHERE id=?").bind(u.id).first();
    if(current?.google_sub&&current.google_sub!==t.sub)throw new HttpError("บัญชีนี้ผูก Google อีกบัญชีไว้แล้ว",409);
    await env.DB.prepare("UPDATE users SET google_sub=?,updated_at=datetime('now') WHERE id=?").bind(t.sub,u.id).run();
    await env.DB.prepare("INSERT INTO connected_accounts(id,user_id,provider,provider_user_id,username,display_name,avatar_url) VALUES(?,?,?,?,?,?,?) ON CONFLICT(user_id,provider) DO UPDATE SET provider_user_id=excluded.provider_user_id,display_name=excluded.display_name,avatar_url=excluded.avatar_url,updated_at=datetime('now')")
      .bind(randomId(),u.id,"google",t.sub,t.email,t.name||"Google Account",t.picture||null).run();
    await audit(env,u.id,"account.provider.link","connected_account","google");
    return json({success:true});
  }
  const unlinkProvider=path.match(/^\/api\/account\/providers\/([a-z]+)$/);
  if(unlinkProvider&&method==="DELETE"){
    const u=await userRequired(request,env),provider=unlinkProvider[1];
    if(!["google",...SOCIAL_PROVIDERS].includes(provider))throw new HttpError("ไม่รองรับแพลตฟอร์มนี้",404);
    const [connections,auth]=await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS total FROM connected_accounts WHERE user_id=? AND provider<>?").bind(u.id,provider).first(),
      env.DB.prepare("SELECT password_hash,google_sub FROM users WHERE id=?").bind(u.id).first()
    ]);
    const remaining=Number(connections?.total||0)+(auth?.password_hash?1:0)+(provider==="google"?0:(auth?.google_sub?1:0));
    if(remaining===0)throw new HttpError("ไม่สามารถยกเลิกช่องทางเข้าสู่ระบบสุดท้ายได้ กรุณาตั้งรหัสผ่านหรือเชื่อมต่อแพลตฟอร์มอื่นก่อน",409);
    if(provider==="google"){
      if(!auth?.google_sub)throw new HttpError("บัญชี Google นี้ยังไม่ได้เชื่อมต่อ",404);
      await env.DB.prepare("UPDATE users SET google_sub=NULL,updated_at=datetime('now') WHERE id=?").bind(u.id).run();
    }else{
      const result=await env.DB.prepare("DELETE FROM connected_accounts WHERE user_id=? AND provider=?").bind(u.id,provider).run();
      if(!result.meta.changes)throw new HttpError("บัญชีนี้ยังไม่ได้เชื่อมต่อกับแพลตฟอร์มดังกล่าว",404);
    }
    await audit(env,u.id,"account.provider.unlink","connected_account",provider);
    return json({success:true});
  }

  if(path==="/api/auth/providers/line/liff/start"&&method==="POST"){
    if(!env.LINE_LIFF_ID||!env.LINE_CHANNEL_ID)throw new HttpError("ยังไม่ได้ตั้งค่า LINE Login สำหรับ CREAMYU",503);
    if(!String(env.LINE_LIFF_ID).startsWith(String(env.LINE_CHANNEL_ID)+"-"))throw new HttpError("LIFF ID ไม่ตรงกับ LINE Login Channel",503);
    const body=await readJson(request),flow=String(body.mode||"login");
    if(flow==="login"&&body.accept_terms!==true)throw new HttpError("กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัวก่อนเข้าสู่ระบบด้วย LINE");
    let user=null;
    if(flow==="link")user=await userRequired(request,env);
    else if(flow!=="login")throw new HttpError("รูปแบบการเชื่อมต่อไม่ถูกต้อง");
    const state=randomToken(),stateHash=await digest(state),nonce=randomToken();
    const expiry=new Date(Date.now()+10*60*1000).toISOString().replace("T"," ").replace(/\.\d{3}Z$/,"");
    await env.DB.prepare("DELETE FROM oauth_transactions WHERE expires_at<=datetime('now')").run();
    await env.DB.prepare("INSERT INTO oauth_transactions(state_hash,provider,flow,user_id,code_verifier,nonce,accept_terms,expires_at) VALUES(?,?,?,?,?,?,?,?)")
      .bind(stateHash,"line",flow,user?.id||null,null,nonce,body.accept_terms===true?1:0,expiry).run();
    const liffUrl=new URL("https://liff.line.me/"+encodeURIComponent(env.LINE_LIFF_ID)+"/");
    liffUrl.searchParams.set("state",state);
    return json({success:true,url:liffUrl.toString()});
  }
  if(path==="/api/auth/providers/line/liff/complete"&&method==="POST"){
    if(!env.LINE_LIFF_ID||!env.LINE_CHANNEL_ID)throw new HttpError("ยังไม่ได้ตั้งค่า LINE Login สำหรับ CREAMYU",503);
    const body=await readJson(request),state=String(body.state||""),idToken=String(body.id_token||"");
    if(!state||state.length>256)throw new HttpError("คำขอเข้าสู่ระบบหมดอายุหรือไม่ถูกต้อง กรุณาเริ่มใหม่",401);
    const stateHash=await digest(state),tx=await env.DB.prepare("SELECT state_hash,provider,flow,user_id,nonce,accept_terms,expires_at FROM oauth_transactions WHERE state_hash=?").bind(stateHash).first();
    if(!tx||tx.provider!=="line")throw new HttpError("คำขอเข้าสู่ระบบหมดอายุหรือไม่ถูกต้อง กรุณาเริ่มใหม่",401);
    if(sqlTimeMs(tx.expires_at)<=Date.now()){
      await env.DB.prepare("DELETE FROM oauth_transactions WHERE state_hash=?").bind(stateHash).run();
      throw new HttpError("คำขอเข้าสู่ระบบหมดอายุ กรุณาเริ่มใหม่",410);
    }
    if(!idToken||idToken.length>12000)throw new HttpError("ไม่พบข้อมูลยืนยันตัวตนจาก LINE",401);
    const verifyResponse=await fetch("https://api.line.me/oauth2/v2.1/verify",{
      method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},
      body:new URLSearchParams({id_token:idToken,client_id:env.LINE_CHANNEL_ID}),signal:AbortSignal.timeout(12000)
    });
    const verified=await verifyResponse.json().catch(()=>({}));
    if(!verifyResponse.ok||!verified.sub||verified.aud!==env.LINE_CHANNEL_ID||verified.iss!=="https://access.line.me"||Number(verified.exp||0)*1000<=Date.now()||Number(verified.iat||0)*1000>Date.now()+300000)
      throw new HttpError("LINE ID token ไม่ผ่านการตรวจสอบ กรุณาเริ่มใหม่",401);
    const tokenHash=await digest(idToken),tokenExpires=new Date(Number(verified.exp)*1000).toISOString().replace("T"," ").replace(/\.\d{3}Z$/,"");
    await env.DB.prepare("DELETE FROM line_liff_token_uses WHERE expires_at<=datetime('now')").run();
    try{
      const consumed=await env.DB.batch([
        env.DB.prepare("DELETE FROM oauth_transactions WHERE state_hash=? AND provider='line' AND expires_at>datetime('now')").bind(stateHash),
        env.DB.prepare("INSERT INTO line_liff_token_uses(token_hash,expires_at) VALUES(?,?)").bind(tokenHash,tokenExpires)
      ]);
      if(!consumed?.[0]?.meta?.changes)throw new HttpError("คำขอเข้าสู่ระบบถูกใช้ไปแล้ว กรุณาเริ่มใหม่",401);
    }catch(error){
      if(error instanceof HttpError)throw error;
      if(String(error&&error.message||"").includes("UNIQUE"))throw new HttpError("คำขอยืนยันตัวตนนี้ถูกใช้ไปแล้ว กรุณาเริ่มเข้าสู่ระบบใหม่",401);
      throw error;
    }
    const identity=providerIdentity("line",verified.sub,verified.name||"LINE User",verified.name||"LINE User",verified.picture,null,false);
    const result=await finishProviderIdentity(request,env,tx,identity);
    const redirectTo=result.headers.get("location")||"/",sessionCookie=result.headers.get("set-cookie");
    const response=json({success:true,redirect_to:redirectTo});
    if(sessionCookie)response.headers.append("set-cookie",sessionCookie);
    return response;
  }


  if(path==="/api/auth/providers/facebook/js/challenge"&&method==="POST"){
    if(!providerReady(env,"facebook"))throw new HttpError("Facebook Login ยังไม่ได้ตั้งค่า",503);
    const body=await readJson(request);
    if(body.accept_terms!==true)throw new HttpError("กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัวก่อนเข้าสู่ระบบด้วย Facebook");
    const state=randomToken(),stateHash=await digest(state),nonce=randomToken();
    const expiry=new Date(Date.now()+10*60*1000).toISOString().replace("T"," ").replace(/\\.\\d{3}Z$/,"");
    await env.DB.prepare("DELETE FROM oauth_transactions WHERE expires_at<=datetime('now')").run();
    await env.DB.prepare("INSERT INTO oauth_transactions(state_hash,provider,flow,user_id,code_verifier,nonce,accept_terms,expires_at) VALUES(?,?,?,?,?,?,?,?)")
      .bind(stateHash,"facebook","login",null,null,nonce,1,expiry).run();
    return json({success:true,state,expires_in:600});
  }
  if(path==="/api/auth/providers/facebook/js/complete"&&method==="POST"){
    if(!providerReady(env,"facebook"))throw new HttpError("Facebook Login ยังไม่ได้ตั้งค่า",503);
    const body=await readJson(request),state=String(body.state||""),accessToken=String(body.access_token||"");
    if(body.accept_terms!==true)throw new HttpError("กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัวก่อนเข้าสู่ระบบด้วย Facebook");
    if(!state||state.length>256||!accessToken||accessToken.length>8192)throw new HttpError("ข้อมูลยืนยันตัวตนจาก Facebook ไม่ถูกต้อง",401);
    const stateHash=await digest(state),tx=await env.DB.prepare("SELECT state_hash,provider,flow,user_id,nonce,accept_terms,expires_at FROM oauth_transactions WHERE state_hash=?").bind(stateHash).first();
    if(!tx||tx.provider!=="facebook"||tx.flow!=="login"||Number(tx.accept_terms)!==1)throw new HttpError("คำขอเข้าสู่ระบบ Facebook หมดอายุหรือไม่ถูกต้อง กรุณาเริ่มใหม่",401);
    if(sqlTimeMs(tx.expires_at)<=Date.now()){
      await env.DB.prepare("DELETE FROM oauth_transactions WHERE state_hash=?").bind(stateHash).run();
      throw new HttpError("คำขอเข้าสู่ระบบ Facebook หมดอายุ กรุณาเริ่มใหม่",410);
    }
    const debugUrl=new URL("https://graph.facebook.com/v27.0/debug_token");
    debugUrl.searchParams.set("input_token",accessToken);
    debugUrl.searchParams.set("access_token",env.FACEBOOK_APP_ID+"|"+env.FACEBOOK_APP_SECRET);
    const debugResponse=await fetch(debugUrl,{signal:AbortSignal.timeout(12000)});
    const debugBody=await debugResponse.json().catch(()=>({}));
    const tokenInfo=debugBody.data||{};
    if(!debugResponse.ok||tokenInfo.is_valid!==true||String(tokenInfo.app_id)!==String(env.FACEBOOK_APP_ID)||!tokenInfo.user_id||(Number(tokenInfo.expires_at||0)>0&&Number(tokenInfo.expires_at)*1000<=Date.now())){
      console.warn("creamyu_facebook_js_token_rejected",{httpStatus:debugResponse.status,appMatch:String(tokenInfo.app_id||"")===String(env.FACEBOOK_APP_ID),valid:tokenInfo.is_valid===true});
      throw new HttpError("Facebook ไม่สามารถยืนยันบัญชีนี้ได้ กรุณาปิดหน้าต่างแล้วลองใหม่",401);
    }
    const profile=await jsonGet("https://graph.facebook.com/v27.0/me?fields=id,name,email,picture.type(large)",accessToken);
    if(String(profile.id)!==String(tokenInfo.user_id))throw new HttpError("ข้อมูลบัญชี Facebook ไม่ตรงกับโทเค็นที่ยืนยัน",401);
    const consumed=await env.DB.prepare("DELETE FROM oauth_transactions WHERE state_hash=? AND provider='facebook' AND flow='login' AND expires_at>datetime('now')").bind(stateHash).run();
    if(!consumed.meta.changes)throw new HttpError("คำขอเข้าสู่ระบบ Facebook ถูกใช้ไปแล้ว กรุณาเริ่มใหม่",401);
    const identity=providerIdentity("facebook",profile.id,profile.name,profile.name,profile.picture?.data?.url,profile.email,false);
    const loginTx={...tx,accept_terms:1};
    const result=await finishProviderIdentity(request,env,loginTx,identity);
    const response=json({success:true,redirect_to:result.headers.get("location")||"/"});
    const sessionCookie=result.headers.get("set-cookie");
    if(sessionCookie)response.headers.append("set-cookie",sessionCookie);
    return response;
  }

  const startProvider=path.match(/^\/api\/auth\/providers\/([a-z]+)\/start$/);
  if(startProvider&&method==="POST"){
    const body=await readJson(request),provider=startProvider[1],flow=String(body.mode||"login");
    if(flow==="login"&&body.accept_terms!==true)throw new HttpError("กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัวก่อนเข้าสู่ระบบด้วยแพลตฟอร์ม");
    const target=await oauthStart(request,env,provider,flow,body.accept_terms===true);
    return json({success:true,url:target});
  }




  if (path === "/api/account/email/send-otp" && method === "POST") {
    const u=await userRequired(request,env),body=await readJson(request),email=emailCheck(body.email);
    if(!email)throw new HttpError("กรุณากรอกอีเมลที่ต้องการผูก");
    if(u.email_verified_at)throw new HttpError("บัญชีนี้ยืนยันอีเมลแล้ว");
    if(!env.GMAIL_SMTP_USER||!env.GMAIL_APP_PASSWORD)throw new HttpError("ระบบส่งอีเมลยังไม่ได้ตั้งค่า กรุณาติดต่อผู้ดูแลร้าน",503);
    const duplicate=await env.DB.prepare("SELECT id FROM users WHERE email=? COLLATE NOCASE AND id<>? LIMIT 1").bind(email,u.id).first();
    if(duplicate)throw new HttpError("อีเมลนี้ถูกผูกกับบัญชีอื่นแล้ว",409);
    const previous=await env.DB.prepare("SELECT send_count,window_started_at,sent_at FROM email_link_otps WHERE user_id=?").bind(u.id).first();
    const now=Date.now(),sentAt=sqlTimeMs(previous?.sent_at),windowStart=sqlTimeMs(previous?.window_started_at);
    if(previous&&sentAt&&now-sentAt<60000)throw new HttpError("กรุณารอ 1 นาทีก่อนขอรหัสใหม่",429);
    const sameWindow=!!(previous&&windowStart&&now-windowStart<3600000);
    const sentCount=sameWindow?Number(previous.send_count||0):0;
    if(sentCount>=5)throw new HttpError("ขอรหัส OTP ครบ 5 ครั้งแล้ว กรุณาลองใหม่ในอีก 1 ชั่วโมง",429);
    const otp=String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,"0");
    const challengeId=randomId(),hash=await emailOtpHash(env,u.id,email,otp);
    await sendGmailOtp(env,email,otp);
    const count=sentCount+1,windowSql=sameWindow?previous.window_started_at:nowSql();
    const expires=new Date(now+10*60*1000).toISOString().replace("T"," ").replace(/\.\d{3}Z$/,"");
    await env.DB.prepare("INSERT INTO email_link_otps(id,user_id,email,otp_hash,attempts,send_count,window_started_at,sent_at,expires_at) VALUES(?,?,?,?,0,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET id=excluded.id,email=excluded.email,otp_hash=excluded.otp_hash,attempts=0,send_count=excluded.send_count,window_started_at=excluded.window_started_at,sent_at=excluded.sent_at,expires_at=excluded.expires_at")
      .bind(challengeId,u.id,email,hash,count,windowSql,nowSql(),expires).run();
    await audit(env,u.id,"account.email.otp.send","user",u.id,{email});
    return json({success:true,challenge_id:challengeId,email,expires_in:600});
  }
  if (path === "/api/account/email/verify-otp" && method === "POST") {
    const u=await userRequired(request,env),body=await readJson(request);
    const challengeId=String(body.challenge_id||""),otp=String(body.otp||"").trim();
    if(!/^[0-9a-f-]{36}$/i.test(challengeId)||!/^\d{6}$/.test(otp))throw new HttpError("กรุณากรอกรหัส OTP 6 หลัก");
    if(u.email_verified_at)throw new HttpError("บัญชีนี้ยืนยันอีเมลแล้ว");
    const challenge=await env.DB.prepare("SELECT id,email,otp_hash,attempts,expires_at FROM email_link_otps WHERE id=? AND user_id=?").bind(challengeId,u.id).first();
    if(!challenge)throw new HttpError("ไม่พบคำขอยืนยันอีเมล กรุณาขอรหัส OTP ใหม่",404);
    if(sqlTimeMs(challenge.expires_at)<=Date.now()){
      await env.DB.prepare("DELETE FROM email_link_otps WHERE id=?").bind(challengeId).run();
      throw new HttpError("รหัส OTP หมดอายุแล้ว กรุณาขอรหัสใหม่",410);
    }
    if(Number(challenge.attempts)>=5)throw new HttpError("กรอกรหัสผิดเกินกำหนด กรุณาขอรหัส OTP ใหม่",429);
    const expected=await emailOtpHash(env,u.id,challenge.email,otp);
    if(!equal(expected,challenge.otp_hash)){
      await env.DB.prepare("UPDATE email_link_otps SET attempts=attempts+1 WHERE id=? AND user_id=?").bind(challengeId,u.id).run();
      throw new HttpError("รหัส OTP ไม่ถูกต้อง",400);
    }
    const duplicate=await env.DB.prepare("SELECT id FROM users WHERE email=? COLLATE NOCASE AND id<>? LIMIT 1").bind(challenge.email,u.id).first();
    if(duplicate)throw new HttpError("อีเมลนี้ถูกผูกกับบัญชีอื่นแล้ว",409);
    try{
      const updated=await env.DB.prepare("UPDATE users SET email=?,email_verified_at=datetime('now'),updated_at=datetime('now') WHERE id=? AND email_verified_at IS NULL").bind(challenge.email,u.id).run();
      if(!updated.meta.changes)throw new HttpError("บัญชีนี้มีอีเมลที่ยืนยันแล้ว",409);
    }catch(error){
      if(error instanceof HttpError)throw error;
      if(String(error&&error.message||"").includes("UNIQUE"))throw new HttpError("อีเมลนี้ถูกผูกกับบัญชีอื่นแล้ว",409);
      throw error;
    }
    await env.DB.prepare("DELETE FROM email_link_otps WHERE user_id=?").bind(u.id).run();
    await audit(env,u.id,"account.email.link","user",u.id,{email:challenge.email});
    const fresh=await env.DB.prepare("SELECT id,username,email,email_verified_at,role,agent_status,created_at FROM users WHERE id=?").bind(u.id).first();
    return json({success:true,user:exposeUser(fresh)});
  }


  if (path === "/api/auth/register" && method === "POST") {
    const b = await readJson(request), username = usernameCheck(b.username), password = String(b.password || ""), email = emailCheck(b.email);
    validatePassword(password);
    if (b.accept_terms !== true || b.accept_privacy !== true) throw new HttpError("กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัว");
    const terms = await pageData(env,"terms"), privacy = await pageData(env,"privacy");
    try {
      const uid = await createUser(env,{username,email,password,termsVersion:terms ? terms.version : "1.0",privacyVersion:privacy ? privacy.version : "1.0"});
      await createAdminAlert(env,ctx,{type:"member_registration",title:"มีสมาชิกใหม่สมัครใช้งาน",message:"สมาชิก "+username+" สมัครบัญชี CREAMYU ด้วยชื่อผู้ใช้และรหัสผ่าน",entity_type:"user",entity_id:uid,link_url:"/admin"});
      return json({success:true},201,{"set-cookie":await createSession(request,env,uid)});
    } catch(e) {
      if (String(e.message).includes("UNIQUE")) throw new HttpError("ชื่อผู้ใช้หรืออีเมลนี้ถูกใช้งานแล้ว");
      throw e;
    }
  }
  if (path === "/api/auth/login" && method === "POST") {
    const b = await readJson(request), username = String(b.username || "").trim(), password = String(b.password || "");
    if (!username || !password) throw new HttpError("กรุณากรอกชื่อผู้ใช้และรหัสผ่าน");
    const ip = request.headers.get("CF-Connecting-IP") || "unknown", key = await rateKey(env,ip+"|"+username.toLowerCase());
    const u = await env.DB.prepare("SELECT id,username,email,email_verified_at,password_hash,password_salt,role,agent_status,agent_suspended_until,agent_suspension_reason,agent_suspension_image_url,agent_revoked_reason,agent_revoked_image_url,agent_action_at,account_status,suspended_until,restriction_reason,restriction_image_url,restricted_at,created_at FROM users WHERE username=? COLLATE NOCASE LIMIT 1").bind(username).first();
    let ok = false;
    if (u && u.password_hash && u.password_salt) {
      const h = await passwordHash(password,u.password_salt); ok = equal(h.hash,u.password_hash);
    }
    if (!ok) { await failedLogin(env,key); throw new HttpError("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง",401); }
    await env.DB.prepare("DELETE FROM auth_rate_limits WHERE key_hash=?").bind(key).run();
    return createLoginResponse(request,env,u);
  }
  if (path === "/api/auth/logout" && method === "POST") {
    const token = getCookie(request,SESSION_COOKIE);
    if (token) await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await digest(token)).run();
    return json({success:true},200,{"set-cookie":expiredCookie(request)});
  }
  if (path === "/api/auth/google" && method === "POST") {
    if (!env.GOOGLE_CLIENT_ID) throw new HttpError("Google Sign-in ยังไม่ได้ตั้งค่า",503);
    const b = await readJson(request), credential = String(b.credential || "");
    if (!credential || credential.length > 10000) throw new HttpError("ข้อมูลจาก Google ไม่ถูกต้อง");
    const verifyUrl = new URL("https://oauth2.googleapis.com/tokeninfo");
    verifyUrl.searchParams.set("id_token",credential);
    const response = await fetch(verifyUrl);
    if (!response.ok) throw new HttpError("ไม่สามารถยืนยันบัญชี Google ได้",401);
    const t = await response.json();
    if (t.aud !== env.GOOGLE_CLIENT_ID || !["accounts.google.com","https://accounts.google.com"].includes(t.iss) ||
        Number(t.exp || 0)*1000 <= Date.now() || t.email_verified !== "true" || !t.sub) throw new HttpError("บัญชี Google ไม่ผ่านการตรวจสอบ",401);
    let u = await env.DB.prepare("SELECT id,username,email,email_verified_at,role,agent_status,agent_suspended_until,agent_suspension_reason,agent_suspension_image_url,agent_revoked_reason,agent_revoked_image_url,agent_action_at,account_status,suspended_until,restriction_reason,restriction_image_url,restricted_at,created_at FROM users WHERE google_sub=?").bind(t.sub).first();
    if (!u) {
      if (b.accept_terms !== true || b.accept_privacy !== true) throw new HttpError("กรุณายอมรับเงื่อนไขการให้บริการและนโยบายความเป็นส่วนตัวก่อนลงทะเบียนด้วย Google");
      const terms = await pageData(env,"terms"), privacy = await pageData(env,"privacy");
      const email = emailCheck(t.email);
      const existing = email ? await env.DB.prepare("SELECT id FROM users WHERE email=? COLLATE NOCASE").bind(email).first() : null;
      if (existing) throw new HttpError("อีเมลนี้มีบัญชีอยู่แล้ว กรุณาเข้าสู่ระบบด้วยชื่อผู้ใช้และรหัสผ่านก่อน",409);
      const base = String(email || "google-user").split("@")[0].replace(/[^A-Za-z0-9_.-]/g,"").slice(0,16) || "google-user";
      let username = base;
      for (let i=0;i<10;i++) {
        const exists = await env.DB.prepare("SELECT id FROM users WHERE username=? COLLATE NOCASE").bind(username).first();
        if (!exists) break;
        username = base + String(1000 + Math.floor(Math.random()*9000));
      }
      const uid = await createUser(env,{username,email,googleSub:t.sub,termsVersion:terms?.version||"1.0",privacyVersion:privacy?.version||"1.0"});
      await createAdminAlert(env,ctx,{type:"member_registration",title:"มีสมาชิกใหม่สมัครผ่าน Google",message:"สมาชิก "+username+" สมัครบัญชี CREAMYU ผ่าน Google",entity_type:"user",entity_id:uid,link_url:"/admin"});
      u = await env.DB.prepare("SELECT id,username,email,email_verified_at,role,agent_status,agent_suspended_until,agent_suspension_reason,agent_suspension_image_url,agent_revoked_reason,agent_revoked_image_url,agent_action_at,account_status,suspended_until,restriction_reason,restriction_image_url,restricted_at,created_at FROM users WHERE id=?").bind(uid).first();
    }
    await env.DB.prepare("UPDATE users SET email_verified_at=COALESCE(email_verified_at,datetime('now')) WHERE id=? AND email IS NOT NULL").bind(u.id).run();
    u = await env.DB.prepare("SELECT id,username,email,email_verified_at,role,agent_status,created_at FROM users WHERE id=?").bind(u.id).first();
    return createLoginResponse(request,env,u);
  }

  if(path==="/api/auth/mfa/pending"&&method==="GET"){
    const token=getCookie(request,"creamyu_auth_challenge");
    if(!token)return json({success:true,active:false});
    const challenge=await env.DB.prepare("SELECT purpose,method,verified_at,expires_at FROM auth_challenges WHERE challenge_hash=?").bind(await digest(token)).first();
    if(!challenge||sqlTimeMs(challenge.expires_at)<=Date.now())return json({success:true,active:false});
    return json({success:true,active:true,purpose:challenge.purpose,method:challenge.method,verified:!!challenge.verified_at,expires_in:Math.max(0,Math.floor((sqlTimeMs(challenge.expires_at)-Date.now())/1000))});
  }
  if(path==="/api/auth/mfa/cancel"&&method==="POST"){
    const token=getCookie(request,"creamyu_auth_challenge");
    if(token)await env.DB.prepare("DELETE FROM auth_challenges WHERE challenge_hash=?").bind(await digest(token)).run();
    return jsonWithCookies({success:true},200,[expiredAuthChallengeCookie(request)]);
  }
  if(path==="/api/auth/mfa/verify"&&method==="POST"){
    const challenge=await requireAuthChallenge(request,env,"login"),body=await readJson(request);
    if(challenge.method!=="totp"||!challenge.user_id)throw new HttpError("คำขอยืนยันตัวตนไม่ถูกต้อง",400);
    const ip=request.headers.get("CF-Connecting-IP")||"unknown";
    const mfaKey=await rateKey(env,"mfa-login|"+ip+"|"+challenge.user_id);
    const verified=await verifyUserMfa(env,challenge.user_id,String(body.code||""));
    if(!verified.ok){
      await failedLogin(env,mfaKey);
      await env.DB.prepare("UPDATE auth_challenges SET attempts=attempts+1 WHERE challenge_hash=?").bind(challenge.challenge_hash).run();
      throw new HttpError("รหัสยืนยันไม่ถูกต้อง หรือรหัสสำรองถูกใช้ไปแล้ว",401);
    }
    await env.DB.prepare("DELETE FROM auth_rate_limits WHERE key_hash=?").bind(mfaKey).run();
    await env.DB.prepare("DELETE FROM auth_challenges WHERE challenge_hash=?").bind(challenge.challenge_hash).run();
    const sessionCookie=await createSession(request,env,challenge.user_id);
    const cookies=[sessionCookie,expiredAuthChallengeCookie(request)];
    const rememberDevice=body.remember_device===true;
    if(rememberDevice)cookies.push(await issueMfaTrustedDevice(request,env,challenge.user_id));
    await audit(env,challenge.user_id,"auth.mfa.login.verify","user",challenge.user_id,{recovery_code:verified.recovery,remembered_device:rememberDevice});
    return jsonWithCookies({success:true},200,cookies);
  }

  if(path==="/api/auth/password-reset/start"&&method==="POST"){
    const body=await readJson(request),email=emailCheck(body.email);
    if(!email)throw new HttpError("กรุณากรอกอีเมลให้ถูกต้อง");
    const ip=request.headers.get("CF-Connecting-IP")||"unknown";
    const limitKey=await rateKey(env,"password-reset|"+ip+"|"+email);
    await failedLogin(env,limitKey);
    const user=await env.DB.prepare("SELECT id,email,email_verified_at FROM users WHERE email=? COLLATE NOCASE LIMIT 1").bind(email).first();
    const mfa=user?await env.DB.prepare("SELECT enabled_at FROM user_mfa WHERE user_id=?").bind(user.id).first():null;
    let method="email",proofHash=null;
    if(user&&mfa?.enabled_at){
      method="totp";
      const notice=sendResetNotice(env,email,"password_reset_2fa_notice").catch(error=>console.error("creamyu_password_reset_notice_failed",error&&error.message?error.message:"unknown"));
      if(ctx&&typeof ctx.waitUntil==="function")ctx.waitUntil(notice);else await notice;
    }else if(user){
      const otp=String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,"0");
      proofHash=await emailOtpHash(env,user.id,email,otp);
      const delivery=sendGmailOtp(env,email,otp,"password_reset").catch(error=>console.error("creamyu_password_reset_otp_failed",error&&error.message?error.message:"unknown"));
      if(ctx&&typeof ctx.waitUntil==="function")ctx.waitUntil(delivery);else await delivery;
    }
    const challenge=await createAuthChallenge(request,env,user?.id||null,"password_reset",method,email,proofHash);
    return json({success:true,message:"หากอีเมลนี้ผูกกับบัญชี CREAMYU ระบบจะส่งวิธียืนยันตัวตนไปยังช่องทางที่ลงทะเบียนไว้ กรุณาตรวจสอบอีเมลของคุณ"},200,{"set-cookie":challenge.cookie});
  }
  if(path==="/api/auth/password-reset/verify"&&method==="POST"){
    const challenge=await requireAuthChallenge(request,env,"password_reset"),body=await readJson(request);
    const code=String(body.code||"").trim();
    if(challenge.verified_at)throw new HttpError("รหัสนี้ได้รับการยืนยันแล้ว กรุณาตั้งรหัสผ่านใหม่ต่อได้เลย",409);
    const ip=request.headers.get("CF-Connecting-IP")||"unknown";
    const resetVerifyKey=await rateKey(env,"password-reset-verify|"+ip+"|"+String(challenge.email||"unknown"));
    let valid=false;
    if(challenge.user_id){
      if(challenge.method==="totp"){
        const verified=await verifyUserMfa(env,challenge.user_id,code);
        valid=verified.ok;
      }else if(challenge.method==="email"&&/^\d{6}$/.test(code)){
        const expected=await emailOtpHash(env,challenge.user_id,challenge.email,code);
        valid=!!challenge.proof_hash&&equal(expected,challenge.proof_hash);
      }
    }
    if(!valid){
      await failedLogin(env,resetVerifyKey);
      await env.DB.prepare("UPDATE auth_challenges SET attempts=attempts+1 WHERE challenge_hash=?").bind(challenge.challenge_hash).run();
      throw new HttpError("รหัสยืนยันไม่ถูกต้อง กรุณาตรวจสอบแล้วลองอีกครั้ง",401);
    }
    await env.DB.prepare("DELETE FROM auth_rate_limits WHERE key_hash=?").bind(resetVerifyKey).run();
    await env.DB.prepare("UPDATE auth_challenges SET verified_at=datetime('now'),proof_hash=NULL WHERE challenge_hash=?").bind(challenge.challenge_hash).run();
    return json({success:true});
  }
  if(path==="/api/auth/password-reset/complete"&&method==="POST"){
    const challenge=await requireAuthChallenge(request,env,"password_reset"),body=await readJson(request);
    if(!challenge.verified_at||Date.now()-sqlTimeMs(challenge.verified_at)>5*60*1000)throw new HttpError("การยืนยันตัวตนหมดอายุ กรุณาเริ่มกู้รหัสผ่านใหม่",410);
    if(!challenge.user_id)throw new HttpError("ไม่สามารถยืนยันข้อมูลบัญชีได้ กรุณาเริ่มขั้นตอนใหม่",401);
    const password=String(body.password||""),confirm=String(body.confirm||"");
    validatePassword(password);
    if(password!==confirm)throw new HttpError("รหัสผ่านและการยืนยันไม่ตรงกัน");
    const user=await env.DB.prepare("SELECT id,email FROM users WHERE id=? AND email=? COLLATE NOCASE").bind(challenge.user_id,challenge.email).first();
    if(!user)throw new HttpError("ไม่สามารถยืนยันข้อมูลบัญชีได้ กรุณาเริ่มขั้นตอนใหม่",401);
    const hashed=await passwordHash(password);
    await env.DB.prepare("UPDATE users SET password_hash=?,password_salt=?,email_verified_at=COALESCE(email_verified_at,datetime('now')),updated_at=datetime('now') WHERE id=?").bind(hashed.hash,hashed.salt,user.id).run();
    await env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(user.id).run();
    await env.DB.prepare("DELETE FROM mfa_trusted_devices WHERE user_id=?").bind(user.id).run();
    await env.DB.prepare("DELETE FROM auth_challenges WHERE user_id=?").bind(user.id).run();
    await env.DB.prepare("DELETE FROM auth_rate_limits WHERE key_hash IN (?,?)")
      .bind(await digest("password-reset|"+(request.headers.get("CF-Connecting-IP")||"unknown")+"|"+challenge.email),await digest("password-reset-verify|"+(request.headers.get("CF-Connecting-IP")||"unknown")+"|"+challenge.email)).run();
    await audit(env,user.id,"auth.password.reset","user",user.id);
    if(ctx&&typeof ctx.waitUntil==="function")ctx.waitUntil(sendResetNotice(env,user.email,"password_reset_complete").catch(error=>console.error("creamyu_password_reset_notice_failed",error&&error.message?error.message:"unknown")));
    return jsonWithCookies({success:true,message:"ตั้งรหัสผ่านใหม่สำเร็จ กรุณาเข้าสู่ระบบอีกครั้ง"},200,[expiredCookie(request),expiredAuthChallengeCookie(request),expiredMfaTrustedDeviceCookie(request)]);
  }

  if(path==="/api/account/2fa"&&method==="GET"){
    const user=await userRequired(request,env);
    const [mfa,codes]=await Promise.all([
      env.DB.prepare("SELECT enabled_at FROM user_mfa WHERE user_id=?").bind(user.id).first(),
      env.DB.prepare("SELECT COUNT(*) AS total FROM mfa_recovery_codes WHERE user_id=? AND used_at IS NULL").bind(user.id).first()
    ]);
    return json({success:true,enabled:!!mfa?.enabled_at,recovery_codes_remaining:Number(codes?.total||0),email_verified:!!user.email_verified_at});
  }
  if(path==="/api/account/2fa/setup/start"&&method==="POST"){
    const user=await userRequired(request,env);
    if(!user.email||!user.email_verified_at)throw new HttpError("กรุณาผูกและยืนยันอีเมลในบัญชีของฉันก่อนเปิดใช้งาน 2FA",409);
    const active=await env.DB.prepare("SELECT enabled_at FROM user_mfa WHERE user_id=?").bind(user.id).first();
    if(active?.enabled_at)throw new HttpError("บัญชีนี้เปิดใช้งาน 2FA อยู่แล้ว",409);
    const ip=request.headers.get("CF-Connecting-IP")||"unknown",limitKey=await rateKey(env,"mfa-setup|"+ip+"|"+user.id);
    await failedLogin(env,limitKey);
    const otp=String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,"0");
    const proof=await emailOtpHash(env,user.id,user.email,otp);
    await sendGmailOtp(env,user.email,otp,"mfa_setup");
    const challenge=await createAuthChallenge(request,env,user.id,"mfa_setup","email",user.email,proof);
    return json({success:true,expires_in:600},200,{"set-cookie":challenge.cookie});
  }
  if(path==="/api/account/2fa/setup/verify-email"&&method==="POST"){
    const user=await userRequired(request,env),challenge=await requireAuthChallenge(request,env,"mfa_setup"),body=await readJson(request),code=String(body.code||"").trim();
    if(challenge.user_id!==user.id||challenge.method!=="email"||!/^\d{6}$/.test(code))throw new HttpError("คำขอยืนยันตัวตนไม่ถูกต้อง",401);
    const expected=await emailOtpHash(env,user.id,challenge.email,code);
    if(!challenge.proof_hash||!equal(expected,challenge.proof_hash)){
      await env.DB.prepare("UPDATE auth_challenges SET attempts=attempts+1 WHERE challenge_hash=?").bind(challenge.challenge_hash).run();
      throw new HttpError("รหัส OTP ไม่ถูกต้อง กรุณาตรวจสอบอีเมลแล้วลองอีกครั้ง",401);
    }
    await env.DB.prepare("UPDATE auth_challenges SET verified_at=datetime('now'),proof_hash=NULL WHERE challenge_hash=?").bind(challenge.challenge_hash).run();
    return json({success:true});
  }
  if(path==="/api/account/2fa/setup/secret"&&method==="POST"){
    const user=await userRequired(request,env),challenge=await requireAuthChallenge(request,env,"mfa_setup");
    if(challenge.user_id!==user.id||!challenge.verified_at||Date.now()-sqlTimeMs(challenge.verified_at)>5*60*1000)throw new HttpError("กรุณายืนยันอีเมลก่อนตั้งค่า Authenticator",401);
    const existing=await env.DB.prepare("SELECT enabled_at FROM user_mfa WHERE user_id=?").bind(user.id).first();
    if(existing?.enabled_at)throw new HttpError("บัญชีนี้เปิดใช้งาน 2FA อยู่แล้ว",409);
    const secret=crypto.getRandomValues(new Uint8Array(20)),secretText=base32Encode(secret),secretEnc=await encryptMfaSecret(env,secret);
    const expires=new Date(Date.now()+10*60*1000).toISOString().replace("T"," ").replace(/\.\d{3}Z$/,"");
    await env.DB.prepare("INSERT INTO user_mfa(user_id,secret_enc,enabled_at,last_accepted_step,setup_expires_at) VALUES(?,?,NULL,NULL,?) ON CONFLICT(user_id) DO UPDATE SET secret_enc=excluded.secret_enc,enabled_at=NULL,last_accepted_step=NULL,setup_expires_at=excluded.setup_expires_at,updated_at=datetime('now')")
      .bind(user.id,secretEnc,expires).run();
    const label=encodeURIComponent("CREAMYU:"+user.username),issuer=encodeURIComponent("CREAMYU");
    const uri="otpauth://totp/"+label+"?secret="+secretText+"&issuer="+issuer+"&algorithm=SHA1&digits=6&period=30";
    return json({success:true,secret:secretText,otpauth_url:uri,expires_in:600});
  }
  if(path==="/api/account/2fa/setup/confirm"&&method==="POST"){
    const user=await userRequired(request,env),body=await readJson(request),code=String(body.code||"").trim();
    const mfa=await env.DB.prepare("SELECT secret_enc,setup_expires_at,enabled_at FROM user_mfa WHERE user_id=?").bind(user.id).first();
    if(!mfa||mfa.enabled_at||!mfa.setup_expires_at||sqlTimeMs(mfa.setup_expires_at)<=Date.now())throw new HttpError("การตั้งค่า Authenticator หมดอายุ กรุณาเริ่มใหม่",410);
    const secret=await decryptMfaSecret(env,mfa.secret_enc),verified=await verifyTotpSecret(secret,code,null);
    if(!verified.ok)throw new HttpError("รหัสจาก Authenticator ไม่ถูกต้อง กรุณาตรวจสอบแล้วลองอีกครั้ง",401);
    const updated=await env.DB.prepare("UPDATE user_mfa SET enabled_at=datetime('now'),last_accepted_step=?,setup_expires_at=NULL,updated_at=datetime('now') WHERE user_id=? AND enabled_at IS NULL AND setup_expires_at>datetime('now')").bind(verified.step,user.id).run();
    if(!updated.meta.changes)throw new HttpError("การตั้งค่า Authenticator หมดอายุ กรุณาเริ่มใหม่",410);
    const recoveryCodes=[],statements=[];
    for(let i=0;i<10;i++){
      const raw=hex(crypto.getRandomValues(new Uint8Array(10))).toUpperCase(),display=raw.match(/.{1,4}/g).join("-");
      recoveryCodes.push(display);
      statements.push(env.DB.prepare("INSERT INTO mfa_recovery_codes(id,user_id,code_hash) VALUES(?,?,?)").bind(randomId(),user.id,await digest(raw)));
    }
    await env.DB.batch(statements);
    const pending=getCookie(request,"creamyu_auth_challenge");
    if(pending)await env.DB.prepare("DELETE FROM auth_challenges WHERE challenge_hash=?").bind(await digest(pending)).run();
    await audit(env,user.id,"account.mfa.enable","user",user.id);
    return jsonWithCookies({success:true,recovery_codes:recoveryCodes},200,[expiredAuthChallengeCookie(request)]);
  }
  if(path==="/api/account/2fa/disable"&&method==="POST"){
    const user=await userRequired(request,env),body=await readJson(request);
    const verified=await verifyUserMfa(env,user.id,String(body.code||""));
    if(!verified.ok)throw new HttpError("รหัส Authenticator หรือรหัสสำรองไม่ถูกต้อง",401);
    await env.DB.prepare("DELETE FROM user_mfa WHERE user_id=?").bind(user.id).run();
    await env.DB.prepare("DELETE FROM mfa_recovery_codes WHERE user_id=?").bind(user.id).run();
    await env.DB.prepare("DELETE FROM mfa_trusted_devices WHERE user_id=?").bind(user.id).run();
    await env.DB.prepare("DELETE FROM auth_challenges WHERE user_id=? AND purpose='login'").bind(user.id).run();
    await audit(env,user.id,"account.mfa.disable","user",user.id,{recovery_code:verified.recovery});
    return jsonWithCookies({success:true},200,[expiredMfaTrustedDeviceCookie(request)]);
  }

  if (path === "/api/banners" && method === "GET") {
    const rows = await env.DB.prepare("SELECT id,title,subtitle,image_url,link_url,sort_order,width_percent,height_px,overlay_opacity,text_size_px,text_color,text_outline_color,text_outline_width_px,aspect_ratio FROM banners WHERE active=1 ORDER BY sort_order,id LIMIT 12").all();
    return json({success:true,banners:rows.results||[]});
  }
  
  if (path === "/api/announcements" && method === "GET") {
    const rows=await env.DB.prepare("SELECT id,title,active,created_at,updated_at FROM announcements WHERE active=1 ORDER BY updated_at DESC,created_at DESC LIMIT 100").all();
    return json({success:true,announcements:rows.results||[]});
  }
  const publicAnnouncement=path.match(/^\/api\/announcements\/([^/]+)$/);
  if (publicAnnouncement && method === "GET") {
    const id=decodeURIComponent(publicAnnouncement[1]),announcement=await env.DB.prepare("SELECT id,title,html_content,active,created_at,updated_at FROM announcements WHERE id=? AND active=1").bind(id).first();
    if(!announcement)throw new HttpError("ไม่พบประกาศ",404);
    const files=await env.DB.prepare("SELECT id,file_name,mime_type,file_size,created_at FROM announcement_attachments WHERE announcement_id=? ORDER BY created_at,id").bind(id).all();
    return json({success:true,announcement,attachments:files.results||[]});
  }
  const announcementFile=path.match(/^\/api\/announcement-files\/([^/]+)$/);
  if (announcementFile && (method === "GET" || method === "HEAD")) {
    const file=await env.DB.prepare("SELECT f.object_key,f.file_name,f.mime_type,a.active FROM announcement_attachments f JOIN announcements a ON a.id=f.announcement_id WHERE f.id=?").bind(decodeURIComponent(announcementFile[1])).first();
    if(!file)throw new HttpError("ไม่พบไฟล์แนบ",404);
    if(!file.active){const viewer=await currentUser(request,env);if(viewer?.role!=="admin")throw new HttpError("ไม่พบไฟล์แนบ",404);}
    const download=url.searchParams.get("download")==="1";
    const safeName=String(file.file_name||"download").replace(/[^\x20-\x7E]|["\\]/g,"_");
    const disposition=(download?"attachment":"inline")+'; filename="'+safeName+'"; '+"filename*=UTF-8''"+encodeURIComponent(file.file_name||"download");
    const headers=new Headers({
      "content-type":file.mime_type,
      "content-disposition":disposition,
      "cache-control":"private, no-store",
      "x-content-type-options":"nosniff",
      "accept-ranges":"bytes",
      "cross-origin-resource-policy":"same-origin"
    });
    if(method==="HEAD"){
      const head=await env.ASSETS.head(file.object_key);
      if(!head)throw new HttpError("ไม่พบไฟล์ในพื้นที่จัดเก็บ",404);
      headers.set("content-length",String(head.size));
      return new Response(null,{status:200,headers});
    }
    const rangeHeaders=request.headers.has("If-Range")?undefined:request.headers;
    let object;
    try {
      object=await env.ASSETS.get(file.object_key,{range:rangeHeaders});
    } catch(error) {
      if(error instanceof Error && error.message.endsWith("(10039)")){
        const head=await env.ASSETS.head(file.object_key);
        if(!head)throw new HttpError("ไม่พบไฟล์ในพื้นที่จัดเก็บ",404);
        return new Response("Range Not Satisfiable",{status:416,headers:{"Content-Range":"bytes */"+head.size,"Accept-Ranges":"bytes"}});
      }
      throw error;
    }
    if(!object)throw new HttpError("ไม่พบไฟล์ในพื้นที่จัดเก็บ",404);
    headers.set("content-length",String(object.range?.length??object.size));
    const range=object.range;
    if(range && typeof range.offset==="number" && typeof range.length==="number" && range.length>0 && range.length<object.size){
      headers.set("content-range",`bytes ${range.offset}-${range.offset+range.length-1}/${object.size}`);
      return new Response(object.body,{status:206,headers});
    }
    return new Response(object.body,{status:200,headers});
  }

  if (path === "/api/agent/status" && method === "GET") {
    const u = await userRequired(request,env);
    const status=u.agent_suspended_until?"suspended":(u.agent_status==="none"&&u.agent_revoked_reason?"revoked":u.agent_status||"none");
    return json({success:true,status,is_agent:isActiveAgent(u),suspended_until:u.agent_suspended_until||null,suspension_reason:u.agent_suspension_reason||null,suspension_image_url:u.agent_suspension_image_url||null,revoked_reason:u.agent_revoked_reason||null,revoked_image_url:u.agent_revoked_image_url||null});
  }
  if (path === "/api/agent/apply" && method === "POST") {
    const u = await userRequired(request,env);
    if (isActiveAgent(u)) throw new HttpError("บัญชีของคุณเป็นตัวแทนจำหน่ายอยู่แล้ว");
    if (u.agent_status==="pending") throw new HttpError("คำขอสมัครตัวแทนของคุณอยู่ระหว่างตรวจสอบ");
    const b = await readJson(request);
    const note = String(b.note||"").trim().slice(0,500);
    await env.DB.prepare("UPDATE users SET agent_status='pending',agent_suspended_until=NULL,agent_suspension_reason=NULL,agent_suspension_image_url=NULL,agent_revoked_reason=NULL,agent_revoked_image_url=NULL,agent_action_at=NULL,updated_at=datetime('now') WHERE id=?").bind(u.id).run();
    await createAdminAlert(env,ctx,{type:"agent_application",title:"มีคำขอสมัครตัวแทนใหม่",message:"ผู้ใช้ "+u.username+(note?" · "+note:""),entity_type:"user",entity_id:u.id,link_url:"/admin"});
    await audit(env,u.id,"agent.apply","user",u.id);
    await createUserNotification(env,u.id,{title:"ได้รับคำขอตัวแทนจำหน่ายแล้ว",message:"คำขอสมัครตัวแทนของคุณถูกส่งเรียบร้อยและกำลังรอแอดมินตรวจสอบ",link_url:"/agent",category:"agent"},ctx,{push:true,email:true});
    return json({success:true,status:"pending"});
  }
  if (path === "/api/wallet" && method === "GET") {
    const u = await userRequired(request,env);
    const [wallet,transactions,deposits] = await Promise.all([
      env.DB.prepare("SELECT balance_satang FROM wallets WHERE user_id=?").bind(u.id).first(),
      env.DB.prepare("SELECT id,type,amount_satang,status,reference,description,created_at FROM wallet_transactions WHERE user_id=? ORDER BY created_at DESC LIMIT 50").bind(u.id).all(),
      env.DB.prepare("SELECT id,amount_satang,status,CASE WHEN slip_key IS NOT NULL THEN 1 ELSE 0 END AS has_slip,review_note,created_at,reviewed_at FROM wallet_deposits WHERE user_id=? ORDER BY created_at DESC LIMIT 20").bind(u.id).all()
    ]);
    return json({success:true,balance_satang:Number(wallet?.balance_satang||0),transactions:transactions.results||[],deposits:deposits.results||[]});
  }
  if (path === "/api/wallet/deposits" && method === "POST") {
    const u = await userRequired(request,env), b = await readJson(request);
    const amount = satang(b.amount_satang);
    if (amount<1000 || amount>100000000) throw new HttpError("จำนวนเติมเครดิตต้องอยู่ระหว่าง 10 ถึง 1,000,000 บาท");
    const did = randomId();
    await env.DB.prepare("INSERT INTO wallet_deposits(id,user_id,amount_satang,status) VALUES(?,?,?,'pending_review')").bind(did,u.id,amount).run();
    await createUserNotification(env,u.id,{title:"สร้างรายการเติมเครดิตแล้ว",message:"รายการเติมเครดิต "+(amount/100).toFixed(2)+" บาท รอแนบหลักฐานและตรวจสอบ",link_url:"/wallet",category:"wallet"},ctx,{push:true,email:true});
    return json({success:true,deposit:{id:did,amount_satang:amount}},201);
  }
  const walletDepositRoute = path.match(/^\/api\/wallet\/deposits\/([^/]+)\/(qr|slip)$/);
  if (walletDepositRoute) {
    const u = await userRequired(request,env), depositId=decodeURIComponent(walletDepositRoute[1]);
    const deposit=await env.DB.prepare("SELECT * FROM wallet_deposits WHERE id=? AND user_id=?").bind(depositId,u.id).first();
    if (!deposit) throw new HttpError("ไม่พบรายการเติมเครดิต",404);
    if (walletDepositRoute[2]==="qr" && method==="POST") {
      const pp=String(await setting(env,"promptpay_id")).replace(/\D/g,"");
      if (!env.THUNDER_API_KEY || !pp) throw new HttpError("ระบบ QR พร้อมเพย์ยังไม่ได้ตั้งค่า กรุณาติดต่อแอดมิน",503);
      if (deposit.slip_key || deposit.status!=="pending_review") throw new HttpError("รายการนี้ไม่สามารถสร้าง QR เพิ่มได้");
      const res=await fetch("https://api.thunder.in.th/v1/qr/generate",{method:"POST",headers:{"authorization":"Bearer "+env.THUNDER_API_KEY,"content-type":"application/json"},body:JSON.stringify({type:"PROMPTPAY",msisdn:pp,amount:(deposit.amount_satang/100).toFixed(2)})});
      let data={};try{data=await res.json()}catch{}
      if(!res.ok||data.status!==200||!data.data?.image||!data.data?.mime){console.error("thunder_wallet_qr_failed",res.status);throw new HttpError("ไม่สามารถสร้าง QR พร้อมเพย์ได้ กรุณาติดต่อแอดมิน",502)}
      return json({success:true,image:data.data.image,mime:data.data.mime});
    }
    if(walletDepositRoute[2]==="slip" && method==="POST") {
      if(deposit.slip_key || deposit.status!=="pending_review") throw new HttpError("รายการนี้ได้รับหลักฐานแล้วหรือถูกตรวจสอบแล้ว");
      const form=await request.formData(),file=form.get("slip");
      if(!(file instanceof File)||file.size<1||file.size>MAX_SLIP_BYTES) throw new HttpError("กรุณาเลือกไฟล์สลิปขนาดไม่เกิน 5 MB");
      const bytes=new Uint8Array(await file.arrayBuffer()),mime=await slipMime(bytes);
      if(!mime) throw new HttpError("รองรับเฉพาะไฟล์ JPG, PNG หรือ WEBP");
      const fileHash=await digest(bytes);
      const duplicate=await env.DB.prepare("SELECT id FROM payments WHERE slip_sha256=? UNION SELECT id FROM wallet_deposits WHERE slip_sha256=? LIMIT 1").bind(fileHash,fileHash).first();
      if(duplicate) throw new HttpError("ไฟล์สลิปนี้เคยถูกใช้ยืนยันรายการอื่นแล้ว กรุณาเลือกสลิปของรายการเติมเครดิตนี้ที่ยังไม่เคยส่ง",409);
      const suffix=mime==="image/png"?"png":mime==="image/webp"?"webp":"jpg", key="wallet-slips/"+u.id+"/"+depositId+"/"+randomId()+"."+suffix;
      await env.ASSETS.put(key,bytes,{httpMetadata:{contentType:mime,cacheControl:"private, no-store"},customMetadata:{depositId,userId:u.id}});
      const result=await env.DB.prepare("UPDATE wallet_deposits SET slip_key=?,slip_sha256=? WHERE id=? AND user_id=? AND slip_key IS NULL AND status='pending_review'").bind(key,fileHash,depositId,u.id).run();
      if(!result.meta.changes){await env.ASSETS.delete(key);throw new HttpError("ไม่สามารถส่งสลิปสำหรับรายการนี้ได้")}
      await createAdminAlert(env,ctx,{type:"wallet_deposit",title:"มีรายการเติมเครดิตรอตรวจสอบ",message:"ผู้ใช้ "+u.username+" · จำนวน "+(deposit.amount_satang/100).toFixed(2)+" บาท",entity_type:"wallet_deposit",entity_id:depositId,link_url:"/admin"});
      await createUserNotification(env,u.id,{title:"ได้รับสลิปเติมเครดิตแล้ว",message:"รายการเติมเครดิต "+(deposit.amount_satang/100).toFixed(2)+" บาท ได้รับหลักฐานแล้วและกำลังรอการตรวจสอบ",link_url:"/wallet",category:"wallet"},ctx,{push:true,email:true});
      return json({success:true});
    }
  }

  const publicPage = path.match(/^\/api\/pages\/(terms|privacy)$/);
  if (publicPage && method === "GET") {
    const page = await pageData(env,publicPage[1]);
    if (!page) throw new HttpError("ไม่พบเนื้อหา",404);
    return json({success:true,page});
  }

  if (path === "/api/games" && method === "GET") {
    const all = url.searchParams.get("all")==="1";
    if (all) await adminRequired(request,env);
    const rows = await env.DB.prepare("SELECT g.*, (SELECT MIN(retail_price_satang) FROM packages p WHERE p.game_id=g.id AND p.active=1) AS starting_price_satang FROM games g "+(all?"":"WHERE g.is_active=1 ")+"ORDER BY g.sort_order,g.name").all();
    return json({success:true,games:(rows.results || []).map(g=>Object.assign({},g,{is_active:!!g.is_active,is_featured:!!g.is_featured}))});
  }
  const game = path.match(/^\/api\/games\/([^/]+)$/);
  if (game && method === "GET") {
    const g = await env.DB.prepare("SELECT id,slug,name,description,package_description,image_url,is_featured,is_active,player_id_enabled,card_style,card_image_fit,card_image_ratio,card_image_position,card_radius,card_image_radius FROM games WHERE id=? AND is_active=1").bind(decodeURIComponent(game[1])).first();
    if (!g) throw new HttpError("ไม่พบเกมที่เลือก",404);
    const viewer = await currentUser(request,env);
    const isAgent = isActiveAgent(viewer);
    const [countries,ps] = await Promise.all([
      env.DB.prepare("SELECT id,country_code,name,sort_order FROM game_countries WHERE game_id=? AND active=1 ORDER BY sort_order,id").bind(g.id).all(),
      env.DB.prepare("SELECT p.id,p.name,p.detail,p.image_url,p.icon_size_px,p.country_id,c.name AS country_name,p.retail_price_satang,p.agent_price_satang,p.promo_price_satang,p.promo_active,p.promo_starts_at,p.promo_ends_at,CASE WHEN ?=1 AND p.agent_price_satang>0 THEN p.agent_price_satang WHEN p.promo_active=1 AND p.promo_price_satang>0 AND (p.promo_starts_at IS NULL OR p.promo_starts_at<=datetime('now')) AND (p.promo_ends_at IS NULL OR p.promo_ends_at>=datetime('now')) THEN p.promo_price_satang ELSE p.retail_price_satang END AS price_satang,CASE WHEN p.promo_active=1 AND p.promo_price_satang>0 AND (p.promo_starts_at IS NULL OR p.promo_starts_at<=datetime('now')) AND (p.promo_ends_at IS NULL OR p.promo_ends_at>=datetime('now')) THEN 1 ELSE 0 END AS is_promo FROM packages p LEFT JOIN game_countries c ON c.id=p.country_id WHERE p.game_id=? AND p.active=1 ORDER BY COALESCE(c.sort_order,0),COALESCE(c.name,''),p.sort_order,p.id").bind(isAgent?1:0,g.id).all()
    ]);
    const fields = await env.DB.prepare("SELECT f.field_key,f.label,f.input_type,f.placeholder,f.required,f.max_files,f.options,f.sort_order,s.country_id FROM game_input_fields f LEFT JOIN game_input_field_scopes s ON s.field_id=f.id WHERE f.game_id=? AND f.active=1 ORDER BY f.sort_order,f.id").bind(g.id).all();
    return json({success:true,game:g,is_agent:isAgent,countries:countries.results||[],packages:ps.results || [],fields:(fields.results||[]).map(x=>Object.assign({},x,{required:!!x.required,options:(()=>{try{const parsed=JSON.parse(x.options||"[]");return Array.isArray(parsed)?parsed:[]}catch{return[]}})()}))});
  }

  if(path==="/api/reviews/public"&&method==="GET"){
    const requestedLimit=Number.parseInt(url.searchParams.get("limit")||"30",10);
    const requestedOffset=Number.parseInt(url.searchParams.get("offset")||"0",10);
    const limit=Number.isFinite(requestedLimit)?Math.min(100,Math.max(1,requestedLimit)):30;
    const offset=Number.isFinite(requestedOffset)?Math.max(0,requestedOffset):0;
    const [count,rows]=await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS total FROM order_reviews").first(),
      env.DB.prepare("SELECT r.id,r.rating,r.review_text,r.created_at,o.game_name_snapshot,o.package_name_snapshot,COALESCE(NULLIF((SELECT ca.display_name FROM connected_accounts ca WHERE ca.user_id=u.id AND ca.display_name IS NOT NULL AND ca.display_name<>'' ORDER BY CASE WHEN ca.provider='google' THEN 0 ELSE 1 END,ca.updated_at DESC LIMIT 1),''),NULLIF(u.username,''),'สมาชิก CREAMYU') AS display_name,(SELECT ca.avatar_url FROM connected_accounts ca WHERE ca.user_id=u.id AND ca.avatar_url IS NOT NULL AND ca.avatar_url<>'' ORDER BY CASE WHEN ca.provider='google' THEN 0 ELSE 1 END,ca.updated_at DESC LIMIT 1) AS avatar_url FROM order_reviews r JOIN orders o ON o.id=r.order_id LEFT JOIN users u ON u.id=r.user_id ORDER BY r.created_at DESC,r.id DESC LIMIT ? OFFSET ?").bind(limit,offset).all()
    ]);
    return json({success:true,total:Number(count?.total||0),reviews:rows.results||[],limit,offset});
  }
  if(path==="/api/reviews/pending"&&method==="GET"){
    const user=await userRequired(request,env);
    const preferredOrderId=String(url.searchParams.get("order_id")||"").trim();
    const promptQuery=preferredOrderId
      ? env.DB.prepare("SELECT p.order_id,p.created_at,o.order_no,o.game_name_snapshot,o.package_name_snapshot,o.total_satang,g.image_url FROM order_review_prompts p JOIN orders o ON o.id=p.order_id LEFT JOIN games g ON g.id=o.game_id WHERE p.user_id=? AND p.order_id=? AND p.status IN ('pending','dismissed') AND NOT EXISTS(SELECT 1 FROM order_reviews r WHERE r.order_id=p.order_id) LIMIT 1").bind(user.id,preferredOrderId).all()
      : env.DB.prepare("SELECT p.order_id,p.created_at,o.order_no,o.game_name_snapshot,o.package_name_snapshot,o.total_satang,g.image_url FROM order_review_prompts p JOIN orders o ON o.id=p.order_id LEFT JOIN games g ON g.id=o.game_id WHERE p.user_id=? AND p.status IN ('pending','dismissed') AND NOT EXISTS(SELECT 1 FROM order_reviews r WHERE r.order_id=p.order_id) ORDER BY p.created_at ASC LIMIT 10").bind(user.id).all();
    const [rows,setting]=await Promise.all([
      promptQuery,
      env.DB.prepare("SELECT value FROM site_settings WHERE key='review_facebook_url'").first()
    ]);
    return json({success:true,prompts:rows.results||[],facebook_url:setting?.value||"https://www.facebook.com/share/1K8dtTvccY/?mibextid=wwXIfr"});
  }
  if(path==="/api/reviews"&&method==="GET"){
    const user=await userRequired(request,env);
    const rows=await env.DB.prepare("SELECT r.id,r.order_id,r.rating,r.review_text,r.created_at,o.order_no,o.game_name_snapshot,o.package_name_snapshot,o.total_satang,g.image_url FROM order_reviews r JOIN orders o ON o.id=r.order_id LEFT JOIN games g ON g.id=o.game_id WHERE r.user_id=? ORDER BY r.created_at DESC LIMIT 200").bind(user.id).all();
    return json({success:true,reviews:rows.results||[]});
  }
  const reviewDismissRoute=path.match(/^\/api\/reviews\/prompts\/([^/]+)\/dismiss$/);
  if(reviewDismissRoute&&method==="POST"){
    const user=await userRequired(request,env),orderId=decodeURIComponent(reviewDismissRoute[1]);
    await env.DB.prepare("UPDATE order_review_prompts SET status='dismissed',updated_at=datetime('now') WHERE order_id=? AND user_id=? AND status='pending' AND NOT EXISTS(SELECT 1 FROM order_reviews WHERE order_id=?)").bind(orderId,user.id,orderId).run();
    return json({success:true});
  }
  const reviewSubmitRoute=path.match(/^\/api\/reviews\/([^/]+)$/);
  if(reviewSubmitRoute&&method==="POST"){
    const user=await userRequired(request,env),orderId=decodeURIComponent(reviewSubmitRoute[1]),body=await readJson(request);
    const rating=Number(body.rating),reviewText=String(body.review_text||"").trim();
    if(!Number.isInteger(rating)||rating<1||rating>5)throw new HttpError("กรุณาเลือกคะแนน 1–5 ดาว");
    if(reviewText.length<1||reviewText.length>2000)throw new HttpError("กรุณาเขียนรีวิวไม่เกิน 2,000 ตัวอักษร");
    const order=await env.DB.prepare("SELECT id FROM orders WHERE id=? AND user_id=? AND order_status='completed'").bind(orderId,user.id).first();
    if(!order)throw new HttpError("รีวิวได้เฉพาะคำสั่งซื้อที่สำเร็จของคุณเท่านั้น",404);
    const prompt=await env.DB.prepare("SELECT order_id FROM order_review_prompts WHERE order_id=? AND user_id=? AND status IN ('pending','dismissed')").bind(orderId,user.id).first();
    if(!prompt)throw new HttpError("ไม่พบรายการที่รอรีวิว หรือคุณได้รีวิวคำสั่งซื้อนี้ไปแล้ว",409);
    try{
      await env.DB.prepare("INSERT INTO order_reviews(id,order_id,user_id,rating,review_text) VALUES(?,?,?,?,?)").bind(randomId(),orderId,user.id,rating,reviewText).run();
      await env.DB.prepare("UPDATE order_review_prompts SET status='reviewed',updated_at=datetime('now') WHERE order_id=? AND user_id=?").bind(orderId,user.id).run();
    }catch(error){if(String(error&&error.message||"").includes("UNIQUE"))throw new HttpError("คำสั่งซื้อนี้ได้รับรีวิวแล้ว",409);throw error;}
    return json({success:true,message:"ส่งรีวิวเรียบร้อยแล้ว ขอบคุณที่ใช้บริการ CREAMYU"},201);
  }
  if(path==="/api/wheel"&&method==="GET"){
    const viewer=await currentUser(request,env),campaign=await env.DB.prepare("SELECT * FROM wheel_campaigns WHERE id='new-year-2026'").first();
    const today=wheelBangkokDateKey(),active=wheelCampaignOpen(campaign),prizeRows=await env.DB.prepare("SELECT id,label,discount_satang,weight_bp,color,sort_order FROM wheel_prizes WHERE campaign_id=? AND active=1 ORDER BY sort_order,id").bind(campaign?.id||"").all();
    let credits=[],coupons=[],history=[],available=0,freeRemaining=0,topupRemaining=0;
    if(viewer&&campaign){
      await env.DB.prepare("UPDATE wheel_spin_credits SET status='expired' WHERE campaign_id=? AND user_id=? AND credit_type='daily_free' AND credit_date<? AND status='available'").bind(campaign.id,viewer.id,today).run();
      await env.DB.prepare("UPDATE wheel_coupons SET status='expired',updated_at=datetime('now') WHERE campaign_id=? AND user_id=? AND status='available' AND expires_at<datetime('now')").bind(campaign.id,viewer.id).run();
      if(active){
        for(let slot=1;slot<=Math.max(0,Math.min(10,Number(campaign.daily_free_limit)||0));slot++){
          await env.DB.prepare("INSERT OR IGNORE INTO wheel_spin_credits(id,campaign_id,user_id,credit_type,credit_date,slot_index,status) VALUES(?,?,?,'daily_free',?,?,'available')").bind(randomId(),campaign.id,viewer.id,today,slot).run();
        }
      }
      const [creditRows,couponRows,spinRows]=await Promise.all([
        env.DB.prepare("SELECT id,credit_type,credit_date,status,created_at FROM wheel_spin_credits WHERE campaign_id=? AND user_id=? AND status IN ('available','used') AND ((credit_type='daily_free' AND credit_date=?) OR credit_type='topup') ORDER BY CASE credit_type WHEN 'daily_free' THEN 0 ELSE 1 END,credit_date,slot_index").bind(campaign.id,viewer.id,today).all(),
        env.DB.prepare("SELECT id,code,discount_satang,status,expires_at,used_at,created_at FROM wheel_coupons WHERE user_id=? ORDER BY created_at DESC LIMIT 50").bind(viewer.id).all(),
        env.DB.prepare("SELECT s.id,s.prize_label_snapshot,s.discount_satang,s.spin_date,s.created_at,c.code,c.status AS coupon_status FROM wheel_spins s LEFT JOIN wheel_coupons c ON c.spin_id=s.id WHERE s.campaign_id=? AND s.user_id=? ORDER BY s.created_at DESC LIMIT 12").bind(campaign.id,viewer.id).all()
      ]);
      credits=creditRows.results||[];
      coupons=couponRows.results||[];
      history=spinRows.results||[];
      available=credits.filter(x=>x.status==='available').length;
      freeRemaining=credits.filter(x=>x.credit_type==='daily_free'&&x.credit_date===today&&x.status==='available').length;
      topupRemaining=credits.filter(x=>x.credit_type==='topup'&&x.status==='available').length;
    }
    const totalWeight=(prizeRows.results||[]).reduce((sum,x)=>sum+Number(x.weight_bp||0),0);
    return json({success:true,campaign:campaign?Object.assign({},campaign,{active:!!campaign.active,is_open:active}):null,prizes:prizeRows.results||[],weights_total_bp:totalWeight,today,logged_in:!!viewer,available_spins:available,free_spins_remaining:freeRemaining,topup_spins_remaining:topupRemaining,credits,coupons,history});
  }
  if(path==="/api/wheel/spin"&&method==="POST"){
    const user=await userRequired(request,env),campaign=await env.DB.prepare("SELECT * FROM wheel_campaigns WHERE id='new-year-2026'").first(),now=new Date(),today=wheelBangkokDateKey(now);
    if(!wheelCampaignOpen(campaign,now))throw new HttpError("กิจกรรมวงล้อยังไม่เปิดหรือหมดช่วงเวลาแล้ว",409);
    const prizesResult=await env.DB.prepare("SELECT id,label,discount_satang,weight_bp,color,sort_order FROM wheel_prizes WHERE campaign_id=? AND active=1 ORDER BY sort_order,id").bind(campaign.id).all();
    const prizes=prizesResult.results||[],totalWeight=prizes.reduce((sum,x)=>sum+Number(x.weight_bp||0),0);
    if(!prizes.length||totalWeight!==10000)throw new HttpError("วงล้อยังตั้งค่าโอกาสรางวัลไม่ครบ 100% กรุณาติดต่อแอดมิน",409);
    await env.DB.prepare("UPDATE wheel_spin_credits SET status='expired' WHERE campaign_id=? AND user_id=? AND credit_type='daily_free' AND credit_date<? AND status='available'").bind(campaign.id,user.id,today).run();
    for(let slot=1;slot<=Math.max(0,Math.min(10,Number(campaign.daily_free_limit)||0));slot++){
      await env.DB.prepare("INSERT OR IGNORE INTO wheel_spin_credits(id,campaign_id,user_id,credit_type,credit_date,slot_index,status) VALUES(?,?,?,'daily_free',?,?,'available')").bind(randomId(),campaign.id,user.id,today,slot).run();
    }
    const credit=await env.DB.prepare("SELECT id,credit_type FROM wheel_spin_credits WHERE campaign_id=? AND user_id=? AND status='available' AND ((credit_type='daily_free' AND credit_date=?) OR credit_type='topup') ORDER BY CASE credit_type WHEN 'daily_free' THEN 0 ELSE 1 END,credit_date,slot_index LIMIT 1").bind(campaign.id,user.id,today).first();
    if(!credit)throw new HttpError("วันนี้คุณใช้สิทธิ์หมุนครบแล้ว กลับมารับสิทธิ์ฟรีใหม่วันพรุ่งนี้ หรือเติมเกมเพื่อรับสิทธิ์เพิ่ม",409);
    const randomPoint=wheelSecureRandomInt(10000);
    let cumulative=0,selected=null,selectedStart=0;
    for(const prize of prizes){
      const weight=Number(prize.weight_bp||0);
      if(randomPoint<cumulative+weight){selected=prize;selectedStart=cumulative;break}
      cumulative+=weight;
    }
    if(!selected)selected=prizes[prizes.length-1];
    const selectedIndex=prizes.findIndex(prize=>prize.id===selected.id);
    if(selectedIndex<0)throw new HttpError("ไม่พบช่องรางวัลที่สุ่มได้ กรุณาลองใหม่",500);
    const midDegrees=(selectedIndex+0.5)*360/prizes.length;
    const rotationDegrees=6*360+((360-midDegrees)%360);
    const spinId=randomId(),discount=Math.max(0,Number(selected.discount_satang)||0);
    const couponId=discount>0?randomId():null;
    const couponCode=discount>0?"NY26-"+randomToken().slice(0,8).toUpperCase():null;
    const expiresAt=wheelSqlUtc(new Date(Date.now()+Math.max(1,Math.min(90,Number(campaign.coupon_valid_days)||7))*86400000));
    const statements=[
      env.DB.prepare("UPDATE wheel_spin_credits SET status='used',used_spin_id=?,used_at=datetime('now') WHERE id=? AND user_id=? AND status='available'").bind(spinId,credit.id,user.id),
      env.DB.prepare("INSERT INTO wheel_spins(id,campaign_id,credit_id,user_id,prize_id,prize_label_snapshot,discount_satang,spin_date) SELECT ?,?,?,?,?,?,?,? WHERE changes()=1").bind(spinId,campaign.id,credit.id,user.id,selected.id,selected.label,discount,today)
    ];
    if(discount>0)statements.push(env.DB.prepare("INSERT INTO wheel_coupons(id,code,campaign_id,spin_id,user_id,discount_satang,status,expires_at) SELECT ?,?,?,?,?,?,'available',? WHERE EXISTS(SELECT 1 FROM wheel_spins WHERE id=?)").bind(couponId,couponCode,campaign.id,spinId,user.id,discount,expiresAt,spinId));
    const results=await env.DB.batch(statements);
    if(!results[0]?.meta?.changes||!results[1]?.meta?.changes)throw new HttpError("สิทธิ์หมุนนี้ถูกใช้งานไปแล้ว กรุณารีเฟรชหน้า",409);
    if(discount>0&&!results[2]?.meta?.changes)throw new HttpError("บันทึกคูปองไม่สำเร็จ กรุณาติดต่อแอดมิน",500);
    await audit(env,user.id,"wheel.spin","wheel_spin",spinId,{campaign_id:campaign.id,prize_id:selected.id,discount_satang:discount,credit_type:credit.credit_type,coupon_code:couponCode});
    const remaining=await env.DB.prepare("SELECT COUNT(*) AS total FROM wheel_spin_credits WHERE campaign_id=? AND user_id=? AND status='available' AND ((credit_type='daily_free' AND credit_date=?) OR credit_type='topup')").bind(campaign.id,user.id,today).first();
    return json({success:true,spin:{id:spinId,prize_id:selected.id,prize_label:selected.label,discount_satang:discount,credit_type:credit.credit_type,rotation_degrees:rotationDegrees,coupon:discount>0?{id:couponId,code:couponCode,discount_satang:discount,expires_at:expiresAt}:null},available_spins:Number(remaining?.total||0)},201);
  }
  if (path === "/api/orders" && method === "GET") {
    const u = await userRequired(request,env);
    const rows = await env.DB.prepare("SELECT o.id,o.order_no,o.game_name_snapshot,o.package_name_snapshot,o.player_id,o.total_satang,o.discount_satang,o.coupon_id,o.payment_status,o.order_status,o.fulfillment_status,o.provider,o.provider_order_id,o.created_at,CASE WHEN EXISTS(SELECT 1 FROM wallet_transactions wt WHERE wt.reference='purchase:'||o.order_no AND wt.type='purchase') THEN 'wallet' ELSE 'promptpay' END AS payment_method,(SELECT rr.status FROM order_refund_requests rr WHERE rr.order_id=o.id ORDER BY rr.created_at DESC LIMIT 1) AS refund_request_status,(SELECT rr.request_type FROM order_refund_requests rr WHERE rr.order_id=o.id ORDER BY rr.created_at DESC LIMIT 1) AS refund_request_type,(SELECT rr.admin_note FROM order_refund_requests rr WHERE rr.order_id=o.id ORDER BY rr.created_at DESC LIMIT 1) AS refund_admin_note FROM orders o WHERE o.user_id=? ORDER BY o.created_at DESC LIMIT 100").bind(u.id).all();
    return json({success:true,orders:rows.results || []});
  }
  if (path === "/api/orders" && method === "POST") {
    const u = await userRequired(request,env), b = await readJson(request);
    const packageId = String(b.package_id || ""), player = String(b.player_id || "").trim(), note = String(b.player_note || "").trim().slice(0,300);
    if (!packageId || player.length>100) throw new HttpError("กรุณาตรวจสอบแพ็กเกจและ UID / ID ผู้เล่น");
    const p = await env.DB.prepare("SELECT p.*,g.id AS gid,g.name AS game_name,g.player_id_enabled FROM packages p JOIN games g ON g.id=p.game_id WHERE p.id=? AND p.active=1 AND g.is_active=1").bind(packageId).first();
    if (!p) throw new HttpError("แพ็กเกจนี้ไม่พร้อมจำหน่าย",404);
    const playerIdEnabled = Number(p.player_id_enabled)!==0;
    if(playerIdEnabled&&!player)throw new HttpError("กรุณากรอก UID / ID ผู้เล่น");
    const fields = await env.DB.prepare("SELECT f.id,f.field_key,f.label,f.input_type,f.required,f.max_files,f.options FROM game_input_fields f LEFT JOIN game_input_field_scopes s ON s.field_id=f.id WHERE f.game_id=? AND f.active=1 AND (s.country_id IS NULL OR s.country_id=?) ORDER BY f.sort_order,f.id").bind(p.game_id,p.country_id||"").all();
    const input = b.player_data && typeof b.player_data==="object" && !Array.isArray(b.player_data) ? b.player_data : {};
    const allowed = new Set((fields.results||[]).map(x=>x.field_key));
    for (const field of (fields.results||[])) {
      const raw = input[field.field_key];
      if(["image","file"].includes(field.input_type)){
        const ids = Array.isArray(raw)?raw:[];
        const max = Math.max(1,Math.min(10,Number(field.max_files)||1));
        if(field.required&&!ids.length)throw new HttpError("กรุณาแนบ"+field.label);
        if(ids.length>max||ids.some(id=>typeof id!=="string"||!/^[0-9a-f-]{36}$/i.test(id))||new Set(ids).size!==ids.length)throw new HttpError("จำนวนหรือข้อมูลไฟล์ของ"+field.label+"ไม่ถูกต้อง");
        for(const id of ids){
          const object=await env.ASSETS.head("player-uploads/"+id);
          const meta=object?.customMetadata||{};
          if(!object||meta.user_id!==u.id||meta.package_id!==packageId||meta.field_key!==field.field_key)throw new HttpError("ไม่พบไฟล์ที่แนบในช่อง"+field.label+" กรุณาเลือกไฟล์ใหม่");
        }
        continue;
      }
      const value = typeof raw==="string"?raw.trim():raw==null?"":String(raw).trim();
      if (field.required && !value) throw new HttpError("กรุณากรอก"+field.label);
      if (value.length>500) throw new HttpError("ข้อมูล"+field.label+"ยาวเกินไป");
      if(field.input_type==="dropdown"){
        let options=[];try{const parsed=JSON.parse(field.options||"[]");options=Array.isArray(parsed)?parsed:[]}catch{}
        if(value&&!options.includes(value))throw new HttpError("กรุณาเลือก"+field.label+"จากรายการที่กำหนด");
        continue;
      }
      if(value&&field.input_type==="email"&&!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value))throw new HttpError("กรุณากรอก"+field.label+"ให้ถูกต้อง");
      if(value&&field.input_type==="url"){
        let parsed;try{parsed=new URL(value)}catch{}
        if(!parsed||!["http:","https:"].includes(parsed.protocol))throw new HttpError("กรุณากรอกลิงก์"+field.label+"ให้ถูกต้อง");
      }
      if(value&&field.input_type==="number"&&!Number.isFinite(Number(value)))throw new HttpError("กรุณากรอก"+field.label+"เป็นตัวเลข");
    }
    for (const key of Object.keys(input)) if (!allowed.has(key)) throw new HttpError("พบข้อมูลผู้เล่นที่ไม่ถูกต้อง");
    const playerDataEnc = await encryptPlayerData(env,input,fields.results||[]);
    const isAgent = isActiveAgent(u);
    const currentUtc=nowSql();
    const promoActive=Number(p.promo_active)===1 && Number(p.promo_price_satang||0)>0 &&
      (!p.promo_starts_at || String(p.promo_starts_at)<=currentUtc) &&
      (!p.promo_ends_at || String(p.promo_ends_at)>=currentUtc);
    const basePrice = isAgent && p.agent_price_satang>0 ? p.agent_price_satang : promoActive ? p.promo_price_satang : p.retail_price_satang;
    const couponId=String(b.coupon_id||"").trim();
    let coupon=null,discount=0;
    if(couponId){
      coupon=await env.DB.prepare("SELECT id,code,discount_satang FROM wheel_coupons WHERE id=? AND user_id=? AND status='available' AND expires_at>=datetime('now')").bind(couponId,u.id).first();
      if(!coupon)throw new HttpError("คูปองนี้ถูกใช้ไปแล้ว หมดอายุ หรือไม่ใช่คูปองของบัญชีคุณ กรุณาเลือกคูปองใหม่",409);
      discount=Math.min(Number(coupon.discount_satang)||0,Math.max(0,basePrice-1));
      if(discount<1)throw new HttpError("ยอดสั่งซื้อนี้ไม่สามารถใช้ส่วนลดคูปองได้",409);
    }
    const price=Math.max(1,basePrice-discount);
    const oid = randomId(), no = orderNumber(), useWallet = b.pay_with_wallet===true;
    const paymentStatus = useWallet ? "approved" : "unpaid";
    const orderStatus = useWallet ? "paid" : "awaiting_payment";
    const statements = [];
    if (useWallet) {
      statements.push(env.DB.prepare("UPDATE wallets SET balance_satang=balance_satang-?,updated_at=datetime('now') WHERE user_id=? AND balance_satang>=? AND (? IS NULL OR EXISTS(SELECT 1 FROM wheel_coupons WHERE id=? AND user_id=? AND status='available' AND expires_at>=datetime('now')))").bind(price,u.id,price,couponId||null,couponId||null,u.id));
      statements.push(env.DB.prepare("INSERT INTO wallet_transactions(id,user_id,type,amount_satang,status,reference,description) SELECT ?,?,'purchase',?,'completed',?,'ชำระคำสั่งซื้อด้วยเครดิต' WHERE changes()=1").bind(randomId(),u.id,price,"purchase:"+no));
      statements.push(env.DB.prepare("INSERT INTO orders(id,order_no,user_id,game_id,package_id,game_name_snapshot,package_name_snapshot,player_id,player_note,player_data_enc,total_satang,cost_satang,payment_status,order_status,provider,provider_reference,coupon_id,discount_satang) SELECT ?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM wallet_transactions WHERE reference=? AND type='purchase') AND (? IS NULL OR EXISTS(SELECT 1 FROM wheel_coupons WHERE id=? AND user_id=? AND status='available' AND expires_at>=datetime('now')))").bind(oid,no,u.id,p.gid,p.id,p.game_name,p.name,player,note,playerDataEnc,price,p.cost_satang,paymentStatus,orderStatus,p.provider,no,couponId||null,discount,"purchase:"+no,couponId||null,couponId||null,u.id));
      if(couponId)statements.push(env.DB.prepare("UPDATE wheel_coupons SET status='used',used_order_id=?,used_at=datetime('now'),updated_at=datetime('now') WHERE id=? AND user_id=? AND status='available' AND EXISTS(SELECT 1 FROM orders WHERE id=? AND coupon_id=?)").bind(oid,couponId,u.id,oid,couponId));
    } else if(couponId) {
      statements.push(env.DB.prepare("INSERT INTO orders(id,order_no,user_id,game_id,package_id,game_name_snapshot,package_name_snapshot,player_id,player_note,player_data_enc,total_satang,cost_satang,payment_status,order_status,provider,provider_reference,coupon_id,discount_satang) SELECT ?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM wheel_coupons WHERE id=? AND user_id=? AND status='available' AND expires_at>=datetime('now'))").bind(oid,no,u.id,p.gid,p.id,p.game_name,p.name,player,note,playerDataEnc,price,p.cost_satang,paymentStatus,orderStatus,p.provider,no,couponId,discount,couponId,u.id));
      statements.push(env.DB.prepare("UPDATE wheel_coupons SET status='used',used_order_id=?,used_at=datetime('now'),updated_at=datetime('now') WHERE id=? AND user_id=? AND status='available' AND EXISTS(SELECT 1 FROM orders WHERE id=? AND coupon_id=?)").bind(oid,couponId,u.id,oid,couponId));
    } else {
      statements.push(env.DB.prepare("INSERT INTO orders(id,order_no,user_id,game_id,package_id,game_name_snapshot,package_name_snapshot,player_id,player_note,player_data_enc,total_satang,cost_satang,payment_status,order_status,provider,provider_reference,coupon_id,discount_satang) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?, ?,NULL,0)")
        .bind(oid,no,u.id,p.gid,p.id,p.game_name,p.name,player,note,playerDataEnc,price,p.cost_satang,paymentStatus,orderStatus,p.provider,no));
    }
    const results = await env.DB.batch(statements);
    if (useWallet && (!results[0]?.meta?.changes || !results[1]?.meta?.changes || !results[2]?.meta?.changes || (couponId&&!results[3]?.meta?.changes))) {
      if(couponId&&!results[0]?.meta?.changes)throw new HttpError("คูปองนี้ไม่พร้อมใช้งานแล้ว หรือเครดิตคงเหลือไม่เพียงพอ กรุณาตรวจสอบอีกครั้ง",409);
      throw new HttpError("เครดิตคงเหลือไม่เพียงพอ กรุณาเติมเครดิตก่อนสั่งซื้อ",409);
    }
    if(!useWallet&&couponId&&(!results[0]?.meta?.changes||!results[1]?.meta?.changes))throw new HttpError("คูปองนี้ถูกใช้ไปแล้วหรือหมดอายุ กรุณาเลือกคูปองใหม่",409);
    await createAdminAlert(env,ctx,{type:useWallet?"wallet_order":"new_order",title:useWallet?"มีคำสั่งซื้อใหม่ (ชำระด้วยเครดิต)":"มีคำสั่งซื้อใหม่",message:"เลขออเดอร์ "+no+" · "+p.game_name+" · "+p.name+" · ลูกค้า "+u.username+(discount?" · ใช้คูปองลด "+(discount/100).toFixed(2)+" บาท":"")+" · "+(price/100).toFixed(2)+" บาท",entity_type:"order",entity_id:oid,link_url:"/admin"});
    await createUserNotification(env,u.id,{title:"ได้รับคำสั่งซื้อแล้ว",message:"คำสั่งซื้อ "+no+" · "+p.game_name+" · "+p.name+(discount?" · ใช้ส่วนลด "+(discount/100).toFixed(2)+" บาท":"")+" · ยอดชำระ "+(price/100).toFixed(2)+" บาท",link_url:"/orders",category:"order"},ctx,{push:true,email:true});
    let fulfillment=null;
    if(useWallet && p.provider==="24term") fulfillment=await submit24TermOrder(env,oid,ctx);
    return json({success:true,order:{id:oid,order_no:no,total_satang:price,discount_satang:discount,coupon_code:coupon?.code||null,payment_method:useWallet?"wallet":"promptpay",payment_status:paymentStatus,fulfillment:fulfillment?.submitted?"processing":fulfillment?.reason||null}},201);
  }
  const customerRefundRoute=path.match(/^\/api\/orders\/([^/]+)\/refund-request$/);
  if(customerRefundRoute&&method==="POST"){
    const u=await userRequired(request,env),oid=decodeURIComponent(customerRefundRoute[1]),body=await readJson(request);
    const action=String(body.action||""),reason=String(body.reason||"").trim().slice(0,500);
    if(!["cancel","refund"].includes(action))throw new HttpError("ประเภทคำขอไม่ถูกต้อง");
    if(!reason)throw new HttpError("กรุณาระบุเหตุผลก่อนส่งคำขอ");
    const order=await env.DB.prepare("SELECT id,order_no,user_id,total_satang,payment_status,order_status,fulfillment_status,provider_order_id,game_name_snapshot FROM orders WHERE id=? AND user_id=?").bind(oid,u.id).first();
    if(!order)throw new HttpError("ไม่พบคำสั่งซื้อ",404);
    if(order.order_status==="cancelled")throw new HttpError("คำสั่งซื้อนี้ถูกยกเลิกแล้ว",409);
    const latest=await env.DB.prepare("SELECT id,status FROM order_refund_requests WHERE order_id=? ORDER BY created_at DESC LIMIT 1").bind(oid).first();
    if(latest&&["pending","approved","refunded"].includes(latest.status))throw new HttpError("คำสั่งซื้อนี้มีคำขอที่กำลังดำเนินการหรือดำเนินการเสร็จแล้ว",409);
    if(action==="cancel"){
      if(order.payment_status==="approved")throw new HttpError("คำสั่งซื้อนี้ชำระเงินแล้ว กรุณาเลือกขอคืนเงินแทนการยกเลิก",409);
      if(order.fulfillment_status!=="not_started"||order.provider_order_id)throw new HttpError("คำสั่งซื้อนี้เริ่มดำเนินการแล้ว กรุณาติดต่อแอดมิน",409);
      const id=randomId();
      const result=await env.DB.batch([
        env.DB.prepare("UPDATE payments SET status='rejected',review_note='ลูกค้ายกเลิกคำสั่งซื้อ',reviewed_at=datetime('now') WHERE order_id=? AND status='pending_review'").bind(oid),
        env.DB.prepare("UPDATE orders SET payment_status=CASE WHEN payment_status='pending_review' THEN 'rejected' ELSE payment_status END,order_status='cancelled',updated_at=datetime('now') WHERE id=? AND user_id=? AND payment_status<>'approved' AND fulfillment_status='not_started' AND provider_order_id IS NULL").bind(oid,u.id),
        env.DB.prepare("INSERT INTO order_refund_requests(id,order_id,user_id,request_type,reason,status,reviewed_at,updated_at) VALUES(?,?,?,'cancel',?,'cancelled',datetime('now'),datetime('now'))").bind(id,oid,u.id,reason)
      ]);
      if(!result[1].meta.changes)throw new HttpError("สถานะคำสั่งซื้อเปลี่ยนไปแล้ว กรุณารีเฟรชหน้า",409);
      await audit(env,u.id,"order.cancel.customer","order",oid,{request_id:id,reason});
      await createAdminAlert(env,ctx,{type:"order_cancelled_customer",title:"ลูกค้ายกเลิกคำสั่งซื้อ",message:"เลขออเดอร์ "+order.order_no+" · ลูกค้า "+u.username+" · "+reason,entity_type:"order",entity_id:oid,link_url:"/admin"});
      await createUserNotification(env,u.id,{title:"ยกเลิกคำสั่งซื้อแล้ว",message:"คำสั่งซื้อ "+order.order_no+" ถูกยกเลิกเรียบร้อยแล้ว",link_url:"/orders",category:"order"},ctx,{push:true,email:true});
      return json({success:true,status:"cancelled"});
    }
    if(order.payment_status!=="approved")throw new HttpError("คำสั่งซื้อนี้ยังไม่ได้รับการชำระเงิน จึงไม่สามารถขอคืนเงินได้ กรุณาเลือกยกเลิกออเดอร์",409);
    if(order.fulfillment_status==="failed"&&await env.DB.prepare("SELECT id FROM wallet_transactions WHERE reference=? AND type='refund'").bind("refund:"+oid).first())throw new HttpError("ออเดอร์นี้ได้รับเครดิตคืนแล้ว",409);
    const id=randomId();
    await env.DB.prepare("INSERT INTO order_refund_requests(id,order_id,user_id,request_type,reason,status) VALUES(?,?,?,'refund',?,'pending')").bind(id,oid,u.id,reason).run();
    await audit(env,u.id,"order.refund.request","order",oid,{request_id:id,reason});
    await createAdminAlert(env,ctx,{type:"order_refund_request",title:"มีคำขอคืนเงินใหม่",message:"เลขออเดอร์ "+order.order_no+" · ลูกค้า "+u.username+" · "+(order.total_satang/100).toFixed(2)+" บาท · "+reason,entity_type:"order",entity_id:oid,link_url:"/admin"});
    await createUserNotification(env,u.id,{title:"ส่งคำขอคืนเงินแล้ว",message:"คำขอคืนเงินของคำสั่งซื้อ "+order.order_no+" ถูกส่งให้แอดมินตรวจสอบแล้ว",link_url:"/orders",category:"refund"},ctx,{push:true,email:true});
    return json({success:true,status:"pending"});
  }


  if(path==="/api/chat/start"&&method==="POST"){
    const user=await userRequired(request,env),body=await readJson(request),orderId=String(body.order_id||"").trim();
    let order=null;
    if(orderId){
      order=await env.DB.prepare("SELECT id,order_no,user_id,game_name_snapshot,package_name_snapshot,total_satang,order_status,payment_status FROM orders WHERE id=? AND user_id=?").bind(orderId,user.id).first();
      if(!order)throw new HttpError("ไม่พบคำสั่งซื้อที่ต้องการติดต่อ",404);
    }
    let thread=await env.DB.prepare("SELECT * FROM chat_threads WHERE user_id=? AND status='active' LIMIT 1").bind(user.id).first();
    let created=false;
    if(!thread){
      const id=randomId();
      try{
        await env.DB.prepare("INSERT INTO chat_threads(id,user_id,status,started_from_order_id,started_by,started_at,last_message_at) VALUES(?,?,'active',?,?,datetime('now'),datetime('now'))").bind(id,user.id,order?.id||null,user.id).run();
        thread=await env.DB.prepare("SELECT * FROM chat_threads WHERE id=?").bind(id).first();
        created=true;
        await env.DB.prepare("INSERT INTO chat_messages(id,thread_id,sender_type,sender_id,message_type,content) VALUES(?,?,'system',?,'system','ลูกค้าเริ่มการสนทนาแล้ว')").bind(randomId(),id,user.id).run();
      }catch(error){
        thread=await env.DB.prepare("SELECT * FROM chat_threads WHERE user_id=? AND status='active' LIMIT 1").bind(user.id).first();
        if(!thread)throw error;
      }
    }
    let orderAdded=false;
    if(order&&thread){
      const exists=await env.DB.prepare("SELECT id FROM chat_messages WHERE thread_id=? AND order_id=? AND message_type='order' LIMIT 1").bind(thread.id,order.id).first();
      if(!exists){
        await env.DB.prepare("INSERT INTO chat_messages(id,thread_id,sender_type,sender_id,message_type,content,order_id) VALUES(?,?,'customer',?,'order',?,?)").bind(randomId(),thread.id,user.id,"ขอความช่วยเหลือเกี่ยวกับคำสั่งซื้อ "+order.order_no,order.id).run();
        await env.DB.prepare("UPDATE chat_threads SET last_message_at=datetime('now'),updated_at=datetime('now') WHERE id=?").bind(thread.id).run();
        orderAdded=true;
      }
    }
    if(created||orderAdded){
      const detail=order?" เกี่ยวกับคำสั่งซื้อ "+order.order_no:" โดยไม่ได้แนบคำสั่งซื้อ";
      await createAdminAlert(env,ctx,{
        type:"chat_customer_started",
        title:"ลูกค้าติดต่อแอดมิน",
        message:"ลูกค้า "+user.username+" เริ่มการสนทนา"+detail,
        entity_type:"chat_thread",
        entity_id:thread.id,
        link_url:"/admin?chat="+encodeURIComponent(thread.id)
      });
    }
    return json({success:true,...await chatThreadPayload(env,thread.id,"customer"),order_sent:orderAdded});
  }
  if(path==="/api/chat/me"&&method==="GET"){
    const user=await userRequired(request,env);
    const rows=await env.DB.prepare("SELECT t.id,t.status,t.started_at,t.ended_at,t.last_message_at,(SELECT m.content FROM chat_messages m WHERE m.thread_id=t.id ORDER BY m.created_at DESC LIMIT 1) AS last_message,(SELECT COUNT(*) FROM chat_messages m WHERE m.thread_id=t.id AND m.sender_type='admin' AND m.read_at IS NULL) AS unread_count FROM chat_threads t WHERE t.user_id=? ORDER BY CASE WHEN t.status='active' THEN 0 ELSE 1 END,t.last_message_at DESC LIMIT 20").bind(user.id).all();
    return json({success:true,threads:(rows.results||[]).map(x=>({...x,unread_count:Number(x.unread_count||0)}))});
  }
  const customerChatRoute=path.match(/^\/api\/chat\/threads\/([^/]+)(?:\/(messages|typing|read))?$/);
  if(customerChatRoute){
    const user=await userRequired(request,env),threadId=decodeURIComponent(customerChatRoute[1]),action=customerChatRoute[2]||"";
    const thread=await env.DB.prepare("SELECT * FROM chat_threads WHERE id=? AND user_id=?").bind(threadId,user.id).first();
    if(!thread)throw new HttpError("ไม่พบการสนทนานี้",404);
    if(method==="GET"&&!action)return json({success:true,...await chatThreadPayload(env,threadId,"customer")});
    if(method==="POST"&&action==="messages")return json(await chatSendMessage(env,thread,"customer",user.id,request,ctx),201);
    if(method==="POST"&&action==="typing"){
      const body=await readJson(request);
      if(body.typing===true){
        await env.DB.prepare("INSERT INTO chat_typing(thread_id,actor_type,actor_id,updated_at) VALUES(?,'customer',?,datetime('now')) ON CONFLICT(thread_id,actor_type) DO UPDATE SET actor_id=excluded.actor_id,updated_at=datetime('now')").bind(threadId,user.id).run();
      }else await env.DB.prepare("DELETE FROM chat_typing WHERE thread_id=? AND actor_type='customer'").bind(threadId).run();
      return json({success:true});
    }
    if(method==="POST"&&action==="read"){
      await env.DB.prepare("UPDATE chat_messages SET read_at=datetime('now') WHERE thread_id=? AND sender_type='admin' AND read_at IS NULL").bind(threadId).run();
      await env.DB.prepare("UPDATE notifications SET is_read=1 WHERE user_id=? AND category='chat' AND link_url LIKE ?").bind(user.id,"%thread="+threadId+"%").run();
      return json({success:true});
    }
    throw new HttpError("ไม่พบเส้นทางการสนทนานี้",404);
  }
  const customerChatAttachment=path.match(/^\/api\/chat\/attachments\/([^/]+)$/);
  if(customerChatAttachment&&method==="GET"){
    const user=await userRequired(request,env),id=decodeURIComponent(customerChatAttachment[1]);
    const item=await env.DB.prepare("SELECT a.id,m.thread_id,t.user_id FROM chat_attachments a JOIN chat_messages m ON m.id=a.message_id JOIN chat_threads t ON t.id=m.thread_id WHERE a.id=?").bind(id).first();
    if(!item||item.user_id!==user.id)throw new HttpError("ไม่พบไฟล์แนบ",404);
    return await chatMediaResponse(env,id,item.thread_id);
  }

  const orderRoute = path.match(/^\/api\/orders\/([^/]+)(?:\/(qr|slip))?$/);
  if (orderRoute) {
    const u = await userRequired(request,env), oid = decodeURIComponent(orderRoute[1]);
    const o = await env.DB.prepare("SELECT o.*,(SELECT rr.status FROM order_refund_requests rr WHERE rr.order_id=o.id ORDER BY rr.created_at DESC LIMIT 1) AS refund_request_status,(SELECT rr.request_type FROM order_refund_requests rr WHERE rr.order_id=o.id ORDER BY rr.created_at DESC LIMIT 1) AS refund_request_type,(SELECT rr.admin_note FROM order_refund_requests rr WHERE rr.order_id=o.id ORDER BY rr.created_at DESC LIMIT 1) AS refund_admin_note FROM orders o WHERE o.id=? AND o.user_id=?").bind(oid,u.id).first();
    if (!o) throw new HttpError("ไม่พบคำสั่งซื้อ",404);
    if (!orderRoute[2] && method === "GET") return json({success:true,order:{id:o.id,order_no:o.order_no,game_name_snapshot:o.game_name_snapshot,package_name_snapshot:o.package_name_snapshot,player_id:o.player_id,player_note:o.player_note,total_satang:o.total_satang,payment_status:o.payment_status,order_status:o.order_status,fulfillment_status:o.fulfillment_status,refund_request_status:o.refund_request_status,refund_request_type:o.refund_request_type,refund_admin_note:o.refund_admin_note,created_at:o.created_at,updated_at:o.updated_at}});
    if (orderRoute[2] === "qr" && method === "POST") {
      const pp = String(await setting(env,"promptpay_id")).replace(/\D/g,"");
      if (!env.THUNDER_API_KEY || !pp) throw new HttpError("ระบบ QR พร้อมเพย์ยังไม่ได้ตั้งค่า กรุณาติดต่อแอดมิน",503);
      if (!["unpaid","rejected"].includes(o.payment_status)) throw new HttpError("คำสั่งซื้อนี้ไม่สามารถสร้าง QR เพิ่มได้");
      const res = await fetch("https://api.thunder.in.th/v1/qr/generate",{
        method:"POST",headers:{"authorization":"Bearer "+env.THUNDER_API_KEY,"content-type":"application/json"},
        body:JSON.stringify({type:"PROMPTPAY",msisdn:pp,amount:(o.total_satang/100).toFixed(2)})
      });
      let data={}; try { data=await res.json(); } catch {}
      if (!res.ok || data.status !== 200 || !data.data || !data.data.image || !data.data.mime) {
        console.error("thunder_qr_failed",res.status); throw new HttpError("ไม่สามารถสร้าง QR พร้อมเพย์ได้ กรุณาติดต่อแอดมิน",502);
      }
      return json({success:true,image:data.data.image,mime:data.data.mime});
    }
    if (orderRoute[2] === "slip" && method === "POST") {
      if (!["unpaid","rejected"].includes(o.payment_status)) throw new HttpError("คำสั่งซื้อนี้อยู่ระหว่างตรวจสอบหรือดำเนินการแล้ว");
      const form = await request.formData(), file = form.get("slip");
      if (!(file instanceof File) || file.size<1 || file.size>MAX_SLIP_BYTES) throw new HttpError("กรุณาเลือกไฟล์สลิปขนาดไม่เกิน 5 MB");
      const bytes = new Uint8Array(await file.arrayBuffer()), mime = await slipMime(bytes);
      if (!mime) throw new HttpError("รองรับเฉพาะไฟล์ JPG, PNG หรือ WEBP");
      const fileHash = await digest(bytes);
      if (await env.DB.prepare("SELECT id FROM payments WHERE slip_sha256=? UNION SELECT id FROM wallet_deposits WHERE slip_sha256=? LIMIT 1").bind(fileHash,fileHash).first()) throw new HttpError("ไฟล์สลิปนี้เคยถูกใช้ยืนยันรายการอื่นแล้ว กรุณาเลือกสลิปของการชำระเงินออเดอร์นี้ที่ยังไม่เคยส่ง",409);
      const suffix = mime==="image/png"?"png":mime==="image/webp"?"webp":"jpg";
      const key = "slips/"+oid+"/"+randomId()+"."+suffix;
      await env.ASSETS.put(key,bytes,{httpMetadata:{contentType:mime,cacheControl:"private, no-store"},customMetadata:{orderId:oid,uploadedBy:u.id}});
      const paymentId = randomId();
      const results = await env.DB.batch([
        env.DB.prepare("INSERT INTO payments(id,order_id,amount_satang,status,slip_key,slip_sha256) SELECT ?,?,?, 'pending_review',?,? FROM orders WHERE id=? AND user_id=? AND payment_status IN ('unpaid','rejected')")
          .bind(paymentId,oid,o.total_satang,key,fileHash,oid,u.id),
        env.DB.prepare("UPDATE orders SET payment_status='pending_review',order_status='pending_review',updated_at=datetime('now') WHERE id=? AND user_id=? AND payment_status IN ('unpaid','rejected')").bind(oid,u.id)
      ]);
      if (!results[0].meta.changes || !results[1].meta.changes) {
        await env.ASSETS.delete(key); throw new HttpError("ไม่สามารถส่งสลิปสำหรับคำสั่งซื้อนี้ได้ กรุณารีเฟรชหน้าแล้วลองใหม่");
      }
      await createAdminAlert(env,ctx,{type:"payment_slip",title:"มีสลิปชำระเงินรอตรวจสอบ",message:"เลขออเดอร์ "+o.order_no+" · "+o.game_name_snapshot+" · ลูกค้า "+u.username,entity_type:"order",entity_id:oid,link_url:"/admin"});
      await createUserNotification(env,u.id,{title:"ได้รับหลักฐานการชำระเงินแล้ว",message:"เราได้รับสลิปของคำสั่งซื้อ "+o.order_no+" แล้ว ขณะนี้กำลังรอแอดมินตรวจสอบ",link_url:"/orders",category:"payment"},ctx,{push:true,email:true});
      return json({success:true},201);
    }
  }

  if (path === "/api/admin/setup-status" && method === "GET") return json({success:true,admin_exists:(await adminCount(env))>0});
  if (path === "/api/admin/bootstrap" && method === "POST") {
    if (!env.BOOTSTRAP_ADMIN_KEY) throw new HttpError("ระบบตั้งค่าผู้ดูแลยังไม่พร้อม กรุณาตั้งค่า Worker Secret",503);
    if (await adminCount(env)>0) throw new HttpError("ระบบมีผู้ดูแลแล้ว ไม่สามารถตั้งค่าเริ่มต้นซ้ำได้",409);
    const b = await readJson(request);
    if (!equal(String(b.key || ""),env.BOOTSTRAP_ADMIN_KEY)) throw new HttpError("รหัสตั้งค่าไม่ถูกต้อง",403);
    const username = usernameCheck(b.username), password = String(b.password || "");
    validatePassword(password,12);
    const uid = await createUser(env,{username,password,role:"admin"});
    await env.DB.prepare("UPDATE users SET is_owner=1,admin_permissions_json='[]' WHERE id=?").bind(uid).run();
    await audit(env,uid,"admin.bootstrap","user",uid);
    return json({success:true},201,{"set-cookie":await createSession(request,env,uid)});
  }

  const playerUploadRoute=path.match(/^\/api\/player-uploads\/([0-9a-f-]{36})$/i);
  if(playerUploadRoute && ["GET","HEAD"].includes(method)){
    const actor=await userRequired(request,env),id=playerUploadRoute[1],object=await env.ASSETS.get("player-uploads/"+id);
    if(!object)throw new HttpError("ไม่พบไฟล์แนบ",404);
    const meta=object.customMetadata||{};
    if(meta.user_id!==actor.id){
      const admin=await adminRequired(request,env);
      enforceAdminApiPermission(admin,"/api/admin/orders/x/player-data","GET");
    }
    const mime=meta.mime_type||object.httpMetadata?.contentType||"application/octet-stream";
    const filename=String(meta.original_name||"attachment").replace(/[\r\n\0"]/g,"_").slice(0,160);
    const encoded=encodeURIComponent(filename);
    const inline=mime.startsWith("image/")||mime==="application/pdf";
    const headers=new Headers({
      "content-type":mime,
      "content-disposition":(inline?"inline":"attachment")+"; filename=\"download\"; filename*=UTF-8''"+encoded,
      "cache-control":"private, no-store",
      "x-content-type-options":"nosniff",
      "cross-origin-resource-policy":"same-origin"
    });
    if(method==="HEAD")return new Response(null,{headers});
    return new Response(object.body,{headers});
  }
  if(path==="/api/player-uploads" && method==="POST"){
    const user=await userRequired(request,env),form=await request.formData(),packageId=String(form.get("package_id")||""),fieldKey=String(form.get("field_key")||""),file=form.get("file");
    if(!(file instanceof File)||file.size<1)throw new HttpError("กรุณาเลือกไฟล์ที่ต้องการแนบ");
    const field=await env.DB.prepare("SELECT f.id,f.input_type,f.max_files,p.id AS package_id,p.game_id FROM game_input_fields f JOIN packages p ON p.game_id=f.game_id JOIN games g ON g.id=p.game_id LEFT JOIN game_input_field_scopes s ON s.field_id=f.id WHERE p.id=? AND p.active=1 AND g.is_active=1 AND f.field_key=? AND f.active=1 AND (s.country_id IS NULL OR s.country_id=p.country_id) LIMIT 1").bind(packageId,fieldKey).first();
    if(!field||!["image","file"].includes(field.input_type))throw new HttpError("ช่องนี้ไม่รองรับการอัปโหลดไฟล์",400);
    const isImage=field.input_type==="image",maxBytes=isImage?5*1024*1024:10*1024*1024;
    if(file.size>maxBytes)throw new HttpError(isImage?"รูปภาพต้องมีขนาดไม่เกิน 5 MB":"ไฟล์ต้องมีขนาดไม่เกิน 10 MB");
    const bytes=new Uint8Array(await file.arrayBuffer());
    let mime="",ext="";
    if(isImage){
      mime=await slipMime(bytes);
      if(mime==="image/jpeg")ext="jpg";else if(mime==="image/png")ext="png";else if(mime==="image/webp")ext="webp";
      if(!mime)throw new HttpError("รองรับเฉพาะรูป JPG, PNG หรือ WEBP");
    }else{
      const rawName=String(file.name||"").split(String.fromCharCode(92)).pop().split("/").pop(),dot=rawName.lastIndexOf("."),extension=dot>=0?rawName.slice(dot+1).toLowerCase():"";
      const isPdf=extension==="pdf"&&String.fromCharCode(...bytes.slice(0,5))==="%PDF-";
      const isDoc=extension==="doc"&&bytes.length>=8&&bytes[0]===0xD0&&bytes[1]===0xCF&&bytes[2]===0x11&&bytes[3]===0xE0;
      const isOfficeZip=["docx","xlsx"].includes(extension)&&bytes[0]===0x50&&bytes[1]===0x4B&&bytes[2]===0x03&&bytes[3]===0x04;
      const isText=["txt","csv"].includes(extension)&&!bytes.includes(0);
      if(isPdf){mime="application/pdf";ext="pdf";}
      else if(isDoc){mime="application/msword";ext="doc";}
      else if(isOfficeZip&&extension==="docx"){mime="application/vnd.openxmlformats-officedocument.wordprocessingml.document";ext="docx";}
      else if(isOfficeZip&&extension==="xlsx"){mime="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";ext="xlsx";}
      else if(isText&&extension==="txt"){mime="text/plain";ext="txt";}
      else if(isText&&extension==="csv"){mime="text/csv";ext="csv";}
      else throw new HttpError("รองรับไฟล์ PDF, DOC, DOCX, XLSX, TXT หรือ CSV เท่านั้น");
    }
    const id=randomId(),rawName=String(file.name||("upload."+ext)).split(String.fromCharCode(92)).pop().split("/").pop(),safeName=rawName.replace(/[\r\n\0]/g,"_").slice(0,160)||("upload."+ext);
    await env.ASSETS.put("player-uploads/"+id,bytes,{
      httpMetadata:{contentType:mime,cacheControl:"private, no-store"},
      customMetadata:{user_id:user.id,package_id:packageId,game_id:field.game_id,field_key:fieldKey,original_name:safeName,mime_type:mime,size:String(file.size),uploaded_at:nowSql()}
    });
    return json({success:true,id,name:safeName,size:file.size,type:mime},201);
  }


  if(path==="/api/posts"&&method==="GET"){
    const viewer=await currentUser(request,env);
    const rows=await env.DB.prepare("SELECT p.id,p.content,p.author_name_snapshot,p.is_pinned,p.created_at,p.updated_at,u.role AS author_role,(SELECT ca.avatar_url FROM connected_accounts ca WHERE ca.user_id=u.id AND ca.avatar_url IS NOT NULL AND ca.avatar_url<>'' ORDER BY CASE WHEN ca.provider='google' THEN 0 ELSE 1 END,ca.updated_at DESC LIMIT 1) AS author_avatar_url,(SELECT COUNT(*) FROM post_comments c WHERE c.post_id=p.id AND (c.content<>'' OR c.image_url IS NOT NULL)) AS comments_count FROM posts p LEFT JOIN users u ON u.id=p.author_id WHERE p.is_archived=0 ORDER BY p.is_pinned DESC,p.created_at DESC LIMIT 50").all();
    const posts=rows.results||[];
    if(!posts.length)return json({success:true,posts:[]});
    const ids=posts.map(p=>p.id),marks=ids.map(()=>"?").join(",");
    const [media,reactions,mine]=await Promise.all([
      env.DB.prepare("SELECT post_id,id,image_url,sort_order FROM post_media WHERE post_id IN ("+marks+") ORDER BY sort_order,id").bind(...ids).all(),
      env.DB.prepare("SELECT post_id,reaction_type,COUNT(*) AS total FROM post_reactions WHERE post_id IN ("+marks+") GROUP BY post_id,reaction_type").bind(...ids).all(),
      viewer?env.DB.prepare("SELECT post_id,reaction_type FROM post_reactions WHERE user_id=? AND post_id IN ("+marks+")").bind(viewer.id,...ids).all():Promise.resolve({results:[]})
    ]);
    const images={},counts={},mineByPost={};
    for(const row of media.results||[])(images[row.post_id]||(images[row.post_id]=[])).push({id:row.id,url:row.image_url});
    for(const row of reactions.results||[])(counts[row.post_id]||(counts[row.post_id]={}))[row.reaction_type]=Number(row.total||0);
    for(const row of mine.results||[])mineByPost[row.post_id]=row.reaction_type;
    return json({success:true,posts:posts.map(p=>({...p,is_pinned:!!p.is_pinned,images:images[p.id]||[],reaction_counts:counts[p.id]||{},viewer_reaction:mineByPost[p.id]||null}))});
  }
  if(path==="/api/posts/my-orders"&&method==="GET"){
    const user=await userRequired(request,env);
    const rows=await env.DB.prepare("SELECT id,order_no,game_name_snapshot,package_name_snapshot,order_status,payment_status,created_at FROM orders WHERE user_id=? ORDER BY created_at DESC LIMIT 30").bind(user.id).all();
    return json({success:true,orders:rows.results||[]});
  }
  if(path==="/api/posts/upload"&&method==="POST"){
    const user=await userRequired(request,env),form=await request.formData(),file=form.get("file");
    if(!(file instanceof File)||file.size<1||file.size>MAX_SLIP_BYTES)throw new HttpError("กรุณาเลือกรูปภาพขนาดไม่เกิน 5 MB");
    const bytes=new Uint8Array(await file.arrayBuffer()),mime=await slipMime(bytes);
    if(!mime)throw new HttpError("รองรับเฉพาะไฟล์ JPG, PNG หรือ WEBP");
    const id=randomId(),ext=mime==="image/png"?"png":mime==="image/webp"?"webp":"jpg",key="images/"+id+"."+ext;
    await env.ASSETS.put(key,bytes,{httpMetadata:{contentType:mime,cacheControl:"public, max-age=31536000, immutable"},customMetadata:{uploadedBy:user.id,kind:"post"}});
    await audit(env,user.id,"post.image.upload","image",id,{size:bytes.length,mime_type:mime});
    return json({success:true,url:"/media/"+id},201);
  }
  const postParts=path.split("/");
  const requestedPostId=postParts[0]===""&&postParts[1]==="api"&&postParts[2]==="posts"?decodeURIComponent(postParts[3]||""):"";
  if(requestedPostId&&postParts.length===4&&method==="GET"&&requestedPostId!=="upload"&&requestedPostId!=="my-orders"){
    const viewer=await currentUser(request,env),pid=requestedPostId;
    const row=await env.DB.prepare("SELECT p.id,p.content,p.author_name_snapshot,p.is_pinned,p.created_at,p.updated_at,u.role AS author_role,(SELECT ca.avatar_url FROM connected_accounts ca WHERE ca.user_id=u.id AND ca.avatar_url IS NOT NULL AND ca.avatar_url<>'' ORDER BY CASE WHEN ca.provider='google' THEN 0 ELSE 1 END,ca.updated_at DESC LIMIT 1) AS author_avatar_url,(SELECT COUNT(*) FROM post_comments c WHERE c.post_id=p.id AND (c.content<>'' OR c.image_url IS NOT NULL)) AS comments_count FROM posts p LEFT JOIN users u ON u.id=p.author_id WHERE p.id=? AND p.is_archived=0").bind(pid).first();
    if(!row)throw new HttpError("ไม่พบโพสต์นี้",404);
    const [media,reactions,mine]=await Promise.all([
      env.DB.prepare("SELECT id,image_url,sort_order FROM post_media WHERE post_id=? ORDER BY sort_order,id").bind(pid).all(),
      env.DB.prepare("SELECT reaction_type,COUNT(*) AS total FROM post_reactions WHERE post_id=? GROUP BY reaction_type").bind(pid).all(),
      viewer?env.DB.prepare("SELECT reaction_type FROM post_reactions WHERE post_id=? AND user_id=?").bind(pid,viewer.id).first():Promise.resolve(null)
    ]);
    const counts={};for(const r of reactions.results||[])counts[r.reaction_type]=Number(r.total||0);
    return json({success:true,post:{...row,is_pinned:!!row.is_pinned,images:(media.results||[]).map(m=>({id:m.id,url:m.image_url})),reaction_counts:counts,viewer_reaction:mine?.reaction_type||null}});
  }
  if(requestedPostId&&postParts.length===5&&postParts[4]==="comments"&&method==="GET"){
    const viewer=await currentUser(request,env),pid=requestedPostId;
    const post=await env.DB.prepare("SELECT id FROM posts WHERE id=? AND is_archived=0").bind(pid).first();
    if(!post)throw new HttpError("ไม่พบโพสต์นี้",404);
    const canSeePrivate=!!(viewer&&(isStoreOwner(viewer)||(viewer.role==="admin"&&hasAdminPermission(viewer,"posts.orders.view"))));
    const orderFields=canSeePrivate?",o.id AS linked_order_id,o.order_no AS linked_order_no,o.game_name_snapshot AS linked_game_name,o.package_name_snapshot AS linked_package_name,o.order_status AS linked_order_status,o.payment_status AS linked_payment_status,o.total_satang AS linked_total_satang":"";
    const rows=await env.DB.prepare("SELECT c.id,c.parent_id,c.content,c.image_url,c.created_at,c.updated_at,u.id AS user_id,u.username,u.role AS user_role,(SELECT ca.avatar_url FROM connected_accounts ca WHERE ca.user_id=u.id AND ca.avatar_url IS NOT NULL AND ca.avatar_url<>'' ORDER BY CASE WHEN ca.provider='google' THEN 0 ELSE 1 END,ca.updated_at DESC LIMIT 1) AS avatar_url"+orderFields+" FROM post_comments c LEFT JOIN users u ON u.id=c.user_id LEFT JOIN orders o ON o.id=c.order_id WHERE c.post_id=? "+(canSeePrivate?"":"AND (c.content<>'' OR c.image_url IS NOT NULL)")+" ORDER BY c.created_at,c.id LIMIT 300").bind(pid).all();
    const comments=rows.results||[];
    if(!comments.length)return json({success:true,comments:[],can_see_private_orders:canSeePrivate});
    const ids=comments.map(c=>c.id),marks=ids.map(()=>"?").join(",");
    const [reactionRows,mineRows]=await Promise.all([
      env.DB.prepare("SELECT comment_id,reaction_type,COUNT(*) AS total FROM post_comment_reactions WHERE comment_id IN ("+marks+") GROUP BY comment_id,reaction_type").bind(...ids).all(),
      viewer?env.DB.prepare("SELECT comment_id,reaction_type FROM post_comment_reactions WHERE user_id=? AND comment_id IN ("+marks+")").bind(viewer.id,...ids).all():Promise.resolve({results:[]})
    ]);
    const counts={},mine={};
    for(const r of reactionRows.results||[])(counts[r.comment_id]||(counts[r.comment_id]={}))[r.reaction_type]=Number(r.total||0);
    for(const r of mineRows.results||[])mine[r.comment_id]=r.reaction_type;
    return json({success:true,can_see_private_orders:canSeePrivate,comments:comments.map(c=>{
      const item={id:c.id,parent_id:c.parent_id,content:c.content,image_url:c.image_url,created_at:c.created_at,updated_at:c.updated_at,username:c.username||"สมาชิกที่ลบไปแล้ว",user_id:c.user_id,user_role:c.user_role,avatar_url:c.avatar_url||null,reaction_counts:counts[c.id]||{},viewer_reaction:mine[c.id]||null};
      if(canSeePrivate&&c.linked_order_id)item.order={id:c.linked_order_id,order_no:c.linked_order_no,game_name:c.linked_game_name,package_name:c.linked_package_name,order_status:c.linked_order_status,payment_status:c.linked_payment_status,total_satang:c.linked_total_satang};
      return item;
    })});
  }
  if(requestedPostId&&postParts.length===5&&postParts[4]==="comments"&&method==="POST"){
    const user=await userRequired(request,env),pid=requestedPostId,b=await readJson(request);
    const content=String(b.content||"").slice(0,3000).trim(),imageUrl=String(b.image_url||"").trim(),orderId=String(b.order_id||"").trim(),parentId=String(b.parent_id||"").trim();
    if(!content.trim()&&!imageUrl&&!orderId)throw new HttpError("กรุณาพิมพ์ความคิดเห็น เลือกรูปภาพ หรือแนบคำสั่งซื้อ");
    if(imageUrl&&!imageUrl.startsWith("/media/"))throw new HttpError("รูปภาพความคิดเห็นไม่ถูกต้อง");
    const mediaId=imageUrl?imageUrl.slice(7):"";
    if(mediaId&&!/^[0-9a-f-]{36}$/i.test(mediaId))throw new HttpError("รูปภาพความคิดเห็นไม่ถูกต้อง");
    const post=await env.DB.prepare("SELECT id FROM posts WHERE id=? AND is_archived=0").bind(pid).first();
    if(!post)throw new HttpError("ไม่พบโพสต์นี้",404);
    let objectKey="";
    if(mediaId){const found=await env.ASSETS.list({prefix:"images/"+mediaId+".",limit:1});if(!found.objects?.length)throw new HttpError("ไม่พบไฟล์รูปภาพที่แนบ",404);objectKey=found.objects[0].key;}
    if(orderId){const order=await env.DB.prepare("SELECT id FROM orders WHERE id=? AND user_id=?").bind(orderId,user.id).first();if(!order)throw new HttpError("เลือกได้เฉพาะคำสั่งซื้อของบัญชีคุณ",403);}
    if(parentId){const parent=await env.DB.prepare("SELECT id FROM post_comments WHERE id=? AND post_id=?").bind(parentId,pid).first();if(!parent)throw new HttpError("ไม่พบความคิดเห็นที่ต้องการตอบกลับ",404);}
    const id=randomId();
    await env.DB.prepare("INSERT INTO post_comments(id,post_id,parent_id,user_id,content,image_url,image_object_key,order_id) VALUES(?,?,?,?,?,?,?,?)").bind(id,pid,parentId||null,user.id,content,imageUrl||null,objectKey,orderId||null).run();
    await audit(env,user.id,"post.comment.create","post_comment",id,{post_id:pid,has_image:!!imageUrl,has_private_order:!!orderId,parent_id:parentId||null});
    if(user.role!=="admin")await createAdminAlert(env,ctx,{type:"post_comment",title:parentId?"มีการตอบกลับความคิดเห็นใหม่":"มีความคิดเห็นใหม่ในโพสต์",message:"สมาชิก "+user.username+(parentId?" ตอบกลับความคิดเห็นในโพสต์ CREAMYU":" แสดงความคิดเห็นในโพสต์ CREAMYU"),entity_type:"post_comment",entity_id:id,link_url:"/post/"+encodeURIComponent(pid)});
    return json({success:true,id},201);
  }
  if(requestedPostId&&postParts.length===5&&postParts[4]==="reactions"&&["POST","DELETE"].includes(method)){
    const user=await userRequired(request,env),pid=requestedPostId,post=await env.DB.prepare("SELECT id FROM posts WHERE id=? AND is_archived=0").bind(pid).first();
    if(!post)throw new HttpError("ไม่พบโพสต์นี้",404);
    if(method==="DELETE"){await env.DB.prepare("DELETE FROM post_reactions WHERE post_id=? AND user_id=?").bind(pid,user.id).run();return json({success:true,reaction:null});}
    const b=await readJson(request),type=String(b.reaction_type||"like");
    if(!["like","love","haha","wow","sad","angry"].includes(type))throw new HttpError("ประเภทรีแอ็กชันไม่ถูกต้อง");
    const old=await env.DB.prepare("SELECT reaction_type FROM post_reactions WHERE post_id=? AND user_id=?").bind(pid,user.id).first();
    if(old?.reaction_type===type){await env.DB.prepare("DELETE FROM post_reactions WHERE post_id=? AND user_id=?").bind(pid,user.id).run();return json({success:true,reaction:null});}
    await env.DB.prepare("INSERT INTO post_reactions(post_id,user_id,reaction_type) VALUES(?,?,?) ON CONFLICT(post_id,user_id) DO UPDATE SET reaction_type=excluded.reaction_type,updated_at=datetime('now')").bind(pid,user.id,type).run();
    if(!old&&user.role!=="admin")await createAdminAlert(env,ctx,{type:"post_reaction",title:"มีคนกดถูกใจโพสต์",message:"สมาชิก "+user.username+" กดรีแอ็กชันให้โพสต์ CREAMYU",entity_type:"post",entity_id:pid,link_url:"/post/"+encodeURIComponent(pid)});
    return json({success:true,reaction:type});
  }
  if(requestedPostId&&postParts.length===7&&postParts[4]==="comments"&&postParts[6]==="reactions"&&["POST","DELETE"].includes(method)){
    const user=await userRequired(request,env),pid=requestedPostId,cid=decodeURIComponent(postParts[5]);
    const comment=await env.DB.prepare("SELECT id,user_id FROM post_comments WHERE id=? AND post_id=?").bind(cid,pid).first();
    if(!comment)throw new HttpError("ไม่พบความคิดเห็นนี้",404);
    if(method==="DELETE"){await env.DB.prepare("DELETE FROM post_comment_reactions WHERE comment_id=? AND user_id=?").bind(cid,user.id).run();return json({success:true,reaction:null});}
    const b=await readJson(request),type=String(b.reaction_type||"like");
    if(!["like","love","haha","wow","sad","angry"].includes(type))throw new HttpError("ประเภทรีแอ็กชันไม่ถูกต้อง");
    const old=await env.DB.prepare("SELECT reaction_type FROM post_comment_reactions WHERE comment_id=? AND user_id=?").bind(cid,user.id).first();
    if(old?.reaction_type===type){await env.DB.prepare("DELETE FROM post_comment_reactions WHERE comment_id=? AND user_id=?").bind(cid,user.id).run();return json({success:true,reaction:null});}
    await env.DB.prepare("INSERT INTO post_comment_reactions(comment_id,user_id,reaction_type) VALUES(?,?,?) ON CONFLICT(comment_id,user_id) DO UPDATE SET reaction_type=excluded.reaction_type,updated_at=datetime('now')").bind(cid,user.id,type).run();
    if(!old&&user.role!=="admin"&&comment.user_id!==user.id)await createAdminAlert(env,ctx,{type:"post_comment_reaction",title:"มีคนกดถูกใจความคิดเห็น",message:"สมาชิก "+user.username+" กดรีแอ็กชันให้ความคิดเห็นในโพสต์ CREAMYU",entity_type:"post_comment",entity_id:cid,link_url:"/post/"+encodeURIComponent(pid)});
    return json({success:true,reaction:type});
  }

  if (path.startsWith("/api/admin/")) {
    const admin = await adminRequired(request,env);
    if(path==="/api/admin/access"&&method==="GET"){
      return json({success:true,is_owner:isStoreOwner(admin),permissions:isStoreOwner(admin)?Array.from(ADMIN_PERMISSION_KEYS):parseAdminPermissions(admin.admin_permissions_json)});
    }
    if(path.startsWith("/api/admin/management/")||path==="/api/admin/management")requireStoreOwner(admin);
    else enforceAdminApiPermission(admin,path,method);

    if(path==="/api/admin/wheel"&&method==="GET"){
      const campaign=await env.DB.prepare("SELECT * FROM wheel_campaigns WHERE id='new-year-2026'").first();
      if(!campaign)throw new HttpError("ไม่พบการตั้งค่าวงล้อ",404);
      const [prizes,stats]=await Promise.all([
        env.DB.prepare("SELECT p.*,COALESCE((SELECT COUNT(*) FROM wheel_spins s WHERE s.prize_id=p.id),0) AS won_count FROM wheel_prizes p WHERE p.campaign_id=? ORDER BY p.sort_order,p.id").bind(campaign.id).all(),
        env.DB.prepare("SELECT (SELECT COUNT(*) FROM wheel_spins WHERE campaign_id=?) AS total_spins,(SELECT COUNT(*) FROM wheel_coupons WHERE campaign_id=? AND status='available' AND expires_at>=datetime('now')) AS available_coupons,(SELECT COUNT(*) FROM wheel_coupons WHERE campaign_id=? AND status='used') AS used_coupons,(SELECT COUNT(*) FROM wheel_spin_credits WHERE campaign_id=? AND credit_type='topup') AS topup_credits").bind(campaign.id,campaign.id,campaign.id,campaign.id).first()
      ]);
      const totalWeight=(prizes.results||[]).filter(x=>Number(x.active)===1).reduce((sum,x)=>sum+Number(x.weight_bp||0),0);
      return json({success:true,campaign:Object.assign({},campaign,{active:!!campaign.active}),prizes:prizes.results||[],weights_total_bp:totalWeight,stats:stats||{}});
    }
    if(path==="/api/admin/wheel"&&method==="PUT"){
      const body=await readJson(request),campaign=await env.DB.prepare("SELECT id FROM wheel_campaigns WHERE id='new-year-2026'").first();
      if(!campaign)throw new HttpError("ไม่พบการตั้งค่าวงล้อ",404);
      const name=String(body.name||"").trim().slice(0,100),kicker=String(body.kicker_text||"CREAMYU NEW YEAR 2027").trim().slice(0,80),headline=String(body.headline_text||"NEW YEAR LUCKY WHEEL").trim().slice(0,100);
      if(!name)throw new HttpError("กรุณากรอกชื่อกิจกรรม");
      if(!kicker||!headline)throw new HttpError("กรุณากรอกข้อความหัววงล้อให้ครบ");
      const startsAt=wheelNormalizeLocalDateTime(body.starts_at),endsAt=wheelNormalizeLocalDateTime(body.ends_at);
      if(startsAt>=endsAt)throw new HttpError("วันสิ้นสุดกิจกรรมต้องอยู่หลังวันเริ่มต้น");
      const dailyFree=Math.max(0,Math.min(10,Number.parseInt(body.daily_free_limit,10)||0));
      const dailyTopup=Math.max(0,Math.min(10,Number.parseInt(body.daily_topup_limit,10)||0));
      const couponDays=Math.max(1,Math.min(90,Number.parseInt(body.coupon_valid_days,10)||7));
      const active=body.active?1:0;
      const weight=await env.DB.prepare("SELECT COALESCE(SUM(weight_bp),0) AS total FROM wheel_prizes WHERE campaign_id=? AND active=1").bind(campaign.id).first();
      if(active&&Number(weight?.total||0)!==10000)throw new HttpError("ก่อนเปิดกิจกรรม ต้องตั้งโอกาสรางวัลที่เปิดใช้งานให้รวมกันเท่ากับ 100%");
      await env.DB.prepare("UPDATE wheel_campaigns SET name=?,kicker_text=?,headline_text=?,active=?,starts_at=?,ends_at=?,daily_free_limit=?,daily_topup_limit=?,coupon_valid_days=?,updated_at=datetime('now') WHERE id=?")
        .bind(name,kicker,headline,active,startsAt,endsAt,dailyFree,dailyTopup,couponDays,campaign.id).run();
      await audit(env,admin.id,"wheel.settings.update","wheel_campaign",campaign.id,{active,starts_at:startsAt,ends_at:endsAt,daily_free_limit:dailyFree,daily_topup_limit:dailyTopup,coupon_valid_days:couponDays});
      return json({success:true});
    }
    if(path==="/api/admin/wheel/prizes"&&method==="POST"){
      const body=await readJson(request),campaign=await env.DB.prepare("SELECT id FROM wheel_campaigns WHERE id='new-year-2026'").first();
      const label=String(body.label||"").trim().slice(0,80),discountBaht=Number(body.discount_baht),chance=Number(body.chance_percent);
      if(!label)throw new HttpError("กรุณากรอกชื่อรางวัล");
      if(!Number.isFinite(discountBaht)||discountBaht<0||discountBaht>10000)throw new HttpError("ส่วนลดต้องอยู่ระหว่าง 0 ถึง 10,000 บาท");
      if(!Number.isFinite(chance)||chance<0||chance>100)throw new HttpError("โอกาสออกรางวัลต้องอยู่ระหว่าง 0 ถึง 100%");
      const color=/^#[0-9a-f]{6}$/i.test(String(body.color||""))?String(body.color):"#DDA5C8";
      const max=await env.DB.prepare("SELECT COALESCE(MAX(sort_order),0)+10 AS next FROM wheel_prizes WHERE campaign_id=?").bind(campaign.id).first();
      const id=randomId();
      await env.DB.prepare("INSERT INTO wheel_prizes(id,campaign_id,label,discount_satang,weight_bp,color,active,sort_order) VALUES(?,?,?,?,?,?,?,?)")
        .bind(id,campaign.id,label,Math.round(discountBaht*100),Math.round(chance*100),color,body.active===false?0:1,Number(max?.next||10)).run();
      await audit(env,admin.id,"wheel.prize.create","wheel_prize",id,{label,discount_baht:discountBaht,chance_percent:chance});
      return json({success:true,id},201);
    }
    const wheelPrizeRoute=path.match(/^\/api\/admin\/wheel\/prizes\/([^/]+)$/);
    if(wheelPrizeRoute&&method==="PUT"){
      const id=decodeURIComponent(wheelPrizeRoute[1]),body=await readJson(request),prize=await env.DB.prepare("SELECT id FROM wheel_prizes WHERE id=? AND campaign_id='new-year-2026'").bind(id).first();
      if(!prize)throw new HttpError("ไม่พบรางวัลที่ต้องการแก้ไข",404);
      const label=String(body.label||"").trim().slice(0,80),discountBaht=Number(body.discount_baht),chance=Number(body.chance_percent);
      if(!label)throw new HttpError("กรุณากรอกชื่อรางวัล");
      if(!Number.isFinite(discountBaht)||discountBaht<0||discountBaht>10000)throw new HttpError("ส่วนลดต้องอยู่ระหว่าง 0 ถึง 10,000 บาท");
      if(!Number.isFinite(chance)||chance<0||chance>100)throw new HttpError("โอกาสออกรางวัลต้องอยู่ระหว่าง 0 ถึง 100%");
      const color=/^#[0-9a-f]{6}$/i.test(String(body.color||""))?String(body.color):"#DDA5C8";
      await env.DB.prepare("UPDATE wheel_prizes SET label=?,discount_satang=?,weight_bp=?,color=?,active=?,updated_at=datetime('now') WHERE id=?")
        .bind(label,Math.round(discountBaht*100),Math.round(chance*100),color,body.active===false?0:1,id).run();
      await audit(env,admin.id,"wheel.prize.update","wheel_prize",id,{label,discount_baht:discountBaht,chance_percent:chance,active:body.active!==false});
      return json({success:true});
    }
    if(wheelPrizeRoute&&method==="DELETE"){
      const id=decodeURIComponent(wheelPrizeRoute[1]),prize=await env.DB.prepare("SELECT id,label FROM wheel_prizes WHERE id=? AND campaign_id='new-year-2026'").bind(id).first();
      if(!prize)throw new HttpError("ไม่พบรางวัลที่ต้องการลบ",404);
      const used=await env.DB.prepare("SELECT COUNT(*) AS total FROM wheel_spins WHERE prize_id=?").bind(id).first();
      if(Number(used?.total||0)>0)await env.DB.prepare("UPDATE wheel_prizes SET active=0,updated_at=datetime('now') WHERE id=?").bind(id).run();
      else await env.DB.prepare("DELETE FROM wheel_prizes WHERE id=?").bind(id).run();
      await audit(env,admin.id,"wheel.prize.delete","wheel_prize",id,{label:prize.label,archived:Number(used?.total||0)>0});
      return json({success:true,archived:Number(used?.total||0)>0});
    }
    if(path==="/api/admin/wheel/history"&&method==="GET"){
      const rows=await env.DB.prepare("SELECT s.id,s.spin_date,s.created_at,s.prize_label_snapshot,s.discount_satang,s.user_id,u.username,cr.credit_type,c.id AS coupon_id,c.code AS coupon_code,c.status AS coupon_status,c.expires_at,c.used_at,o.order_no AS used_order_no FROM wheel_spins s JOIN users u ON u.id=s.user_id LEFT JOIN wheel_spin_credits cr ON cr.id=s.credit_id LEFT JOIN wheel_coupons c ON c.spin_id=s.id LEFT JOIN orders o ON o.id=c.used_order_id WHERE s.campaign_id='new-year-2026' ORDER BY s.created_at DESC LIMIT 500").all();
      return json({success:true,history:rows.results||[]});
    }
    if(path==="/api/admin/wheel/coupons"&&method==="GET"){
      const rows=await env.DB.prepare("SELECT c.id,c.code,c.discount_satang,c.status,c.expires_at,c.used_at,c.created_at,c.admin_note,u.username,u.email,s.prize_label_snapshot,o.order_no AS used_order_no FROM wheel_coupons c JOIN users u ON u.id=c.user_id LEFT JOIN wheel_spins s ON s.id=c.spin_id LEFT JOIN orders o ON o.id=c.used_order_id WHERE c.campaign_id='new-year-2026' ORDER BY c.created_at DESC LIMIT 500").all();
      return json({success:true,coupons:rows.results||[]});
    }
    const wheelCouponRoute=path.match(/^\/api\/admin\/wheel\/coupons\/([^/]+)$/);
    if(wheelCouponRoute&&method==="PATCH"){
      const id=decodeURIComponent(wheelCouponRoute[1]),body=await readJson(request),coupon=await env.DB.prepare("SELECT * FROM wheel_coupons WHERE id=? AND campaign_id='new-year-2026'").bind(id).first();
      if(!coupon)throw new HttpError("ไม่พบคูปองที่ต้องการแก้ไข",404);
      if(coupon.status==="used")throw new HttpError("คูปองที่ใช้ไปแล้วไม่สามารถแก้ไขหรือเปิดใช้งานซ้ำได้ เพื่อรักษาประวัติส่วนลดในคำสั่งซื้อ",409);
      const discount=body.discount_baht===undefined?Number(coupon.discount_satang):Math.round(Number(body.discount_baht)*100);
      if(!Number.isFinite(discount)||discount<1||discount>1000000)throw new HttpError("จำนวนส่วนลดคูปองไม่ถูกต้อง");
      const expires=body.expires_at===undefined?String(coupon.expires_at):wheelBangkokInputToUtc(body.expires_at);
      const nextStatus=String(body.status||coupon.status);
      if(!["available","cancelled","expired"].includes(nextStatus))throw new HttpError("สถานะคูปองไม่ถูกต้อง");
      if(nextStatus==="available"&&expires<=wheelSqlUtc())throw new HttpError("คูปองที่เปิดใช้งานต้องมีวันหมดอายุในอนาคต");
      const note=String(body.admin_note===undefined?coupon.admin_note:body.admin_note||"").trim().slice(0,500);
      await env.DB.prepare("UPDATE wheel_coupons SET discount_satang=?,expires_at=?,status=?,admin_note=?,updated_at=datetime('now') WHERE id=? AND status<>'used'")
        .bind(discount,expires,nextStatus,note,id).run();
      await audit(env,admin.id,"wheel.coupon.update","wheel_coupon",id,{discount_satang:discount,status:nextStatus});
      return json({success:true});
    }
    if(path==="/api/admin/reviews"&&method==="GET"){
      const rows=await env.DB.prepare("SELECT r.id,r.rating,r.review_text,r.created_at,r.order_id,r.user_id,o.order_no,o.game_name_snapshot,o.package_name_snapshot,o.total_satang,u.username,u.email FROM order_reviews r JOIN orders o ON o.id=r.order_id JOIN users u ON u.id=r.user_id ORDER BY r.created_at DESC LIMIT 500").all();
      return json({success:true,reviews:rows.results||[]});
    }
    if(path==="/api/admin/reviews/settings"&&method==="GET"){
      const row=await env.DB.prepare("SELECT value FROM site_settings WHERE key='review_facebook_url'").first();
      return json({success:true,facebook_url:row?.value||"https://www.facebook.com/share/1K8dtTvccY/?mibextid=wwXIfr"});
    }
    if(path==="/api/admin/reviews/settings"&&method==="PUT"){
      const body=await readJson(request),facebookUrl=String(body.facebook_url||"").trim();
      let parsed;try{parsed=new URL(facebookUrl)}catch{throw new HttpError("กรุณากรอกลิงก์ Facebook ให้ถูกต้อง")}
      if(parsed.protocol!=="https:"||(parsed.hostname!=="facebook.com"&&!parsed.hostname.endsWith(".facebook.com")))throw new HttpError("ลิงก์รีวิวต้องเป็นเว็บไซต์ Facebook เท่านั้น");
      await env.DB.prepare("INSERT INTO site_settings(key,value,updated_by,updated_at) VALUES(?,?,?,datetime('now')) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_by=excluded.updated_by,updated_at=datetime('now')").bind("review_facebook_url",parsed.href,admin.id).run();
      await audit(env,admin.id,"reviews.facebook_link.update","site_setting","review_facebook_url");
      return json({success:true,facebook_url:parsed.href});
    }
    if(path==="/api/admin/player-data/secure-legacy"&&method==="POST"){
      requireStoreOwner(admin);
      const rows=await env.DB.prepare("SELECT id,game_id,player_data_enc FROM orders WHERE player_data_enc LIKE 'p.%' ORDER BY created_at ASC LIMIT 1000").all();
      let secured=0,unchanged=0;
      for(const row of rows.results||[]){
        const fields=await env.DB.prepare("SELECT field_key,input_type FROM game_input_fields WHERE game_id=?").bind(row.game_id).all();
        const values=await decryptPlayerData(env,row.player_data_enc);
        const encrypted=await encryptPlayerData(env,values,fields.results||[]);
        if(encrypted&&encrypted!==row.player_data_enc){
          const changed=await env.DB.prepare("UPDATE orders SET player_data_enc=? WHERE id=? AND player_data_enc=?").bind(encrypted,row.id,row.player_data_enc).run();
          if(changed.meta.changes)secured++;else unchanged++;
        }else unchanged++;
      }
      return json({success:true,secured,unchanged,checked:(rows.results||[]).length});
    }
    if(path==="/api/admin/chat/inbox"&&method==="GET"){
      const rows=await env.DB.prepare("SELECT t.id,t.user_id,t.status,t.started_at,t.ended_at,t.last_message_at,t.started_from_order_id,u.username,u.email,(SELECT ca.avatar_url FROM connected_accounts ca WHERE ca.user_id=t.user_id AND ca.avatar_url IS NOT NULL AND ca.avatar_url<>'' ORDER BY CASE WHEN ca.provider='google' THEN 0 ELSE 1 END,ca.updated_at DESC LIMIT 1) AS avatar_url,(SELECT m.content FROM chat_messages m WHERE m.thread_id=t.id ORDER BY m.created_at DESC LIMIT 1) AS last_message,(SELECT COUNT(*) FROM chat_messages m WHERE m.thread_id=t.id AND m.sender_type='customer' AND m.read_at IS NULL) AS unread_count,(SELECT o.order_no FROM chat_messages m JOIN orders o ON o.id=m.order_id WHERE m.thread_id=t.id AND m.message_type='order' ORDER BY m.created_at DESC LIMIT 1) AS latest_order_no FROM chat_threads t JOIN users u ON u.id=t.user_id ORDER BY CASE WHEN t.status='active' THEN 0 ELSE 1 END,t.last_message_at DESC LIMIT 100").all();
      return json({success:true,threads:(rows.results||[]).map(x=>({...x,unread_count:Number(x.unread_count||0)}))});
    }
    if(path.startsWith("/api/admin/chat/orders/")&&method==="GET"){
      const orderId=decodeURIComponent(path.split("/")[5]||"");
      const order=await env.DB.prepare("SELECT o.id,o.order_no,o.user_id,o.game_name_snapshot,o.package_name_snapshot,o.total_satang,o.order_status,o.payment_status,o.created_at,u.username,u.email,u.created_at AS customer_created_at,u.role AS customer_role,u.agent_status AS customer_agent_status,u.account_status AS customer_account_status FROM orders o JOIN users u ON u.id=o.user_id WHERE o.id=?").bind(orderId).first();
      if(!order)throw new HttpError("ไม่พบคำสั่งซื้อ",404);
      const [thread,orders]=await Promise.all([
        env.DB.prepare("SELECT * FROM chat_threads WHERE user_id=? ORDER BY CASE WHEN status='active' THEN 0 ELSE 1 END,last_message_at DESC LIMIT 1").bind(order.user_id).first(),
        env.DB.prepare("SELECT id,order_no,game_name_snapshot,package_name_snapshot,total_satang,order_status,payment_status,created_at FROM orders WHERE user_id=? ORDER BY created_at DESC LIMIT 1000").bind(order.user_id).all()
      ]);
      const conversation=thread?await chatThreadPayload(env,thread.id,"admin"):null;
      return json({success:true,order,customer:{id:order.user_id,username:order.username,email:order.email||"",created_at:order.customer_created_at,role:order.customer_role,agent_status:order.customer_agent_status,account_status:order.customer_account_status},orders:orders.results||[],conversation});
    }
    if(path==="/api/admin/chat/start"&&method==="POST"){
      const body=await readJson(request),orderId=String(body.order_id||"").trim();
      if(!orderId)throw new HttpError("ไม่พบคำสั่งซื้อที่ต้องการติดต่อ");
      const order=await env.DB.prepare("SELECT o.id,o.order_no,o.user_id,u.username FROM orders o JOIN users u ON u.id=o.user_id WHERE o.id=?").bind(orderId).first();
      if(!order)throw new HttpError("ไม่พบคำสั่งซื้อ",404);
      let thread=await env.DB.prepare("SELECT * FROM chat_threads WHERE user_id=? AND status='active' LIMIT 1").bind(order.user_id).first();
      if(!thread){
        const id=randomId();
        try{
          await env.DB.prepare("INSERT INTO chat_threads(id,user_id,status,started_from_order_id,started_by,started_at,last_message_at) VALUES(?,?,'active',?,?,datetime('now'),datetime('now'))").bind(id,order.user_id,order.id,admin.id).run();
          thread=await env.DB.prepare("SELECT * FROM chat_threads WHERE id=?").bind(id).first();
          await env.DB.prepare("INSERT INTO chat_messages(id,thread_id,sender_type,sender_id,message_type,content) VALUES(?,?,'system',?,'system','เริ่มการสนทนาแล้ว')").bind(randomId(),id,admin.id).run();
          await createUserNotification(env,order.user_id,{title:"ร้านค้าเริ่มการสนทนา",message:"ทีมงาน CREAMYU เริ่มการสนทนาเกี่ยวกับคำสั่งซื้อ "+order.order_no,link_url:"/messages?thread="+encodeURIComponent(id),category:"chat"},ctx,{push:true,email:true});
        }catch(error){
          thread=await env.DB.prepare("SELECT * FROM chat_threads WHERE user_id=? AND status='active' LIMIT 1").bind(order.user_id).first();
          if(!thread)throw error;
        }
      }
      return json({success:true,...await chatThreadPayload(env,thread.id,"admin")});
    }
    const adminChatThread=path.match(/^\/api\/admin\/chat\/threads\/([^/]+)$/);
    if(adminChatThread&&method==="GET"){
      const id=decodeURIComponent(adminChatThread[1]),payload=await chatThreadPayload(env,id,"admin");
      const latestOrderMessage=await env.DB.prepare("SELECT order_id FROM chat_messages WHERE thread_id=? AND message_type='order' AND order_id IS NOT NULL ORDER BY created_at DESC LIMIT 1").bind(id).first();
      const orderContextId=latestOrderMessage?.order_id||payload.thread.started_from_order_id||null;
      const [orders,customer,order]=await Promise.all([
        env.DB.prepare("SELECT id,order_no,game_name_snapshot,package_name_snapshot,total_satang,order_status,payment_status,created_at FROM orders WHERE user_id=? ORDER BY created_at DESC LIMIT 1000").bind(payload.thread.user_id).all(),
        env.DB.prepare("SELECT id,username,email,created_at,role,agent_status,account_status FROM users WHERE id=?").bind(payload.thread.user_id).first(),
        orderContextId?env.DB.prepare("SELECT orders.id,orders.order_no,orders.user_id,users.username,orders.game_name_snapshot,orders.package_name_snapshot,orders.total_satang,orders.order_status,orders.payment_status,orders.created_at FROM orders JOIN users ON users.id=orders.user_id WHERE orders.id=?").bind(orderContextId).first():Promise.resolve(null)
      ]);
      return json({success:true,...payload,customer:customer?{...customer,email:customer.email||""}:null,order,orders:orders.results||[]});
    }
    const adminChatAction=path.match(/^\/api\/admin\/chat\/threads\/([^/]+)\/(messages|typing|read|end)$/);
    if(adminChatAction){
      const id=decodeURIComponent(adminChatAction[1]),action=adminChatAction[2];
      const thread=await env.DB.prepare("SELECT * FROM chat_threads WHERE id=?").bind(id).first();
      if(!thread)throw new HttpError("ไม่พบการสนทนานี้",404);
      if(action==="messages"&&method==="POST")return json(await chatSendMessage(env,thread,"admin",admin.id,request,ctx),201);
      if(action==="typing"&&method==="POST"){
        const body=await readJson(request);
        if(body.typing===true){
          if(thread.status!=="active")throw new HttpError("การสนทนานี้จบแล้ว",409);
          await env.DB.prepare("INSERT INTO chat_typing(thread_id,actor_type,actor_id,updated_at) VALUES(?,'admin',?,datetime('now')) ON CONFLICT(thread_id,actor_type) DO UPDATE SET actor_id=excluded.actor_id,updated_at=datetime('now')").bind(id,admin.id).run();
        }else await env.DB.prepare("DELETE FROM chat_typing WHERE thread_id=? AND actor_type='admin'").bind(id).run();
        return json({success:true});
      }
      if(action==="read"&&method==="POST"){
        await env.DB.prepare("UPDATE chat_messages SET read_at=datetime('now') WHERE thread_id=? AND sender_type='customer' AND read_at IS NULL").bind(id).run();
        return json({success:true});
      }
      if(action==="end"&&method==="POST"){
        if(thread.status!=="active")throw new HttpError("การสนทนานี้จบแล้ว",409);
        await env.DB.prepare("UPDATE chat_threads SET status='closed',ended_by=?,ended_at=datetime('now'),updated_at=datetime('now'),last_message_at=datetime('now') WHERE id=? AND status='active'").bind(admin.id,id).run();
        await env.DB.prepare("INSERT INTO chat_messages(id,thread_id,sender_type,sender_id,message_type,content) VALUES(?,?,'system',?,'system','ร้านค้าจบการสนทนาแล้ว')").bind(randomId(),id,admin.id).run();
        await env.DB.prepare("DELETE FROM chat_typing WHERE thread_id=?").bind(id).run();
        await createUserNotification(env,thread.user_id,{title:"การสนทนากับ CREAMYU สิ้นสุดแล้ว",message:"ทีมงานจบการสนทนาแล้ว คุณยังสามารถเปิดอ่านประวัติเดิมได้",link_url:"/messages?thread="+encodeURIComponent(id),category:"chat"},ctx,{push:true,email:true});
        return json({success:true,status:"closed"});
      }
    }
    const adminChatAttachment=path.match(/^\/api\/admin\/chat\/attachments\/([^/]+)$/);
    if(adminChatAttachment&&method==="GET"){
      const id=decodeURIComponent(adminChatAttachment[1]);
      const item=await env.DB.prepare("SELECT m.thread_id FROM chat_attachments a JOIN chat_messages m ON m.id=a.message_id WHERE a.id=?").bind(id).first();
      if(!item)throw new HttpError("ไม่พบไฟล์แนบ",404);
      return await chatMediaResponse(env,id,item.thread_id);
    }
    if(path==="/api/admin/order-refunds"&&method==="GET"){
      const rows=await env.DB.prepare("SELECT rr.id,rr.order_id,rr.user_id,rr.request_type,rr.reason,rr.status,rr.admin_note,rr.reviewed_at,rr.refunded_at,rr.created_at,rr.updated_at,u.username,o.order_no,o.game_name_snapshot,o.package_name_snapshot,o.total_satang,o.payment_status,o.order_status,o.fulfillment_status,CASE WHEN EXISTS(SELECT 1 FROM wallet_transactions wt WHERE wt.reference='purchase:'||o.order_no AND wt.type='purchase') THEN 'wallet' ELSE 'promptpay' END AS payment_method FROM order_refund_requests rr JOIN users u ON u.id=rr.user_id JOIN orders o ON o.id=rr.order_id ORDER BY CASE rr.status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END,rr.created_at DESC LIMIT 200").all();
      return json({success:true,requests:rows.results||[]});
    }
    const adminRefundRoute=path.match(/^\/api\/admin\/order-refunds\/([^/]+)$/);
    if(adminRefundRoute&&method==="PATCH"){
      const id=decodeURIComponent(adminRefundRoute[1]),body=await readJson(request),action=String(body.action||""),note=String(body.note||"").trim().slice(0,500);
      if(!["approve","reject","complete"].includes(action))throw new HttpError("คำสั่งจัดการคำขอไม่ถูกต้อง");
      const requestRow=await env.DB.prepare("SELECT rr.*,o.order_no,o.total_satang,o.payment_status,o.order_status,o.fulfillment_status,o.user_id AS order_user_id,u.username FROM order_refund_requests rr JOIN orders o ON o.id=rr.order_id JOIN users u ON u.id=rr.user_id WHERE rr.id=?").bind(id).first();
      if(!requestRow)throw new HttpError("ไม่พบคำขอยกเลิกหรือคืนเงิน",404);
      if(action==="reject"){
        if(requestRow.status!=="pending")throw new HttpError("คำขอนี้ถูกดำเนินการไปแล้ว",409);
        const changed=await env.DB.prepare("UPDATE order_refund_requests SET status='rejected',admin_note=?,reviewed_by=?,reviewed_at=datetime('now'),updated_at=datetime('now') WHERE id=? AND status='pending'").bind(note,admin.id,id).run();
        if(!changed.meta.changes)throw new HttpError("คำขอเปลี่ยนสถานะแล้ว กรุณารีเฟรช",409);
        await audit(env,admin.id,"order.refund.reject","order_refund_request",id,{order_id:requestRow.order_id});
        await createUserNotification(env,requestRow.user_id,{title:"คำขอคืนเงินไม่ได้รับการอนุมัติ",message:"คำขอสำหรับออเดอร์ "+requestRow.order_no+" ไม่ได้รับการอนุมัติ"+(note?" · "+note:""),link_url:"/orders",category:"refund"},ctx,{push:true,email:true});
        return json({success:true,status:"rejected"});
      }
      if(action==="complete"){
        if(requestRow.status!=="approved"||requestRow.payment_status!=="approved")throw new HttpError("คำขอนี้ยังไม่อยู่ในสถานะรอยืนยันการคืนเงิน",409);
        const isWallet=!!(await env.DB.prepare("SELECT id FROM wallet_transactions WHERE reference=? AND type='purchase' LIMIT 1").bind("purchase:"+requestRow.order_no).first());
        if(isWallet)throw new HttpError("คำสั่งซื้อนี้คืนเครดิตเข้ากระเป๋าโดยระบบแล้ว ไม่ต้องยืนยันการโอนคืนซ้ำ",409);
        const changed=await env.DB.prepare("UPDATE order_refund_requests SET status='refunded',admin_note=CASE WHEN ?<>'' THEN ? ELSE admin_note END,reviewed_by=?,reviewed_at=COALESCE(reviewed_at,datetime('now')),refunded_at=datetime('now'),updated_at=datetime('now') WHERE id=? AND status='approved'").bind(note,note,admin.id,id).run();
        if(!changed.meta.changes)throw new HttpError("คำขอเปลี่ยนสถานะแล้ว กรุณารีเฟรช",409);
        await env.DB.prepare("UPDATE orders SET order_status='cancelled',updated_at=datetime('now') WHERE id=? AND order_status<>'cancelled'").bind(requestRow.order_id).run();
        await audit(env,admin.id,"order.refund.complete","order_refund_request",id,{order_id:requestRow.order_id,method:"manual"});
        await createUserNotification(env,requestRow.user_id,{title:"คืนเงินเรียบร้อยแล้ว",message:"คำขอคืนเงินของออเดอร์ "+requestRow.order_no+" ได้รับการยืนยันว่าคืนเงินแล้ว",link_url:"/orders",category:"refund"},ctx,{push:true,email:true});
        return json({success:true,status:"refunded"});
      }
      if(requestRow.status!=="pending"||requestRow.request_type!=="refund")throw new HttpError("คำขอนี้ไม่อยู่ในสถานะรอพิจารณาคืนเงิน",409);
      if(requestRow.payment_status!=="approved")throw new HttpError("ออเดอร์นี้ไม่ได้อยู่ในสถานะชำระเงินแล้ว",409);
      const purchase=await env.DB.prepare("SELECT id FROM wallet_transactions WHERE reference=? AND type='purchase' LIMIT 1").bind("purchase:"+requestRow.order_no).first();
      let walletRefunded=false;
      if(purchase){
        if(["sending","processing","completed"].includes(requestRow.fulfillment_status))throw new HttpError("ออเดอร์เริ่มส่งเติมหรือเติมสำเร็จแล้ว กรุณาตรวจสอบกับผู้ให้บริการก่อนดำเนินการคืนเครดิต",409);
        const existingRefund=await env.DB.prepare("SELECT id FROM wallet_transactions WHERE reference=? AND type='refund' LIMIT 1").bind("refund:"+requestRow.order_id).first();
        if(existingRefund)throw new HttpError("ออเดอร์นี้มีรายการคืนเครดิตแล้ว ป้องกันการคืนซ้ำ",409);
        const changes=await env.DB.batch([
          env.DB.prepare("INSERT OR IGNORE INTO wallet_transactions(id,user_id,type,amount_satang,status,reference,description) SELECT ?,user_id,'refund',total_satang,'completed',?,'คืนเครดิตจากคำขอคืนเงินออเดอร์' FROM orders WHERE id=? AND payment_status='approved'").bind(randomId(),"refund:"+requestRow.order_id,requestRow.order_id),
          env.DB.prepare("UPDATE wallets SET balance_satang=balance_satang+(SELECT amount_satang FROM wallet_transactions WHERE reference=? AND type='refund'),updated_at=datetime('now') WHERE user_id=? AND changes()=1").bind("refund:"+requestRow.order_id,requestRow.user_id),
          env.DB.prepare("UPDATE orders SET order_status='cancelled',updated_at=datetime('now') WHERE id=? AND payment_status='approved'").bind(requestRow.order_id),
          env.DB.prepare("UPDATE order_refund_requests SET status='refunded',admin_note=?,reviewed_by=?,reviewed_at=datetime('now'),refunded_at=datetime('now'),updated_at=datetime('now') WHERE id=? AND status='pending'").bind(note,admin.id,id)
        ]);
        if(!changes[0].meta.changes||!changes[1].meta.changes||!changes[3].meta.changes)throw new HttpError("ไม่สามารถคืนเครดิตได้ อาจมีการดำเนินการกับออเดอร์นี้ไปแล้ว",409);
        walletRefunded=true;
      }else{
        const changed=await env.DB.prepare("UPDATE order_refund_requests SET status='approved',admin_note=?,reviewed_by=?,reviewed_at=datetime('now'),updated_at=datetime('now') WHERE id=? AND status='pending'").bind(note,admin.id,id).run();
        if(!changed.meta.changes)throw new HttpError("คำขอเปลี่ยนสถานะแล้ว กรุณารีเฟรช",409);
        await env.DB.prepare("UPDATE orders SET order_status='cancelled',updated_at=datetime('now') WHERE id=? AND order_status NOT IN ('completed','cancelled')").bind(requestRow.order_id).run();
      }
      await audit(env,admin.id,"order.refund.approve","order_refund_request",id,{order_id:requestRow.order_id,wallet_refunded:walletRefunded});
      await createUserNotification(env,requestRow.user_id,{title:walletRefunded?"คืนเครดิตเรียบร้อยแล้ว":"อนุมัติคำขอคืนเงินแล้ว",message:walletRefunded?"คืนเครดิต "+(requestRow.total_satang/100).toFixed(2)+" บาทเข้ากระเป๋าของคุณแล้ว":"คำขอคืนเงินออเดอร์ "+requestRow.order_no+" ได้รับการอนุมัติแล้ว ทีมงานกำลังคืนเงินผ่านช่องทางชำระเดิม",link_url:"/orders",category:"refund"},ctx,{push:true,email:true});
      return json({success:true,status:walletRefunded?"refunded":"approved",wallet_refunded:walletRefunded});
    }

    if(path==="/api/admin/backups"&&method==="GET"){
      requireStoreOwner(admin);
      const rows=await env.DB.prepare("SELECT id,kind,source_backup_id,safety_backup_id,status,phase,progress,total_tables,processed_tables,total_rows,processed_rows,total_objects,processed_objects,total_bytes,processed_bytes,created_at,completed_at,error_message FROM backup_jobs WHERE kind='backup' ORDER BY created_at DESC LIMIT 100").all();
      return json({success:true,backups:(rows.results||[]).map(backupJobView)});
    }
    if(path==="/api/admin/backups"&&method==="POST"){
      requireStoreOwner(admin);
      const tables=await backupReadCurrentTables(env.DB);
      const totalRows=tables.reduce((sum,table)=>sum+table.row_count,0);
      const assets=await backupListLiveObjects(env.ASSETS);
      const id=randomId();
      const state={phase:"database",tables:tables.map(table=>({...table,row_offset:0,chunk_keys:[]})),table_index:0,asset_cursor:null,asset_page:0,asset_index_keys:[]};
      await env.DB.prepare("INSERT INTO backup_jobs(id,kind,status,phase,progress,total_tables,total_rows,total_objects,total_bytes,state_json,created_by) VALUES(?,'backup','running','database',0,?,?,?,?,?,?)").bind(id,tables.length,totalRows,assets.totalObjects,assets.totalBytes,JSON.stringify(state),admin.id).run();
      const job=await env.DB.prepare("SELECT * FROM backup_jobs WHERE id=?").bind(id).first();
      await audit(env,admin.id,"backup.start","backup",id,{tables:tables.length,total_rows:totalRows,total_objects:assets.totalObjects,total_bytes:assets.totalBytes});
      return json({success:true,job:backupJobView(job)},201);
    }
    const backupRestoreStep=path.match(/^\/api\/admin\/backups\/([^/]+)\/restore-step$/);
    if(backupRestoreStep&&method==="POST"){
      requireStoreOwner(admin);
      const id=decodeURIComponent(backupRestoreStep[1]);
      const job=await env.DB.prepare("SELECT * FROM backup_jobs WHERE id=? AND kind='restore'").bind(id).first();
      if(!job)throw new HttpError("ไม่พบงานกู้คืนข้อมูล",404);
      if(job.status!=="running")return json({success:true,job:backupJobView(job)});
      try{
        const state=JSON.parse(job.state_json||"{}"),manifest=await backupGetManifest(env.ASSETS,job.source_backup_id);
        let phase=state.phase||"clear",processedRows=Number(job.processed_rows||0),processedObjects=Number(job.processed_objects||0),processedTables=Number(job.processed_tables||0);
        if(phase==="clear"){
          const tableName=state.delete_order[state.delete_index]||null;
          if(!tableName){state.phase="insert";phase="insert";state.insert_index=0;state.insert_chunk_index=0;}
          else{
            const result=await env.DB.prepare("DELETE FROM "+backupSqlIdent(tableName)).run();
            processedRows+=Number(result.meta?.changes||0);processedTables++;
            state.delete_index++;
            if(state.delete_index>=(state.delete_order||[]).length){state.phase="insert";state.insert_index=0;state.insert_chunk_index=0;phase="insert";}
          }
        }
        if(phase==="insert"){
          const tableName=state.insert_order[state.insert_index]||null;
          if(!tableName){
            if(state.current_session){
              const session=state.current_session;
              await env.DB.prepare("INSERT OR REPLACE INTO sessions(id,user_id,token_hash,expires_at,created_at) VALUES(?,?,?,?,?)").bind(session.id,session.user_id,session.token_hash,session.expires_at,session.created_at).run();
            }
            state.phase="delete_assets";state.asset_delete_cursor=null;phase="delete_assets";
          }else{
            const currentTable=(state.current_tables||[]).find(table=>table.name===tableName);
            const sourceTable=(manifest.database.tables||[]).find(table=>table.name===tableName);
            if(!currentTable||!sourceTable||(RESTORE_KEEP_TABLES.has(tableName))){
              state.insert_index++;state.insert_chunk_index=0;
            }else{
              const chunkKeys=sourceTable.chunk_keys||[];
              const chunkKey=chunkKeys[state.insert_chunk_index];
              if(!chunkKey){
                state.insert_index++;state.insert_chunk_index=0;processedTables++;
              }else{
                const object=await env.ASSETS.get(chunkKey);
                if(!object)throw new Error("backup_chunk_missing:"+chunkKey);
                const rows=JSON.parse(await object.text()),currentCols=(currentTable.columns||[]).filter(column=>Number(column.hidden||0)===0).map(column=>column.name);
                const sourceCols=new Set((sourceTable.columns||[]).map(column=>column.name));
                const commonCols=currentCols.filter(name=>sourceCols.has(name));
                if(rows.length&&commonCols.length){
                  const columnsSql=commonCols.map(backupSqlIdent).join(",");
                  const placeholders=commonCols.map(()=>"?").join(",");
                  const sql="INSERT INTO "+backupSqlIdent(tableName)+"("+columnsSql+") VALUES("+placeholders+")";
                  for(let offset=0;offset<rows.length;offset+=25){
                    const statements=rows.slice(offset,offset+25).map(row=>env.DB.prepare(sql).bind(...commonCols.map(name=>row[name]===undefined?null:row[name])));
                    await env.DB.batch(statements);
                  }
                }
                processedRows+=rows.length;state.insert_chunk_index++;
              }
            }
          }
        }
        if(state.phase==="delete_assets"){
          const page=await env.ASSETS.list({limit:25,...(state.asset_delete_cursor?{cursor:state.asset_delete_cursor}:{})});
          const keys=(page.objects||[]).map(object=>object.key).filter(key=>!String(key).startsWith(BACKUP_R2_PREFIX));
          for(const key of keys)await env.ASSETS.delete(key);
          processedObjects+=keys.length;
          state.asset_delete_cursor=page.truncated?page.cursor:null;
          if(!state.asset_delete_cursor){state.phase="restore_assets";state.asset_index_file_index=0;state.asset_entry_index=0;}
        }
        if(state.phase==="restore_assets"){
          const indexKeys=manifest.assets?.index_keys||[];
          if(state.asset_index_file_index>=indexKeys.length){
            state.phase="completed";
          }else{
            const indexObject=await env.ASSETS.get(indexKeys[state.asset_index_file_index]);
            if(!indexObject)throw new Error("backup_asset_index_missing");
            const entries=JSON.parse(await indexObject.text()),offset=Number(state.asset_entry_index||0),batch=entries.slice(offset,offset+5);
            for(const entry of batch){
              const source=await env.ASSETS.get(entry.backup_key);
              if(!source)throw new Error("backup_asset_missing:"+entry.backup_key);
              await env.ASSETS.put(entry.original_key,source.body,{httpMetadata:entry.http_metadata||{},customMetadata:entry.custom_metadata||{}});
              processedObjects++;
            }
            state.asset_entry_index=offset+batch.length;
            if(state.asset_entry_index>=entries.length){state.asset_index_file_index++;state.asset_entry_index=0;}
            if(!entries.length&&state.asset_index_file_index<indexKeys.length)state.asset_index_file_index++;
          }
        }
        let progress=0;
        if(state.phase==="clear"||state.phase==="insert")progress=job.total_rows?Math.floor(75*processedRows/Number(job.total_rows)):75;
        else progress=75+(job.total_objects?Math.floor(25*processedObjects/Number(job.total_objects)):25);
        if(state.phase==="completed"){
          progress=100;
          await audit(env,admin.id,"backup.restore.complete","backup",job.source_backup_id,{restore_job_id:id,safety_backup_id:job.safety_backup_id});
        }
        await backupSetJob(env,id,{
          status:state.phase==="completed"?"completed":"running",phase:state.phase,progress:Math.max(0,Math.min(100,progress)),
          processed_rows:processedRows,processed_objects:processedObjects,processed_tables:processedTables,
          state_json:JSON.stringify(state),completed_at:state.phase==="completed"?new Date().toISOString().replace("T"," ").replace("Z",""):null
        });
      }catch(error){
        await backupSetJob(env,id,{status:"failed",phase:"failed",error_message:String(error&&error.message||"restore_failed").slice(0,500)});
        console.error("creamyu_backup_restore_failed",error&&error.message?error.message:"unknown");
      }
      const refreshed=await env.DB.prepare("SELECT * FROM backup_jobs WHERE id=?").bind(id).first();
      return json({success:true,job:backupJobView(refreshed)});
    }

    const backupRestoreStart=path.match(/^\/api\/admin\/backups\/([^/]+)\/restore$/);
    if(backupRestoreStart&&method==="POST"){
      requireStoreOwner(admin);
      const sourceId=decodeURIComponent(backupRestoreStart[1]),body=await readJson(request),safetyId=String(body.safety_backup_id||"");
      const [source,safety]=await Promise.all([
        env.DB.prepare("SELECT id,status,kind FROM backup_jobs WHERE id=?").bind(sourceId).first(),
        env.DB.prepare("SELECT id,status,kind FROM backup_jobs WHERE id=?").bind(safetyId).first()
      ]);
      if(!source||source.kind!=="backup"||source.status!=="completed")throw new HttpError("เลือกได้เฉพาะข้อมูลสำรองที่เสร็จสมบูรณ์",409);
      if(!safety||safety.kind!=="backup"||safety.status!=="completed")throw new HttpError("ต้องสำรองข้อมูลปัจจุบันให้เสร็จก่อนเริ่มกู้คืน",409);
      const manifest=await backupGetManifest(env.ASSETS,sourceId),usersTable=(manifest.database.tables||[]).find(table=>table.name==="users");
      if(!usersTable)throw new HttpError("ข้อมูลสำรองนี้ไม่มีข้อมูลบัญชีผู้ดูแล จึงไม่สามารถกู้คืนอย่างปลอดภัยได้",409);
      let ownerFound=false;
      for(const key of usersTable.chunk_keys||[]){
        const object=await env.ASSETS.get(key);if(!object)throw new HttpError("ไฟล์ข้อมูลผู้ใช้ในชุดสำรองสูญหาย",409);
        const rows=JSON.parse(await object.text());
        if(rows.some(row=>row.id===admin.id&&row.role==="admin"&&Number(row.is_owner)===1)){ownerFound=true;break;}
      }
      if(!ownerFound)throw new HttpError("ไม่สามารถกู้คืนได้ เพราะชุดสำรองนี้ไม่มีบัญชี Owner ปัจจุบัน หรือไม่มีสิทธิ์ Owner แล้ว",409);
      const currentTables=await backupReadCurrentTables(env.DB),sourceMap=new Map((manifest.database.tables||[]).map(table=>[table.name,table]));
      for(const table of currentTables){
        const saved=sourceMap.get(table.name);
        if(!saved)continue;
        const savedNames=new Set((saved.columns||[]).map(column=>column.name));
        const requiredMissing=(table.columns||[]).find(column=>!savedNames.has(column.name)&&Number(column.notnull)===1&&column.default_value===null&&Number(column.primary_key)===0&&!RESTORE_KEEP_TABLES.has(table.name));
        if(requiredMissing)throw new HttpError("ชุดสำรองเก่ากว่าโครงสร้างปัจจุบันและไม่มีข้อมูลคอลัมน์ "+table.name+"."+requiredMissing.name+" จึงป้องกันการกู้คืนที่อาจทำให้ข้อมูลเสียหาย",409);
      }
      const order=backupDependencyOrder(currentTables),deleteOrder=order.slice().reverse().filter(name=>!RESTORE_KEEP_TABLES.has(name)),insertOrder=order.filter(name=>!RESTORE_KEEP_TABLES.has(name));
      let currentRows=0;
      for(const table of currentTables)if(!RESTORE_KEEP_TABLES.has(table.name))currentRows+=table.row_count;
      const restoreRows=(manifest.database.tables||[]).filter(table=>!RESTORE_KEEP_TABLES.has(table.name)&&currentTables.some(current=>current.name===table.name)).reduce((sum,table)=>sum+Number(table.row_count||0),0);
      const currentAssets=await backupListLiveObjects(env.ASSETS),sourceAssets=Number(manifest.assets?.total_objects||0),id=randomId();
      const token=getCookie(request,SESSION_COOKIE),tokenHash=token?await digest(token):null;
      const currentSession=tokenHash?await env.DB.prepare("SELECT id,user_id,token_hash,expires_at,created_at FROM sessions WHERE token_hash=? AND user_id=?").bind(tokenHash,admin.id).first():null;
      const state={phase:"clear",delete_order:deleteOrder,delete_index:0,insert_order:insertOrder,insert_index:0,insert_chunk_index:0,current_tables:currentTables,current_session:currentSession||null,asset_delete_cursor:null,asset_index_file_index:0,asset_entry_index:0};
      await env.DB.prepare("INSERT INTO backup_jobs(id,kind,source_backup_id,safety_backup_id,status,phase,progress,total_tables,total_rows,total_objects,total_bytes,state_json,created_by) VALUES(?,'restore',?,?,'running','clear',0,?,?,?,?,?,?,?)").bind(id,sourceId,safetyId,deleteOrder.length+insertOrder.length,currentRows+restoreRows,currentAssets.totalObjects+sourceAssets,(currentAssets.totalBytes+Number(manifest.assets?.total_bytes||0))*2,JSON.stringify(state),admin.id).run();
      await audit(env,admin.id,"backup.restore.start","backup",sourceId,{restore_job_id:id,safety_backup_id:safetyId});
      const job=await env.DB.prepare("SELECT * FROM backup_jobs WHERE id=?").bind(id).first();
      return json({success:true,job:backupJobView(job)},201);
    }

    const backupStepRoute=path.match(/^\/api\/admin\/backups\/([^/]+)\/step$/);
    if(backupStepRoute&&method==="POST"){
      requireStoreOwner(admin);
      const id=decodeURIComponent(backupStepRoute[1]),job=await env.DB.prepare("SELECT * FROM backup_jobs WHERE id=? AND kind='backup'").bind(id).first();
      if(!job)throw new HttpError("ไม่พบงานสำรองข้อมูล",404);
      if(job.status!=="running")return json({success:true,job:backupJobView(job)});
      try{
        const state=JSON.parse(job.state_json||"{}");
        let phase=state.phase||"database",processedRows=Number(job.processed_rows||0),processedTables=Number(job.processed_tables||0),processedObjects=Number(job.processed_objects||0),processedBytes=Number(job.processed_bytes||0);
        if(phase==="database"){
          let table=state.tables[state.table_index];
          while(table&&Number(table.row_offset||0)>=Number(table.row_count||0)){
            processedTables++;state.table_index++;state.row_offset=0;table=state.tables[state.table_index];
          }
          if(!table){
            state.phase="assets";phase="assets";
          }else{
            const offset=Number(state.row_offset||0),rowsResult=await env.DB.prepare("SELECT * FROM "+backupSqlIdent(table.name)+" ORDER BY rowid LIMIT ? OFFSET ?").bind(BACKUP_PAGE_SIZE,offset).all();
            const rows=rowsResult.results||[];
            if(rows.length){
              const chunkIndex=table.chunk_keys.length,key=BACKUP_R2_PREFIX+id+"/database/"+table.name+"/"+String(chunkIndex).padStart(6,"0")+".json";
              await env.ASSETS.put(key,JSON.stringify(rows),{httpMetadata:{contentType:"application/json",cacheControl:"private, no-store"}});
              table.chunk_keys.push(key);state.row_offset=offset+rows.length;table.row_offset=state.row_offset;processedRows+=rows.length;
            }else{
              processedTables++;state.table_index++;state.row_offset=0;
            }
            if(state.row_offset>=Number(table.row_count||0)){processedTables++;state.table_index++;state.row_offset=0;}
          }
        }
        if(state.phase==="assets"){
          const page=await env.ASSETS.list({limit:5,...(state.asset_cursor?{cursor:state.asset_cursor}:{})}),entries=[];
          for(const item of page.objects||[]){
            if(String(item.key||"").startsWith(BACKUP_R2_PREFIX))continue;
            const target=BACKUP_R2_PREFIX+id+"/assets/"+item.key;
            const entry=await backupCopyAsset(env.ASSETS,item.key,target);
            entries.push(entry);processedObjects++;processedBytes+=Number(entry.size||0);
          }
          if(entries.length){
            const indexKey=BACKUP_R2_PREFIX+id+"/assets/index-"+String(state.asset_page).padStart(6,"0")+".json";
            await env.ASSETS.put(indexKey,JSON.stringify(entries),{httpMetadata:{contentType:"application/json",cacheControl:"private, no-store"}});
            state.asset_index_keys.push(indexKey);state.asset_page++;
          }
          state.asset_cursor=page.truncated?page.cursor:null;
          if(!state.asset_cursor)state.phase="manifest";
        }
        let progress=0;
        if(state.phase==="database")progress=job.total_rows?Math.floor(70*processedRows/Number(job.total_rows)):70;
        else if(state.phase==="assets")progress=70+(job.total_bytes?Math.floor(25*processedBytes/Number(job.total_bytes)):25*(job.total_objects?processedObjects/Number(job.total_objects):1));
        else progress=98;
        if(state.phase==="manifest"){
          const manifest={
            format:"CREAMYU_FULL_BACKUP",version:1,backup_id:id,created_at:job.created_at,
            database:{table_count:state.tables.length,total_rows:Number(job.total_rows||0),tables:state.tables.map(table=>({name:table.name,sql:table.sql,row_count:table.row_count,columns:table.columns,foreign_keys:table.foreign_keys,chunk_keys:table.chunk_keys}))},
            assets:{total_objects:Number(job.total_objects||0),total_bytes:Number(job.total_bytes||0),index_keys:state.asset_index_keys},
            restore_excluded_tables:Array.from(RESTORE_KEEP_TABLES)
          };
          await env.ASSETS.put(BACKUP_R2_PREFIX+id+"/manifest.json",JSON.stringify(manifest),{httpMetadata:{contentType:"application/json",cacheControl:"private, no-store"}});
          state.phase="completed";progress=100;
          await audit(env,admin.id,"backup.complete","backup",id,{tables:state.tables.length,rows:processedRows,objects:processedObjects,bytes:processedBytes});
        }
        await backupSetJob(env,id,{
          status:state.phase==="completed"?"completed":"running",phase:state.phase,progress:Math.max(0,Math.min(100,progress)),
          processed_tables:processedTables,processed_rows:processedRows,processed_objects:processedObjects,processed_bytes:processedBytes,
          state_json:JSON.stringify(state),completed_at:state.phase==="completed"?new Date().toISOString().replace("T"," ").replace("Z",""):null
        });
      }catch(error){
        await backupSetJob(env,id,{status:"failed",phase:"failed",error_message:String(error&&error.message||"backup_failed").slice(0,500)});
        console.error("creamyu_backup_step_failed",error&&error.message?error.message:"unknown");
      }
      const refreshed=await env.DB.prepare("SELECT * FROM backup_jobs WHERE id=?").bind(id).first();
      return json({success:true,job:backupJobView(refreshed)});
    }

    const backupDetailRoute=path.match(/^\/api\/admin\/backups\/([^/]+)$/);
    if(backupDetailRoute&&method==="GET"){
      requireStoreOwner(admin);
      const id=decodeURIComponent(backupDetailRoute[1]),job=await env.DB.prepare("SELECT * FROM backup_jobs WHERE id=? AND kind='backup'").bind(id).first();
      if(!job)throw new HttpError("ไม่พบข้อมูลสำรอง",404);
      let detail=null;
      if(job.status==="completed"){
        const manifest=await backupGetManifest(env.ASSETS,id);
        detail={
          format:manifest.format,version:manifest.version,created_at:manifest.created_at,
          database:{table_count:manifest.database.table_count,total_rows:manifest.database.total_rows,tables:(manifest.database.tables||[]).map(table=>({name:table.name,row_count:table.row_count,chunk_count:(table.chunk_keys||[]).length}))},
          assets:{total_objects:manifest.assets.total_objects,total_bytes:manifest.assets.total_bytes,index_files:(manifest.assets.index_keys||[]).length}
        };
      }
      return json({success:true,job:backupJobView(job),detail});
    }
    if(backupDetailRoute&&method==="DELETE"){
      requireStoreOwner(admin);
      const id=decodeURIComponent(backupDetailRoute[1]),job=await env.DB.prepare("SELECT id,status,kind FROM backup_jobs WHERE id=?").bind(id).first();
      if(!job||job.kind!=="backup")throw new HttpError("ไม่พบข้อมูลสำรอง",404);
      if(job.status==="running")throw new HttpError("ไม่สามารถลบข้อมูลสำรองที่กำลังทำงาน",409);
      const active=await env.DB.prepare("SELECT id FROM backup_jobs WHERE kind='restore' AND source_backup_id=? AND status='running' LIMIT 1").bind(id).first();
      if(active)throw new HttpError("ไม่สามารถลบข้อมูลสำรองระหว่างกู้คืน",409);
      let cursor=null;
      do{
        const page=await env.ASSETS.list({prefix:BACKUP_R2_PREFIX+id+"/",limit:1000,...(cursor?{cursor}:{})});
        for(const object of page.objects||[])await env.ASSETS.delete(object.key);
        cursor=page.truncated?page.cursor:null;
      }while(cursor);
      await env.DB.prepare("DELETE FROM backup_jobs WHERE id=?").bind(id).run();
      await audit(env,admin.id,"backup.delete","backup",id);
      return json({success:true});
    }

    if(path.startsWith("/api/admin/management/")||path==="/api/admin/management")requireStoreOwner(admin);
    else enforceAdminApiPermission(admin,path,method);
if(path==="/api/admin/management"&&method==="GET"){
      const [admins,invites]=await Promise.all([
        env.DB.prepare("SELECT id,username,email,created_at,is_owner,admin_permissions_json FROM users WHERE role='admin' ORDER BY is_owner DESC,created_at,id").all(),
        env.DB.prepare("SELECT i.id,i.created_at,i.expires_at,i.used_at,i.revoked_at,u.username AS created_by_username,CASE WHEN i.revoked_at IS NOT NULL THEN 'revoked' WHEN i.used_at IS NOT NULL THEN 'used' WHEN i.expires_at<=datetime('now') THEN 'expired' ELSE 'pending' END AS status FROM admin_invites i LEFT JOIN users u ON u.id=i.created_by ORDER BY i.created_at DESC LIMIT 30").all()
      ]);
      return json({success:true,admins:(admins.results||[]).map(x=>({...x,is_owner:!!x.is_owner,permissions:parseAdminPermissions(x.admin_permissions_json)})),invites:invites.results||[]});
    }
    if(path==="/api/admin/management/invites"&&method==="POST"){
      const b=await readJson(request),permissions=validateAdminPermissions(b.permissions),id=randomId(),token=randomToken(),tokenHash=await digest(token);
      const expiresAt=new Date(Date.now()+24*60*60*1000).toISOString().replace("T"," ").replace(/\.\d{3}Z$/,"");
      await env.DB.prepare("INSERT INTO admin_invites(id,token_hash,created_by,permissions_json,expires_at) VALUES(?,?,?,?,?)").bind(id,tokenHash,admin.id,JSON.stringify(permissions),expiresAt).run();
      await audit(env,admin.id,"admin.invite.create","admin_invite",id,{expires_at:expiresAt,permissions});
      return json({success:true,invite:{id,url:new URL("/admin/invite/"+token,request.url).toString(),expires_at:expiresAt,permissions}},201);
    }
    const adminInviteRevoke=path.match(/^\/api\/admin\/management\/invites\/([^/]+)$/);
    if(adminInviteRevoke&&method==="DELETE"){
      const id=decodeURIComponent(adminInviteRevoke[1]);
      const result=await env.DB.prepare("UPDATE admin_invites SET revoked_at=datetime('now') WHERE id=? AND used_at IS NULL AND revoked_at IS NULL AND expires_at>datetime('now')").bind(id).run();
      if(!result.meta.changes)throw new HttpError("ลิงก์นี้ถูกใช้แล้ว หมดอายุ หรือถูกยกเลิกไปแล้ว",409);
      await audit(env,admin.id,"admin.invite.revoke","admin_invite",id);
      return json({success:true});
    }
    const managedAdmin=path.match(/^\/api\/admin\/management\/admins\/([^/]+)$/);
    if(managedAdmin&&method==="PATCH"){
      const id=decodeURIComponent(managedAdmin[1]),body=await readJson(request);
      const target=await env.DB.prepare("SELECT id,username,is_owner FROM users WHERE id=? AND role='admin'").bind(id).first();
      if(!target)throw new HttpError("ไม่พบบัญชีแอดมิน",404);
      if(Number(target.is_owner)===1)throw new HttpError("ไม่สามารถแก้ไขหรือลดสิทธิ์เจ้าของร้านได้",403);
      if(body.action==="demote"){
        const result=await env.DB.prepare("UPDATE users SET role='customer',is_owner=0,admin_permissions_json='[]',updated_at=datetime('now') WHERE id=? AND role='admin' AND is_owner=0").bind(id).run();
        if(!result.meta.changes)throw new HttpError("ไม่สามารถถอดสิทธิ์แอดมินได้",409);
        await env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(id).run();
        await audit(env,admin.id,"admin.demote","user",id,{username:target.username});
        return json({success:true,demoted:true});
      }
      const permissions=validateAdminPermissions(body.permissions);
      const result=await env.DB.prepare("UPDATE users SET admin_permissions_json=?,updated_at=datetime('now') WHERE id=? AND role='admin' AND is_owner=0").bind(JSON.stringify(permissions),id).run();
      if(!result.meta.changes)throw new HttpError("ไม่สามารถแก้ไขสิทธิ์แอดมินได้",409);
      await audit(env,admin.id,"admin.permissions.update","user",id,{username:target.username,permissions});
      return json({success:true,permissions});
    }

    if (path === "/api/admin/brand-logo" && method === "POST") {
      const form=await request.formData(),file=form.get("file");
      if(!(file instanceof File)||file.size<1||file.size>MAX_SLIP_BYTES)throw new HttpError("กรุณาเลือกรูปโลโก้ JPG ขนาดไม่เกิน 5 MB");
      const bytes=new Uint8Array(await file.arrayBuffer()),mime=await slipMime(bytes);
      if(mime!=="image/jpeg")throw new HttpError("กรุณาใช้ไฟล์ creamyu-logo-master.jpg ที่ดาวน์โหลดจากหน้า CREAMYU");
      const iconSpecs=[["icon192",192],["icon512",512],["apple180",180],["favicon32",32]],icons=[];
      for(const [field,size] of iconSpecs){const iconFile=form.get(field);if(!(iconFile instanceof File)||iconFile.size<1||iconFile.size>1024*1024)throw new HttpError("สร้างไอคอนแอปไม่ครบ กรุณาเลือกโลโก้และลองใหม่");const iconBytes=new Uint8Array(await iconFile.arrayBuffer());if(await slipMime(iconBytes)!=="image/jpeg")throw new HttpError("ไฟล์ไอคอนแอปไม่ถูกต้อง กรุณาลองอัปโหลดใหม่");icons.push({key:"app-icons/creamyu-"+size+".jpg",bytes:iconBytes});}
      await env.ASSETS.put("brand/creamyu-logo.jpg",bytes,{httpMetadata:{contentType:"image/jpeg",cacheControl:"public, max-age=300"}});
      for(const icon of icons)await env.ASSETS.put(icon.key,icon.bytes,{httpMetadata:{contentType:"image/jpeg",cacheControl:"public, max-age=300"}});
      await audit(env,admin.id,"asset.brand_logo.replace","brand_asset","creamyu-logo",{mime_type:mime,size:bytes.length,app_icon_sizes:[192,512,180,32]});
      return json({success:true,url:"/brand/creamyu-logo.jpg?v=4",icons_updated:true});
    }
    if (path === "/api/admin/uploads/images" && method === "POST") {
      const form=await request.formData(),file=form.get("file");
      if(!(file instanceof File)||file.size<1||file.size>MAX_SLIP_BYTES)throw new HttpError("กรุณาเลือกรูปภาพขนาดไม่เกิน 5 MB");
      const bytes=new Uint8Array(await file.arrayBuffer()),mime=await slipMime(bytes);if(!mime)throw new HttpError("รองรับเฉพาะไฟล์ JPG, PNG หรือ WEBP");
      const id=randomId(),ext=mime==="image/png"?"png":mime==="image/webp"?"webp":"jpg",key="images/"+id+"."+ext;
      await env.ASSETS.put(key,bytes,{httpMetadata:{contentType:mime,cacheControl:"public, max-age=31536000, immutable"}});
      await audit(env,admin.id,"asset.image.upload","image",id,{mime_type:mime,size:bytes.length});return json({success:true,url:"/media/"+id});
    }
    if (path === "/api/admin/package-images" && method === "POST") {
      const form=await request.formData(),file=form.get("file");
      if(!(file instanceof File)||file.size<1||file.size>5*1024*1024)throw new HttpError("กรุณาเลือกรูปภาพขนาดไม่เกิน 5 MB");
      const bytes=new Uint8Array(await file.arrayBuffer()),mime=await slipMime(bytes);
      if(!mime)throw new HttpError("รองรับเฉพาะไฟล์ JPG, PNG หรือ WEBP");
      const id=randomId(),ext=mime==="image/png"?"png":mime==="image/webp"?"webp":"jpg",key="images/"+id+"."+ext;
      await env.ASSETS.put(key,bytes,{httpMetadata:{contentType:mime,cacheControl:"public, max-age=31536000, immutable"},customMetadata:{uploadedBy:admin.id,kind:"package"}});
      await audit(env,admin.id,"package.image.upload","package_image",id,{mime_type:mime,size:bytes.length});
      return json({success:true,url:"/media/"+id},201);
    }
    if (path === "/api/admin/announcements" && method === "GET") {
      const rows=await env.DB.prepare("SELECT a.id,a.title,a.active,a.created_at,a.updated_at,(SELECT COUNT(*) FROM announcement_attachments f WHERE f.announcement_id=a.id) AS attachment_count FROM announcements a ORDER BY a.updated_at DESC,a.created_at DESC").all();
      return json({success:true,announcements:(rows.results||[]).map(x=>Object.assign({},x,{active:!!x.active}))});
    }
    if (path === "/api/admin/announcements" && method === "POST") {
      const body=await readJson(request),title=String(body.title||"").trim().slice(0,160);if(!title)throw new HttpError("กรุณากรอกหัวข้อประกาศ");
      const id=randomId(),html=sanitizeAnnouncementHtml(body.html_content);
      await env.DB.prepare("INSERT INTO announcements(id,title,html_content,active,created_by) VALUES(?,?,?,?,?)").bind(id,title,html,body.active?1:0,admin.id).run();
      await audit(env,admin.id,"announcement.create","announcement",id);return json({success:true,id},201);
    }
    const announcementAdmin=path.match(/^\/api\/admin\/announcements\/([^/]+)$/);
    if (announcementAdmin && method === "GET") {
      const id=decodeURIComponent(announcementAdmin[1]),announcement=await env.DB.prepare("SELECT id,title,html_content,active,created_at,updated_at FROM announcements WHERE id=?").bind(id).first();
      if(!announcement)throw new HttpError("ไม่พบประกาศ",404);
      const files=await env.DB.prepare("SELECT id,file_name,mime_type,file_size,created_at FROM announcement_attachments WHERE announcement_id=? ORDER BY created_at,id").bind(id).all();
      return json({success:true,announcement:Object.assign({},announcement,{active:!!announcement.active}),attachments:files.results||[]});
    }
    if (announcementAdmin && method === "PUT") {
      const id=decodeURIComponent(announcementAdmin[1]),body=await readJson(request),title=String(body.title||"").trim().slice(0,160);if(!title)throw new HttpError("กรุณากรอกหัวข้อประกาศ");
      const result=await env.DB.prepare("UPDATE announcements SET title=?,html_content=?,active=?,updated_at=datetime('now') WHERE id=?").bind(title,sanitizeAnnouncementHtml(body.html_content),body.active?1:0,id).run();
      if(!result.meta.changes)throw new HttpError("ไม่พบประกาศ",404);
      await audit(env,admin.id,"announcement.update","announcement",id);return json({success:true});
    }
    if (announcementAdmin && method === "DELETE") {
      const id=decodeURIComponent(announcementAdmin[1]),files=await env.DB.prepare("SELECT object_key FROM announcement_attachments WHERE announcement_id=?").bind(id).all();
      for(const file of files.results||[])await env.ASSETS.delete(file.object_key);
      const result=await env.DB.prepare("DELETE FROM announcements WHERE id=?").bind(id).run();if(!result.meta.changes)throw new HttpError("ไม่พบประกาศ",404);
      await audit(env,admin.id,"announcement.delete","announcement",id);return json({success:true});
    }
    const announcementAttachmentList=path.match(/^\/api\/admin\/announcements\/([^/]+)\/attachments$/);
    if (announcementAttachmentList && method === "POST") {
      const announcementId=decodeURIComponent(announcementAttachmentList[1]),exists=await env.DB.prepare("SELECT id FROM announcements WHERE id=?").bind(announcementId).first();
      if(!exists)throw new HttpError("ไม่พบประกาศ",404);
      const form=await request.formData(),file=form.get("file");if(!(file instanceof File)||file.size<1||file.size>MAX_ANNOUNCEMENT_FILE_BYTES)throw new HttpError("กรุณาเลือกไฟล์ขนาดไม่เกิน 20 MB");
      const mime=announcementMime(file),name=String(file.name||"ไฟล์แนบ").replace(/[\/\\\r\n\0]/g,"_").slice(0,180),id=randomId(),ext=name.includes(".")?name.split(".").pop().toLowerCase():"";
      if(mime==="application/pdf"){const check=new Uint8Array(await file.slice(0,5).arrayBuffer());if(String.fromCharCode(...check)!=="%PDF-")throw new HttpError("ไฟล์ PDF ไม่ถูกต้อง");}
      const bytes=new Uint8Array(await file.arrayBuffer()),key="announcements/"+announcementId+"/"+id+(ext?"."+ext:"");
      await env.ASSETS.put(key,bytes,{httpMetadata:{contentType:mime,cacheControl:"private, no-store"},customMetadata:{announcementId,attachmentId:id}});
      try{await env.DB.prepare("INSERT INTO announcement_attachments(id,announcement_id,object_key,file_name,mime_type,file_size) VALUES(?,?,?,?,?,?)").bind(id,announcementId,key,name,mime,bytes.length).run();}
      catch(error){await env.ASSETS.delete(key);throw error;}
      await audit(env,admin.id,"announcement.attachment.upload","announcement_attachment",id,{announcement_id:announcementId,size:bytes.length});
      return json({success:true,id,file_name:name,mime_type:mime,file_size:bytes.length},201);
    }
    const announcementAttachment=path.match(/^\/api\/admin\/announcements\/([^/]+)\/attachments\/([^/]+)$/);
    if (announcementAttachment && method === "DELETE") {
      const announcementId=decodeURIComponent(announcementAttachment[1]),fileId=decodeURIComponent(announcementAttachment[2]),file=await env.DB.prepare("SELECT object_key FROM announcement_attachments WHERE id=? AND announcement_id=?").bind(fileId,announcementId).first();
      if(!file)throw new HttpError("ไม่พบไฟล์แนบ",404);
      await env.ASSETS.delete(file.object_key);await env.DB.prepare("DELETE FROM announcement_attachments WHERE id=? AND announcement_id=?").bind(fileId,announcementId).run();
      await audit(env,admin.id,"announcement.attachment.delete","announcement_attachment",fileId);return json({success:true});
    }

    if (path === "/api/admin/overview" && method === "GET") {
      const c = await env.DB.prepare("SELECT COUNT(*) AS total_orders,SUM(CASE WHEN payment_status='pending_review' THEN 1 ELSE 0 END) AS pending_review FROM orders").first();
      const r = await env.DB.prepare("SELECT COALESCE(SUM(total_satang),0) AS revenue_satang,COALESCE(SUM(cost_satang),0) AS cost_satang,COALESCE(SUM(total_satang-cost_satang),0) AS profit_satang FROM orders WHERE payment_status='approved' AND NOT EXISTS(SELECT 1 FROM wallet_transactions wt WHERE wt.reference='refund:'||orders.id)").first();
      const n = await env.DB.prepare("SELECT COUNT(*) AS unread FROM admin_notifications WHERE is_read=0").first();
      const d = await env.DB.prepare("SELECT COUNT(*) AS pending FROM wallet_deposits WHERE status='pending_review' AND slip_key IS NOT NULL").first();
      const a = await env.DB.prepare("SELECT COUNT(*) AS pending FROM users WHERE agent_status='pending'").first();
      return json({success:true,stats:{total_orders:Number(c.total_orders||0),pending_review:Number(c.pending_review||0),revenue_satang:Number(r.revenue_satang||0),cost_satang:Number(r.cost_satang||0),profit_satang:Number(r.profit_satang||0),unread_notifications:Number(n.unread||0),pending_deposits:Number(d.pending||0),pending_agents:Number(a.pending||0)}});
    }
    if (path === "/api/admin/orders" && method === "GET") {
      const rows = await env.DB.prepare("SELECT o.*,u.username,(SELECT p.id FROM payments p WHERE p.order_id=o.id ORDER BY p.created_at DESC LIMIT 1) AS payment_id,CASE WHEN EXISTS(SELECT 1 FROM wallet_transactions wt WHERE wt.reference='purchase:'||o.order_no AND wt.type='purchase') THEN 'wallet' ELSE 'promptpay' END AS payment_method,(SELECT rr.status FROM order_refund_requests rr WHERE rr.order_id=o.id ORDER BY rr.created_at DESC LIMIT 1) AS refund_request_status,(SELECT rr.request_type FROM order_refund_requests rr WHERE rr.order_id=o.id ORDER BY rr.created_at DESC LIMIT 1) AS refund_request_type FROM orders o JOIN users u ON u.id=o.user_id ORDER BY o.created_at DESC LIMIT 200").all();
      return json({success:true,orders:rows.results || []});
    }
    const adminOrderDeleteRoute = path.match(/^\/api\/admin\/orders\/([^/]+)$/);
    if (adminOrderDeleteRoute && method === "DELETE") {
      const oid = decodeURIComponent(adminOrderDeleteRoute[1]);
      const order = await env.DB.prepare("SELECT id,order_no,payment_status,fulfillment_status,provider_order_id,total_satang FROM orders WHERE id=?").bind(oid).first();
      if (!order) throw new HttpError("ไม่พบคำสั่งซื้อ",404);
      if (!["unpaid","pending_review","rejected"].includes(order.payment_status) || order.fulfillment_status !== "not_started" || order.provider_order_id) {
        throw new HttpError("ลบไม่ได้ เนื่องจากคำสั่งซื้อนี้ผ่านการอนุมัติหรือเริ่มดำเนินการแล้ว",409);
      }
      const slips = await env.DB.prepare("SELECT slip_key FROM payments WHERE order_id=?").bind(oid).all();
      const removed = await env.DB.prepare("DELETE FROM orders WHERE id=? AND payment_status IN ('unpaid','pending_review','rejected') AND fulfillment_status='not_started' AND provider_order_id IS NULL AND NOT EXISTS (SELECT 1 FROM payments WHERE order_id=orders.id AND status='approved')").bind(oid).run();
      if (!removed.meta.changes) throw new HttpError("รายการนี้เปลี่ยนสถานะแล้ว จึงไม่สามารถลบได้",409);
      await env.DB.prepare("DELETE FROM admin_notifications WHERE entity_type='order' AND entity_id=?").bind(oid).run();
      await audit(env,admin.id,"order.delete","order",oid,{order_no:order.order_no,payment_status:order.payment_status,total_satang:order.total_satang});
      for (const row of slips.results || []) {
        if (row.slip_key) {
          try { await env.ASSETS.delete(row.slip_key); }
          catch (error) { console.error("order_slip_cleanup_failed",oid); }
        }
      }
      return json({success:true});
    }
    const slipRoute = path.match(/^\/api\/admin\/orders\/([^/]+)\/slip$/);
    if (slipRoute && method === "GET") {
      const o = await env.DB.prepare("SELECT o.order_no,o.total_satang,p.slip_key FROM orders o JOIN payments p ON p.order_id=o.id WHERE o.id=? ORDER BY p.created_at DESC LIMIT 1").bind(decodeURIComponent(slipRoute[1])).first();
      if (!o) throw new HttpError("ไม่พบหลักฐานการชำระเงิน",404);
      const object = await env.ASSETS.get(o.slip_key); if (!object) throw new HttpError("ไม่พบไฟล์หลักฐานการชำระเงิน",404);
      return json({success:true,order_no:o.order_no,amount_satang:o.total_satang,url:"data:"+(object.httpMetadata.contentType||"image/jpeg")+";base64,"+toB64(new Uint8Array(await object.arrayBuffer()))});
    }
    const review = path.match(/^\/api\/admin\/orders\/([^/]+)\/payment$/);
    if (review && method === "PATCH") {
      const oid = decodeURIComponent(review[1]), b = await readJson(request);
      if (!["approve","reject"].includes(b.action)) throw new HttpError("คำสั่งไม่ถูกต้อง");
      const paymentStatus = b.action==="approve"?"approved":"rejected";
      const orderStatus = b.action==="approve"?"paid":"awaiting_payment";
      const latest = await env.DB.prepare("SELECT id FROM payments WHERE order_id=? AND status='pending_review' ORDER BY created_at DESC LIMIT 1").bind(oid).first();
      if (!latest) throw new HttpError("ออเดอร์นี้ถูกตรวจสอบไปแล้ว หรือไม่มีสลิปรอตรวจสอบ",409);
      const changes = await env.DB.batch([
        env.DB.prepare("UPDATE payments SET status=?,reviewer_id=?,reviewed_at=datetime('now') WHERE id=? AND status='pending_review'").bind(paymentStatus,admin.id,latest.id),
        env.DB.prepare("UPDATE orders SET payment_status=?,order_status=?,approved_by=?,approved_at=CASE WHEN ?='approved' THEN datetime('now') ELSE approved_at END,updated_at=datetime('now') WHERE id=? AND payment_status='pending_review'").bind(paymentStatus,orderStatus,b.action==="approve"?admin.id:null,paymentStatus,oid)
      ]);
      if (!changes[0].meta.changes || !changes[1].meta.changes) throw new HttpError("ออเดอร์นี้ถูกตรวจสอบไปแล้ว",409);
      await audit(env,admin.id,"payment."+b.action,"order",oid);
      const reviewedOrder=await env.DB.prepare("SELECT user_id,order_no,game_name_snapshot FROM orders WHERE id=?").bind(oid).first();
      if(reviewedOrder)await createUserNotification(env,reviewedOrder.user_id,{title:b.action==="approve"?"ชำระเงินได้รับการอนุมัติแล้ว":"สลิปชำระเงินไม่ผ่านการตรวจสอบ",message:"คำสั่งซื้อ "+reviewedOrder.order_no+" · "+reviewedOrder.game_name_snapshot+(b.action==="approve"?" ได้รับการอนุมัติแล้ว":" กรุณาตรวจสอบรายการและส่งหลักฐานใหม่"),link_url:"/orders",category:"payment"},ctx,{push:true,email:true});
      return json({success:true});
    }
    const fulfil = path.match(/^\/api\/admin\/orders\/([^/]+)\/fulfillment$/);
    if (fulfil && method === "PATCH") {
      const oid = decodeURIComponent(fulfil[1]), b = await readJson(request);
      if (!["completed","failed","processing"].includes(b.status)) throw new HttpError("สถานะไม่ถูกต้อง");
      const result = await env.DB.prepare("UPDATE orders SET fulfillment_status=?,order_status=?,admin_note=?,completed_at=CASE WHEN ?='completed' THEN datetime('now') ELSE completed_at END,updated_at=datetime('now') WHERE id=? AND payment_status='approved' AND order_status NOT IN ('completed','cancelled')")
        .bind(b.status,b.status==="processing"?"processing":b.status,String(b.note||"").slice(0,500),b.status,oid).run();
      if (!result.meta.changes) throw new HttpError("ไม่สามารถเปลี่ยนสถานะออเดอร์นี้ได้",409);
      let refund=null;
      if(b.status==="failed") refund=await issueRefund(env,oid,ctx);
      await audit(env,admin.id,"fulfillment."+b.status,"order",oid,{refund:!!refund?.refunded});
      const updatedOrder=await env.DB.prepare("SELECT user_id,order_no,game_name_snapshot FROM orders WHERE id=?").bind(oid).first();
      if(updatedOrder&&b.status==="completed")await notifyOrderReviewReady(env,oid,ctx);else if(updatedOrder)await createUserNotification(env,updatedOrder.user_id,{title:b.status==="failed"?"การเติมเกมไม่สำเร็จ":"กำลังดำเนินการเติมเกม",message:"คำสั่งซื้อ "+updatedOrder.order_no+" · "+updatedOrder.game_name_snapshot+(b.status==="failed"?" ไม่สามารถดำเนินการได้"+(refund?.refunded?" และระบบคืนเครดิตแล้ว":""):" อยู่ระหว่างดำเนินการ"),link_url:"/orders",category:"fulfillment"},ctx,{push:true,email:true});
      return json({success:true,refund:refund?.refunded?{amount_satang:refund.amount_satang}:null});
    }
    const topup = path.match(/^\/api\/admin\/orders\/([^/]+)\/24term$/);
    if (topup && method === "POST") {
      if (!env["TERM24_API_KEY"]) throw new HttpError("ยังไม่ได้ตั้งค่า 24Term API Key",503);
      const oid = decodeURIComponent(topup[1]);
      const o = await env.DB.prepare("SELECT o.*,p.provider_product_code,p.provider_package_id FROM orders o JOIN packages p ON p.id=o.package_id WHERE o.id=?").bind(oid).first();
      if (!o || o.payment_status!=="approved") throw new HttpError("ต้องอนุมัติการชำระเงินก่อนส่งเติมเกม");
      if (o.fulfillment_status==="completed") throw new HttpError("ออเดอร์นี้เติมสำเร็จแล้ว");
      if (o.fulfillment_status==="failed" || await env.DB.prepare("SELECT id FROM wallet_transactions WHERE reference=?").bind("refund:"+oid).first()) throw new HttpError("ออเดอร์นี้ถูกปิดงานและคืนเครดิตแล้ว ไม่สามารถส่งเติมซ้ำได้",409);
      if (o.provider!=="24term" || !o.provider_product_code || !o.provider_package_id || !o.player_id) throw new HttpError("แพ็กเกจนี้ยังไม่ได้ตั้งค่าข้อมูล 24Term ครบถ้วน");
      if (String(o.player_id).length>50 || !/^[\x20-\x7E]+$/.test(String(o.player_id))) throw new HttpError("UID สำหรับ 24Term ต้องเป็นตัวอักษร ASCII ไม่เกิน 50 ตัว");
      if (!["not_started","manual","unknown","sending","processing"].includes(o.fulfillment_status)) throw new HttpError("ออเดอร์นี้อยู่ในสถานะที่ไม่สามารถส่งเติมได้");
      await env.DB.prepare("UPDATE orders SET fulfillment_status='sending',order_status='processing',provider_reference=?,updated_at=datetime('now') WHERE id=? AND payment_status='approved'").bind(o.order_no,oid).run();
      let response;
      try {
        response = await fetch("https://24term.in.th/api/v1/topup",{
          method:"POST",headers:{"X-API-Key":env["TERM24_API_KEY"],"Content-Type":"application/json"},
          body:JSON.stringify({product_code:o.provider_product_code,package_id:o.provider_package_id,uid:o.player_id,reference:o.order_no}),
          signal:AbortSignal.timeout(30000)
        });
      } catch(e) {
        await env.DB.prepare("UPDATE orders SET fulfillment_status='unknown',admin_note='ไม่สามารถยืนยันผลตอบกลับได้ กรุณาตรวจสอบโดยใช้เลขอ้างอิงเดิม',updated_at=datetime('now') WHERE id=?").bind(oid).run();
        console.error("24term_request_unknown",oid);
        throw new HttpError("ยังไม่สามารถยืนยันผลการเติมได้ ระบบเก็บเลขอ้างอิงเดิมไว้แล้ว กรุณาตรวจสอบก่อนส่งคำสั่งอีกครั้ง",502);
      }
      let result={}; try { result=await response.json(); } catch {}
      const info = result.data && result.data.order ? result.data.order : (result.order||{});
      const providerId = info.id || info.order_id || null;
      if (response.ok && (result.success===true || result.statusCode===200 || result.code==="OK")) {
        await env.DB.prepare("UPDATE orders SET provider_order_id=?,fulfillment_status='processing',order_status='processing',admin_note='ส่งคำสั่งไปยัง 24Term แล้ว',updated_at=datetime('now') WHERE id=?").bind(providerId?String(providerId):null,oid).run();
        await audit(env,admin.id,"fulfillment.24term_submit","order",oid,{providerOrderId:providerId});
        return json({success:true,provider_order_id:providerId,provider_status:info.status||"pending"});
      }
      if (response.status===409 || result.code==="DUPLICATE_REFERENCE" || result.code==="duplicate_reference") {
        const oldStatus=String(info.status||"").toLowerCase();
        const alreadyDone=oldStatus==="success" || oldStatus==="completed";
        const alreadyFailed=oldStatus==="canceled" || oldStatus==="cancelled" || oldStatus==="failed";
        await env.DB.prepare("UPDATE orders SET provider_order_id=?,fulfillment_status=?,order_status=?,completed_at=CASE WHEN ?='completed' THEN datetime('now') ELSE completed_at END,admin_note='พบเลขอ้างอิงเดิมจาก 24Term กำลังใช้สถานะเดิม',updated_at=datetime('now') WHERE id=?")
          .bind(providerId?String(providerId):null,alreadyDone?"completed":alreadyFailed?"failed":"processing",alreadyDone?"completed":alreadyFailed?"failed":"processing",alreadyDone?"completed":"",oid).run();
        if(alreadyDone)await notifyOrderReviewReady(env,oid,ctx);
        const refund=alreadyFailed?await issueRefund(env,oid,ctx):null;
        return json({success:true,provider_order_id:providerId,provider_status:alreadyDone?"success":alreadyFailed?"canceled":oldStatus||"processing",duplicate_reference:true,refund:refund?.refunded?{amount_satang:refund.amount_satang}:null});
      }
      const rejectionCodes=["TOPUP_REJECTED","PRODUCT_NOT_FOUND","PACKAGE_NOT_FOUND","VALIDATION_ERROR","PROVIDER_NOT_SUPPORTED"];
      if(rejectionCodes.includes(String(result.code||"")) || (response.status===409 && String(info.status||"").toLowerCase()==="canceled")){
        await env.DB.prepare("UPDATE orders SET provider_order_id=?,fulfillment_status='failed',order_status='failed',admin_note=?,updated_at=datetime('now') WHERE id=?")
          .bind(providerId?String(providerId):null,"24Term rejected: "+String(result.code||info.status||"canceled"),oid).run();
        const refund=await issueRefund(env,oid,ctx);
        await audit(env,admin.id,"fulfillment.24term_rejected","order",oid,{code:result.code||null,refund:!!refund.refunded});
        return json({success:true,provider_status:"failed",refund:refund.refunded?{amount_satang:refund.amount_satang}:null});
      }
      await env.DB.prepare("UPDATE orders SET fulfillment_status='unknown',admin_note='ผู้ให้บริการตอบกลับไม่ชัดเจน กรุณาตรวจสอบก่อนทำรายการซ้ำ',updated_at=datetime('now') WHERE id=?").bind(oid).run();
      console.error("24term_response",response.status,result.code||"unknown");
      throw new HttpError("ผู้ให้บริการยังไม่ยืนยันผลการเติม กรุณาตรวจสอบสถานะด้วยแอดมิน",502);
    }
    const topupStatus = path.match(/^\/api\/admin\/orders\/([^/]+)\/24term\/status$/);
    if (topupStatus && method === "POST") {
      if (!env["TERM24_API_KEY"]) throw new HttpError("ยังไม่ได้ตั้งค่า 24Term API Key",503);
      const oid = decodeURIComponent(topupStatus[1]);
      const o = await env.DB.prepare("SELECT provider_order_id FROM orders WHERE id=? AND provider='24term'").bind(oid).first();
      if (!o || !o.provider_order_id) throw new HttpError("ยังไม่มีเลขคำสั่งซื้อจาก 24Term ให้ตรวจสอบ");
      const res = await fetch("https://24term.in.th/api/v1/order/"+encodeURIComponent(o.provider_order_id),{headers:{"X-API-Key":env["TERM24_API_KEY"]},signal:AbortSignal.timeout(10000)});
      let data={}; try { data=await res.json(); } catch {}
      if (!res.ok || data.success===false) throw new HttpError("ไม่สามารถตรวจสอบสถานะจากผู้ให้บริการได้",502);
      const status = String((data.data&&data.data.order&&data.data.order.status)||data.status||"").toLowerCase();
      const done = status==="completed" || status==="success", failed = status==="failed" || status==="canceled" || status==="cancelled";
      await env.DB.prepare("UPDATE orders SET fulfillment_status=?,order_status=?,completed_at=CASE WHEN ?='completed' THEN datetime('now') ELSE completed_at END,admin_note=?,updated_at=datetime('now') WHERE id=?")
        .bind(done?"completed":failed?"failed":"processing",done?"completed":failed?"failed":"processing",done?"completed":"", "24Term status: "+(status||"unknown"),oid).run();
      if(done)await notifyOrderReviewReady(env,oid,ctx);
      const refund=failed?await issueRefund(env,oid,ctx):null;
      return json({success:true,provider_status:status||"unknown",refund:refund?.refunded?{amount_satang:refund.amount_satang}:null});
    }
    if (path === "/api/admin/games" && method === "GET") {
      const rows = await env.DB.prepare("SELECT * FROM games ORDER BY sort_order,id").all();
      return json({success:true,games:(rows.results||[]).map(g=>Object.assign({},g,{is_active:!!g.is_active,is_featured:!!g.is_featured}))});
    }
    if (path === "/api/admin/games" && method === "POST") {
      const b = await readJson(request), name=String(b.name||"").trim().slice(0,80), slug=String(b.slug||"").trim().toLowerCase();
      if (!name || !/^[a-z0-9-]{2,60}$/.test(slug)) throw new HttpError("กรุณากรอกชื่อเกมและรหัส URL ให้ถูกต้อง");
      const cardStyle=["standard","soft","contrast"].includes(b.card_style)?b.card_style:"standard";
      const imageFit=["cover","contain"].includes(b.card_image_fit)?b.card_image_fit:"cover";
      const imageRatio=["16/9","4/3","1/1","3/2"].includes(b.card_image_ratio)?b.card_image_ratio:"16/9";
      const imagePosition=["center","top","bottom","left","right"].includes(b.card_image_position)?b.card_image_position:"center";
      const cardRadius=[12,16,20,24,28].includes(Number(b.card_radius))?Number(b.card_radius):20;
      const imageRadius=[8,12,16,20].includes(Number(b.card_image_radius))?Number(b.card_image_radius):15;
      const gid=randomId();
      await env.DB.prepare("INSERT INTO games(id,slug,name,description,package_description,image_url,is_featured,is_active,card_style,card_image_fit,card_image_ratio,card_image_position,card_radius,card_image_radius) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(gid,slug,name,String(b.description||"").slice(0,300),String(b.package_description||"เลือกประเทศ / เซิร์ฟเวอร์ แล้วเลือกแพ็กเกจที่ต้องการเติม").trim().slice(0,300)||"เลือกประเทศ / เซิร์ฟเวอร์ แล้วเลือกแพ็กเกจที่ต้องการเติม",String(b.image_url||"").slice(0,500),b.is_featured?1:0,b.is_active===false?0:1,cardStyle,imageFit,imageRatio,imagePosition,cardRadius,imageRadius).run();
      await env.DB.prepare("INSERT INTO game_countries(id,game_id,country_code,name,sort_order,active) VALUES(?,?,'TH','ประเทศไทย',0,1)").bind(randomId(),gid).run();
      await audit(env,admin.id,"game.create","game",gid,{card_style:cardStyle,image_fit:imageFit,image_ratio:imageRatio});
      return json({success:true,id:gid},201);
    }
    const gameAdmin = path.match(/^\/api\/admin\/games\/([^/]+)$/);
    if (gameAdmin && method==="PUT") {
      const b=await readJson(request), gid=decodeURIComponent(gameAdmin[1]), name=String(b.name||"").trim().slice(0,80), slug=String(b.slug||"").trim().toLowerCase();
      if (!name || !/^[a-z0-9-]{2,60}$/.test(slug)) throw new HttpError("กรุณากรอกชื่อเกมและรหัส URL ให้ถูกต้อง");
      const current=await env.DB.prepare("SELECT card_style,card_image_fit,card_image_ratio,card_image_position,card_radius,card_image_radius FROM games WHERE id=?").bind(gid).first();
      if(!current)throw new HttpError("ไม่พบเกมที่ต้องการแก้ไข",404);
      const styleValue=b.card_style===undefined?current.card_style:b.card_style;
      const fitValue=b.card_image_fit===undefined?current.card_image_fit:b.card_image_fit;
      const ratioValue=b.card_image_ratio===undefined?current.card_image_ratio:b.card_image_ratio;
      const positionValue=b.card_image_position===undefined?current.card_image_position:b.card_image_position;
      const radiusValue=b.card_radius===undefined?current.card_radius:b.card_radius;
      const imageRadiusValue=b.card_image_radius===undefined?current.card_image_radius:b.card_image_radius;
      const cardStyle=["standard","soft","contrast"].includes(styleValue)?styleValue:"standard";
      const imageFit=["cover","contain"].includes(fitValue)?fitValue:"cover";
      const imageRatio=["16/9","4/3","1/1","3/2"].includes(ratioValue)?ratioValue:"16/9";
      const imagePosition=["center","top","bottom","left","right"].includes(positionValue)?positionValue:"center";
      const cardRadius=[12,16,20,24,28].includes(Number(radiusValue))?Number(radiusValue):20;
      const imageRadius=[8,12,16,20].includes(Number(imageRadiusValue))?Number(imageRadiusValue):15;
      await env.DB.prepare("UPDATE games SET slug=?,name=?,description=?,package_description=?,image_url=?,is_featured=?,is_active=?,card_style=?,card_image_fit=?,card_image_ratio=?,card_image_position=?,card_radius=?,card_image_radius=?,updated_at=datetime('now') WHERE id=?")
        .bind(slug,name,String(b.description||"").slice(0,300),String(b.package_description||"เลือกประเทศ / เซิร์ฟเวอร์ แล้วเลือกแพ็กเกจที่ต้องการเติม").trim().slice(0,300)||"เลือกประเทศ / เซิร์ฟเวอร์ แล้วเลือกแพ็กเกจที่ต้องการเติม",String(b.image_url||"").slice(0,500),b.is_featured?1:0,b.is_active===false?0:1,cardStyle,imageFit,imageRatio,imagePosition,cardRadius,imageRadius,gid).run();
      await audit(env,admin.id,"game.update","game",gid,{card_style:cardStyle,image_fit:imageFit,image_ratio:imageRatio});
      return json({success:true});
    }
    if (gameAdmin && method==="DELETE") {
      const gid=decodeURIComponent(gameAdmin[1]);
      const game=await env.DB.prepare("SELECT id,name FROM games WHERE id=?").bind(gid).first();
      if(!game) throw new HttpError("ไม่พบเกมที่ต้องการลบ",404);
      const refs=await env.DB.prepare("SELECT (SELECT COUNT(*) FROM orders WHERE game_id=?) AS game_orders,(SELECT COUNT(*) FROM orders o JOIN packages p ON p.id=o.package_id WHERE p.game_id=?) AS package_orders").bind(gid,gid).first();
      const orderCount=Number(refs?.game_orders||0)+Number(refs?.package_orders||0);
      if(orderCount>0) throw new HttpError("ไม่สามารถลบเกมนี้ได้ เนื่องจากมีประวัติคำสั่งซื้อ "+orderCount+" รายการ เพื่อรักษาประวัติการซื้อ กรุณาปิดขายเกมแทน",409);
      const packageCount=await env.DB.prepare("SELECT COUNT(*) AS total FROM packages WHERE game_id=?").bind(gid).first();
      const fieldCount=await env.DB.prepare("SELECT COUNT(*) AS total FROM game_input_fields WHERE game_id=?").bind(gid).first();
      await env.DB.batch([
        env.DB.prepare("DELETE FROM packages WHERE game_id=?").bind(gid),
        env.DB.prepare("DELETE FROM game_input_fields WHERE game_id=?").bind(gid),
        env.DB.prepare("DELETE FROM games WHERE id=?").bind(gid)
      ]);
      await audit(env,admin.id,"game.delete","game",gid,{name:game.name,packages_deleted:Number(packageCount?.total||0),fields_deleted:Number(fieldCount?.total||0)});
      return json({success:true,deleted_packages:Number(packageCount?.total||0),deleted_fields:Number(fieldCount?.total||0)});
    }
    const packageReorder=path.match(/^\/api\/admin\/games\/([^/]+)\/packages\/reorder$/);
    if(packageReorder && method==="PATCH"){
      const gid=decodeURIComponent(packageReorder[1]),b=await readJson(request),ids=Array.isArray(b.package_ids)?b.package_ids:[];
      if(ids.length>500 || ids.some(id=>typeof id!=="string" || !id || id.length>80) || new Set(ids).size!==ids.length)
        throw new HttpError("ข้อมูลลำดับแพ็กเกจไม่ถูกต้อง");
      const current=await env.DB.prepare("SELECT id FROM packages WHERE game_id=? ORDER BY sort_order,id").bind(gid).all();
      const currentIds=(current.results||[]).map(x=>x.id);
      if(ids.length!==currentIds.length || ids.some(id=>!currentIds.includes(id)))
        throw new HttpError("รายการแพ็กเกจมีการเปลี่ยนแปลง กรุณารีเฟรชแล้วลองใหม่",409);
      if(ids.length){
        await env.DB.batch(ids.map((id,index)=>
          env.DB.prepare("UPDATE packages SET sort_order=?,updated_at=datetime('now') WHERE id=? AND game_id=?")
            .bind((index+1)*10,id,gid)
        ));
      }
      await audit(env,admin.id,"package.reorder","game",gid,{package_ids:ids});
      return json({success:true,package_ids:ids});
    }
    const countryList=path.match(/^\/api\/admin\/games\/([^/]+)\/countries$/);
    if(countryList && method==="GET"){
      const gid=decodeURIComponent(countryList[1]);
      const rows=await env.DB.prepare("SELECT id,country_code,name,sort_order,active FROM game_countries WHERE game_id=? AND active=1 ORDER BY sort_order,id").bind(gid).all();
      return json({success:true,countries:rows.results||[]});
    }
    if(countryList && method==="DELETE"){
      const gid=decodeURIComponent(countryList[1]),b=await readJson(request),countryId=String(b.country_id||"").trim();
      if(!countryId)throw new HttpError("กรุณาเลือกประเทศ/เซิร์ฟเวอร์ที่ต้องการลบ");
      const country=await env.DB.prepare("SELECT id,name,active FROM game_countries WHERE id=? AND game_id=?").bind(countryId,gid).first();
      if(!country)throw new HttpError("ไม่พบประเทศ/เซิร์ฟเวอร์ที่ต้องการลบ",404);
      if(!country.active)throw new HttpError("ประเทศ/เซิร์ฟเวอร์นี้ถูกลบไปแล้ว",409);
      const remaining=await env.DB.prepare("SELECT COUNT(*) AS total FROM game_countries WHERE game_id=? AND active=1 AND id<>?").bind(gid,countryId).first();
      if(Number(remaining?.total||0)<1)throw new HttpError("ต้องมีประเทศ/เซิร์ฟเวอร์อย่างน้อย 1 รายการ กรุณาเพิ่มประเทศใหม่ก่อนลบรายการนี้",409);
      const packageCount=await env.DB.prepare("SELECT COUNT(*) AS total FROM packages WHERE country_id=?").bind(countryId).first();
      const unassignedPackages=Number(packageCount?.total||0);
      await env.DB.batch([
        env.DB.prepare("UPDATE packages SET country_id=NULL,updated_at=datetime('now') WHERE country_id=?").bind(countryId),
        env.DB.prepare("DELETE FROM game_countries WHERE id=? AND game_id=?").bind(countryId,gid)
      ]);
      await audit(env,admin.id,"game.country.delete","game_country",countryId,{game_id:gid,name:country.name,packages_unassigned:unassignedPackages});
      return json({success:true,deleted_country:country.name,unassigned_packages:unassignedPackages});
    }
    if(countryList && method==="POST"){
      const gid=decodeURIComponent(countryList[1]),b=await readJson(request),name=String(b.name||"").trim().replace(/\s+/g," ").slice(0,80);
      if(name.length<2)throw new HttpError("กรุณากรอกชื่อประเทศอย่างน้อย 2 ตัวอักษร");
      const game=await env.DB.prepare("SELECT id FROM games WHERE id=?").bind(gid).first();
      if(!game)throw new HttpError("ไม่พบเกมที่ต้องการเพิ่มประเทศ",404);
      const exists=await env.DB.prepare("SELECT id FROM game_countries WHERE game_id=? AND name=? COLLATE NOCASE").bind(gid,name).first();
      if(exists)throw new HttpError("มีประเทศนี้ในเกมแล้ว",409);
      const id=randomId(),code="C"+randomToken().slice(0,12).toUpperCase();
      await env.DB.prepare("INSERT INTO game_countries(id,game_id,country_code,name,sort_order,active) VALUES(?,?,?,?,(SELECT COALESCE(MAX(sort_order),0)+10 FROM game_countries WHERE game_id=?),1)")
        .bind(id,gid,code,name,gid).run();
      await audit(env,admin.id,"game.country.create","game_country",id,{game_id:gid,name});
      return json({success:true,country:{id,country_code:code,name,active:true}},201);
    }
    const packageList=path.match(/^\/api\/admin\/games\/([^/]+)\/packages$/);
    if (packageList && method==="GET") {
      const rows=await env.DB.prepare("SELECT p.*,c.name AS country_name,c.country_code FROM packages p LEFT JOIN game_countries c ON c.id=p.country_id WHERE p.game_id=? ORDER BY c.sort_order,c.name,p.sort_order,p.id").bind(decodeURIComponent(packageList[1])).all();
      return json({success:true,packages:(rows.results||[]).map(p=>Object.assign({},p,{active:!!p.active}))});
    }
    const packageRoute=path.match(/^\/api\/admin\/games\/([^/]+)\/packages(?:\/([^/]+))?$/);
    if (packageRoute && packageRoute[2] && method==="DELETE") {
      const gid=decodeURIComponent(packageRoute[1]),pid=decodeURIComponent(packageRoute[2]);
      const pkg=await env.DB.prepare("SELECT id,name FROM packages WHERE id=? AND game_id=?").bind(pid,gid).first();
      if(!pkg) throw new HttpError("ไม่พบแพ็กเกจที่ต้องการลบ",404);
      const refs=await env.DB.prepare("SELECT COUNT(*) AS total FROM orders WHERE package_id=?").bind(pid).first();
      const orderCount=Number(refs?.total||0);
      if(orderCount>0) throw new HttpError("ไม่สามารถลบแพ็กเกจนี้ได้ เนื่องจากมีประวัติคำสั่งซื้อ "+orderCount+" รายการ เพื่อรักษาประวัติการซื้อ กรุณาปิดใช้งานแพ็กเกจแทน",409);
      await env.DB.prepare("DELETE FROM packages WHERE id=? AND game_id=?").bind(pid,gid).run();
      await audit(env,admin.id,"package.delete","package",pid,{game_id:gid,name:pkg.name});
      return json({success:true});
    }
    if (packageRoute && ["POST","PUT"].includes(method)) {
      const gid=decodeURIComponent(packageRoute[1]), pid=packageRoute[2]?decodeURIComponent(packageRoute[2]):randomId(), b=await readJson(request), name=String(b.name||"").trim().slice(0,100);
      if (!name) throw new HttpError("กรุณากรอกชื่อแพ็กเกจ");
      let countryId=String(b.country_id||"").trim();
      if(!countryId){
        const thailand=await env.DB.prepare("SELECT id FROM game_countries WHERE game_id=? AND country_code='TH' AND active=1").bind(gid).first();
        countryId=thailand?.id||"";
      }
      const country=countryId?await env.DB.prepare("SELECT id FROM game_countries WHERE id=? AND game_id=? AND active=1").bind(countryId,gid).first():null;
      if(!country)throw new HttpError("กรุณาเลือกประเทศ/เซิร์ฟเวอร์ของแพ็กเกจ");
      const existingPackage=method==="PUT"?await env.DB.prepare("SELECT image_url FROM packages WHERE id=? AND game_id=?").bind(pid,gid).first():null;
      const imageUrl=String(b.image_url===undefined?(existingPackage?.image_url||""):(b.image_url||"")).trim();
      if(imageUrl){
        if(imageUrl.startsWith("icon:")){if(!/^icon:fa-(?:solid|regular|brands) fa-[a-z0-9-]{2,60}$/.test(imageUrl))throw new HttpError("ไอคอนแพ็กเกจไม่ถูกต้อง");}
        else{const imageId=imageUrl.startsWith("/media/")?imageUrl.slice(7):"";if(!/^[0-9a-f-]{36}$/i.test(imageId))throw new HttpError("รูปภาพแพ็กเกจไม่ถูกต้อง");const stored=await env.ASSETS.list({prefix:"images/"+imageId+".",limit:1});if(!stored.objects?.length)throw new HttpError("ไม่พบรูปภาพแพ็กเกจ กรุณาอัปโหลดใหม่");}
      }
      const retail=satang(b.retail_price_satang), agentPrice=satang(Number(b.agent_price_satang||0)), cost=satang(Number(b.cost_satang||0)), provider=b.provider==="24term"?"24term":"manual";
      const promoPrice=b.promo_price_satang===null || b.promo_price_satang==="" || b.promo_price_satang===undefined ? null : satang(b.promo_price_satang);
      const promoActive=b.promo_active===true && promoPrice!==null && promoPrice>0;
      if(promoActive && promoPrice>=retail) throw new HttpError("ราคาโปรโมชั่นต้องต่ำกว่าราคาปกติ");
      const normalizePromoDate=(value)=>{
        if(!value) return null;
        const date=new Date(String(value));
        if(!Number.isFinite(date.getTime())) throw new HttpError("รูปแบบวันเวลาโปรโมชั่นไม่ถูกต้อง");
        return date.toISOString().slice(0,19).replace("T"," ");
      };
      const promoStarts=normalizePromoDate(b.promo_starts_at),promoEnds=normalizePromoDate(b.promo_ends_at);
      if(promoStarts && promoEnds && promoStarts>=promoEnds) throw new HttpError("วันสิ้นสุดโปรโมชั่นต้องอยู่หลังวันเริ่มต้น");
      if (method==="POST") {
        await env.DB.prepare("INSERT INTO packages(id,game_id,name,detail,retail_price_satang,agent_price_satang,cost_satang,provider,provider_product_code,provider_package_id,active,promo_price_satang,promo_active,promo_starts_at,promo_ends_at,country_id,image_url,icon_size_px,sort_order) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,(SELECT COALESCE(MAX(sort_order),0)+10 FROM packages WHERE game_id=? AND country_id=?))")
          .bind(pid,gid,name,String(b.detail||"").slice(0,300),retail,agentPrice,cost,provider,String(b.provider_product_code||"").slice(0,80),String(b.provider_package_id||"").slice(0,80),b.active===false?0:1,promoPrice,promoActive?1:0,promoStarts,promoEnds,countryId,imageUrl||null,Math.max(28,Math.min(100,Number.parseInt(b.icon_size_px,10)||46)),gid,countryId).run();
      } else {
        await env.DB.prepare("UPDATE packages SET country_id=?,name=?,detail=?,retail_price_satang=?,agent_price_satang=?,cost_satang=?,provider=?,provider_product_code=?,provider_package_id=?,active=?,promo_price_satang=?,promo_active=?,promo_starts_at=?,promo_ends_at=?,image_url=?,icon_size_px=?,updated_at=datetime('now') WHERE id=? AND game_id=?")
          .bind(countryId,name,String(b.detail||"").slice(0,300),retail,agentPrice,cost,provider,String(b.provider_product_code||"").slice(0,80),String(b.provider_package_id||"").slice(0,80),b.active===false?0:1,promoPrice,promoActive?1:0,promoStarts,promoEnds,imageUrl||null,Math.max(28,Math.min(100,Number.parseInt(b.icon_size_px,10)||46)),pid,gid).run();
      }
      await audit(env,admin.id,"package."+method.toLowerCase(),"package",pid); return json({success:true,id:pid},method==="POST"?201:200);
    }
    if (path==="/api/admin/pages" && method==="GET") {
      const rows=await env.DB.prepare("SELECT slug,title,html_content,version,updated_at FROM site_pages").all();
      return json({success:true,pages:Object.fromEntries((rows.results||[]).map(p=>[p.slug,p]))});
    }
    const pageAdmin=path.match(/^\/api\/admin\/pages\/(terms|privacy)$/);
    if (pageAdmin && method==="PUT") {
      const b=await readJson(request), slug=pageAdmin[1], html=sanitizeHtml(b.html_content), old=await pageData(env,slug);
      const ver=String(Number(String(old&&old.version||"1.0").split(".")[0])+1)+".0";
      await env.DB.prepare("UPDATE site_pages SET html_content=?,version=?,updated_by=?,updated_at=datetime('now') WHERE slug=?").bind(html,ver,admin.id,slug).run();
      await audit(env,admin.id,"page.update","page",slug,{version:ver}); return json({success:true,version:ver});
    }
    if (path==="/api/admin/settings" && method==="GET") {
      const rows=await env.DB.prepare("SELECT key,value FROM site_settings").all(), s=Object.fromEntries((rows.results||[]).map(r=>[r.key,r.value]));
      return json({success:true,settings:{
        promptpay_id:s.promptpay_id||"",
        promptpay_qr_url:s.promptpay_qr_url||"",
        bank_code:s.bank_code||"",
        bank_name:s.bank_name||"",
        bank_account_number:s.bank_account_number||"",
        bank_account_name:s.bank_account_name||"",
        truemoney_phone:s.truemoney_phone||"",
        truemoney_account_name:s.truemoney_account_name||"",
        truemoney_qr_url:s.truemoney_qr_url||"",
        contact_url:s.store_contact_url||""
      }});
    }
    if (path==="/api/admin/settings" && method==="PUT") {
      const b=await readJson(request);
      const existingRows=await env.DB.prepare("SELECT key,value FROM site_settings").all();
      const current=Object.fromEntries((existingRows.results||[]).map(r=>[r.key,r.value]));
      const value=(key,max)=>String(b[key]===undefined?(current[key]||""):(b[key]||"")).trim().slice(0,max);
      const pp=value("promptpay_id",32).replace(/\D/g,"");
      const contact=value("contact_url",500);
      const bankCode=value("bank_code",20).toUpperCase();
      const bankName=value("bank_name",100);
      const bankAccountNumber=value("bank_account_number",30);
      const bankAccountName=value("bank_account_name",120);
      const truemoneyPhone=value("truemoney_phone",20).replace(/\D/g,"");
      const truemoneyAccountName=value("truemoney_account_name",120);
      const promptpayQr=value("promptpay_qr_url",100);
      const truemoneyQr=value("truemoney_qr_url",100);
      if (pp && !/^0\d{9}$/.test(pp)) throw new HttpError("PromptPay ID ต้องเป็นเบอร์โทรศัพท์ 10 หลัก");
      if (contact && !/^https:\/\/[^\s]+$/i.test(contact)) throw new HttpError("ลิงก์ติดต่อควรเริ่มต้นด้วย https://");
      if (bankCode && !PAYMENT_BANK_CODES.has(bankCode)) throw new HttpError("กรุณาเลือกธนาคารจากรายการที่กำหนด");
      if (bankAccountNumber && (!/^[0-9-]{6,30}$/.test(bankAccountNumber)||bankAccountNumber.replace(/\D/g,"").length<6)) throw new HttpError("กรุณาตรวจสอบเลขบัญชีธนาคาร");
      if (truemoneyPhone && !/^0\d{9}$/.test(truemoneyPhone)) throw new HttpError("เบอร์ TrueMoney Wallet ต้องเป็นเบอร์โทรศัพท์ 10 หลัก");
      const validQr=value=>!value||/^\/media\/[0-9a-f-]{36}$/i.test(value);
      if(!validQr(promptpayQr)||!validQr(truemoneyQr)) throw new HttpError("ไฟล์ QR ต้องอัปโหลดผ่านระบบของ CREAMYU");
      const entries=[
        ["promptpay_id",pp],["store_contact_url",contact],
        ["promptpay_qr_url",promptpayQr],
        ["bank_code",bankCode],["bank_name",bankName],["bank_account_number",bankAccountNumber],["bank_account_name",bankAccountName],
        ["truemoney_phone",truemoneyPhone],["truemoney_account_name",truemoneyAccountName],["truemoney_qr_url",truemoneyQr]
      ];
      await env.DB.batch(entries.map(([key,val])=>
        env.DB.prepare("INSERT INTO site_settings(key,value,updated_by,updated_at) VALUES(?,?,?,datetime('now')) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_by=excluded.updated_by,updated_at=excluded.updated_at").bind(key,val,admin.id)
      ));
      await audit(env,admin.id,"store.settings.update","settings","public",{payment_methods:["promptpay","bank","truemoney"]});
      return json({success:true});
    }


    if(path==="/api/admin/cookie-settings"&&method==="GET"){
      return json({success:true,settings:await getCookieConsentSettings(env)});
    }
    if(path==="/api/admin/cookie-settings"&&method==="PUT"){
      const body=await readJson(request),current=await getCookieConsentSettings(env);
      const textFields={
        title:120,description:700,info_text:220,settings_title:100,settings_description:500,
        necessary_title:100,necessary_description:320,preferences_title:100,preferences_description:320,
        analytics_title:100,analytics_description:320,marketing_title:100,marketing_description:320,
        accept_label:48,settings_label:48,save_label:48,reject_label:48
      };
      const booleanFields=["enabled","preferences_enabled","analytics_enabled","marketing_enabled","show_close","show_reject","illustration_enabled"];
      const colorFields=["panel_color","accent_color","title_color","text_color","primary_color","overlay_color"];
      const output={};
      for(const [key,max] of Object.entries(textFields)){
        output[key]=String(body[key]===undefined?(current[key]??COOKIE_CONSENT_DEFAULTS[key]):body[key]).trim().slice(0,max);
        if(!output[key])throw new HttpError("กรุณากรอก"+key+"ให้ครบ");
      }
      for(const key of booleanFields)output[key]=body[key]===undefined?!!current[key]:body[key]===true||body[key]==="true"||body[key]===1||body[key]==="1";
      for(const key of colorFields){
        const value=String(body[key]===undefined?(current[key]??COOKIE_CONSENT_DEFAULTS[key]):body[key]).trim();
        if(!/^#[0-9a-f]{6}$/i.test(value))throw new HttpError("รหัสสี Cookies ไม่ถูกต้อง");
        output[key]=value.toLowerCase();
      }
      const bounded=(key,fallback,min,max)=>{
        const raw=body[key]===undefined?(current[key]??fallback):body[key],value=Number(raw);
        if(!Number.isFinite(value))throw new HttpError("ค่าการแสดงผล Cookies ไม่ถูกต้อง");
        return Math.round(Math.max(min,Math.min(max,value)));
      };
      output.overlay_opacity=bounded("overlay_opacity",62,25,90);
      output.panel_radius=bounded("panel_radius",32,16,48);
      output.dialog_width=bounded("dialog_width",1260,760,1440);
      const illustrationUrl=String(body.illustration_url===undefined?(current.illustration_url||""):body.illustration_url).trim().slice(0,120);
      if(illustrationUrl&&!/^\/media\/[0-9a-f-]{36}$/i.test(illustrationUrl))throw new HttpError("กรุณาใช้ภาพที่อัปโหลดผ่านระบบ CREAMYU");
      output.illustration_url=illustrationUrl;
      const policyUrl=String(body.policy_url===undefined?(current.policy_url||"/privacy"):body.policy_url).trim().slice(0,400);
      if(policyUrl&&!(/^https:\/\//i.test(policyUrl)||(/^\/(?!\/)/.test(policyUrl))))throw new HttpError("ลิงก์นโยบายต้องเป็น HTTPS หรือเส้นทางภายในเว็บไซต์");
      output.policy_url=policyUrl;
      const nextVersion=Math.max(1,Number(current.version)||1)+1;
      const entries=Object.entries(output).map(([key,value])=>["cookie_"+key,String(value)]);
      entries.push(["cookie_version",String(nextVersion)]);
      await env.DB.batch(entries.map(([key,value])=>env.DB.prepare("INSERT INTO site_settings(key,value,updated_by,updated_at) VALUES(?,?,?,datetime('now')) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_by=excluded.updated_by,updated_at=excluded.updated_at").bind(key,value,admin.id)));
      await audit(env,admin.id,"cookie.settings.update","settings","cookie_consent",{version:nextVersion,enabled:output.enabled});
      return json({success:true,version:nextVersion,settings:Object.assign(output,{version:nextVersion})});
    }
    if(path==="/api/admin/website-settings"&&method==="GET"){
      const rows=await env.DB.prepare("SELECT key,value FROM site_settings WHERE key IN ('brand_icon_url','hero_image_url','hero_primary_button_bg','hero_primary_button_text','hero_secondary_button_bg','hero_secondary_button_text','hero_bg_overlay_color','hero_bg_overlay_opacity','hero_bg_zoom','hero_bg_position','hero_title_color','hero_copy_color','hero_title_size','hero_copy_size','hero_button_scale','hero_title_weight','hero_copy_weight','hero_button_weight','hero_primary_button_opacity','hero_secondary_button_opacity','theme_bg_color','theme_bg_image_url','site_theme')").all();
      const values=Object.fromEntries((rows.results||[]).map(x=>[x.key,x.value]));
      return json({success:true,settings:{
        brand_icon_url:values.brand_icon_url||"",hero_image_url:values.hero_image_url||"",
        primary_button_bg:values.hero_primary_button_bg||"#b97794",primary_button_text:values.hero_primary_button_text||"#ffffff",
        secondary_button_bg:values.hero_secondary_button_bg||"#ffffff",secondary_button_text:values.hero_secondary_button_text||"#675b69",
        hero_bg_overlay_color:values.hero_bg_overlay_color||"#ffffff",hero_bg_overlay_opacity:values.hero_bg_overlay_opacity??"20",
        hero_bg_zoom:values.hero_bg_zoom??"100",hero_bg_position:values.hero_bg_position||"center",
        hero_title_color:values.hero_title_color||"#2d2334",hero_copy_color:values.hero_copy_color||"#65596d",
        hero_title_size:values.hero_title_size??"50",hero_copy_size:values.hero_copy_size??"15",
        hero_button_scale:values.hero_button_scale??"100",
        hero_title_weight:values.hero_title_weight??"700",hero_copy_weight:values.hero_copy_weight??"500",hero_button_weight:values.hero_button_weight??"600",
        primary_button_opacity:values.hero_primary_button_opacity??"100",
        secondary_button_opacity:values.hero_secondary_button_opacity??"100",
        theme_bg_color:values.theme_bg_color||"#ffffff",theme_bg_image_url:values.theme_bg_image_url||"",site_theme:values.site_theme||"default"
      }});
    }
    if(path==="/api/admin/website-settings"&&method==="PUT"){
      const body=await readJson(request),rows=await env.DB.prepare("SELECT key,value FROM site_settings").all(),current=Object.fromEntries((rows.results||[]).map(x=>[x.key,x.value]));
      const value=(key,max)=>String(body[key]===undefined?(current[key]||""):(body[key]||"")).trim().slice(0,max);
      const brand=value("brand_icon_url",100),hero=value("hero_image_url",100),themeImage=value("theme_bg_image_url",100);
      const isImageUrl=v=>!v||(/^\/media\/[0-9a-f-]{36}$/i.test(v));
      if(!isImageUrl(brand)||!isImageUrl(hero)||!isImageUrl(themeImage))throw new HttpError("กรุณาใช้รูปภาพที่อัปโหลดผ่านระบบ CREAMYU");
      const color=(key,fallback)=>{const result=value(key,7)||fallback;if(!/^#[0-9a-f]{6}$/i.test(result))throw new HttpError("รหัสสีไม่ถูกต้อง");return result.toLowerCase();};
      const number=(key,fallback,min,max)=>{
        const raw=body[key]===undefined?(current[key]??fallback):body[key],n=Number(raw);
        if(!Number.isFinite(n))throw new HttpError("ค่าการปรับแต่งไม่ถูกต้อง");
        return String(Math.max(min,Math.min(max,Math.round(n))));
      };
      const weight=(key,fallback)=>{const raw=body[key]===undefined?(current[key]??fallback):body[key],n=Number(raw);if(![300,400,500,600,700,800,900].includes(n))throw new HttpError("ความหนาตัวอักษรไม่ถูกต้อง");return String(n);};
      const positionRaw=value("hero_bg_position",12)||"center",position=["center","top","bottom","left","right"].includes(positionRaw)?positionRaw:"center";
      const entries=[
        ["brand_icon_url",brand],["hero_image_url",hero],
        ["hero_primary_button_bg",color("primary_button_bg","#b97794")],
        ["hero_primary_button_text",color("primary_button_text","#ffffff")],
        ["hero_secondary_button_bg",color("secondary_button_bg","#ffffff")],
        ["hero_secondary_button_text",color("secondary_button_text","#675b69")],
        ["hero_bg_overlay_color",color("hero_bg_overlay_color","#ffffff")],
        ["hero_bg_overlay_opacity",number("hero_bg_overlay_opacity",20,0,95)],
        ["hero_bg_zoom",number("hero_bg_zoom",100,80,180)],
        ["hero_bg_position",position],
        ["hero_title_color",color("hero_title_color","#2d2334")],
        ["hero_copy_color",color("hero_copy_color","#65596d")],
        ["hero_title_size",number("hero_title_size",50,28,56)],
        ["hero_copy_size",number("hero_copy_size",15,13,22)],
        ["hero_button_scale",number("hero_button_scale",100,80,130)],
        ["hero_title_weight",weight("hero_title_weight",700)],
        ["hero_copy_weight",weight("hero_copy_weight",500)],
        ["hero_button_weight",weight("hero_button_weight",600)],
        ["hero_primary_button_opacity",number("primary_button_opacity",100,20,100)],
        ["hero_secondary_button_opacity",number("secondary_button_opacity",100,20,100)],
        ["theme_bg_color",color("theme_bg_color","#ffffff")],["theme_bg_image_url",themeImage],
        ["site_theme",["default","cream","sakura","lavender","ocean","mint","peach","sunset","midnight","christmas","halloween","newyear","valentine","summer","autumn","galaxy"].includes(value("site_theme",30))?value("site_theme",30):"default"]
      ];
      await env.DB.batch(entries.map(([key,value])=>env.DB.prepare("INSERT INTO site_settings(key,value,updated_by,updated_at) VALUES(?,?,?,datetime('now')) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_by=excluded.updated_by,updated_at=excluded.updated_at").bind(key,value,admin.id)));
      await audit(env,admin.id,"website.settings.update","settings","website",{brand_icon:!!brand,hero_image:!!hero});
      return json({success:true});
    }
    if(path==="/api/admin/posts"&&method==="GET"){
      const rows=await env.DB.prepare("SELECT p.id,p.content,p.author_name_snapshot,p.is_pinned,p.is_archived,p.created_at,p.updated_at,(SELECT COUNT(*) FROM post_comments c WHERE c.post_id=p.id AND (c.content<>'' OR c.image_url IS NOT NULL)) AS comments_count FROM posts p ORDER BY p.is_archived,p.is_pinned DESC,p.updated_at DESC LIMIT 150").all();
      const posts=rows.results||[];if(!posts.length)return json({success:true,posts:[]});
      const ids=posts.map(x=>x.id),marks=ids.map(()=>"?").join(",");
      const media=await env.DB.prepare("SELECT id,post_id,image_url,object_key,sort_order FROM post_media WHERE post_id IN ("+marks+") ORDER BY sort_order,id").bind(...ids).all();
      const map={};for(const m of media.results||[])(map[m.post_id]||(map[m.post_id]=[])).push({id:m.id,url:m.image_url});
      return json({success:true,posts:posts.map(p=>({...p,is_pinned:!!p.is_pinned,is_archived:!!p.is_archived,images:map[p.id]||[]}))});
    }
    if(path==="/api/admin/posts"&&method==="POST"){
      const body=await readJson(request),content=String(body.content||"").slice(0,10000).trim(),images=Array.isArray(body.images)?body.images.slice(0,10):[];
      if(!content&&!images.length)throw new HttpError("กรุณาเขียนข้อความหรือเพิ่มรูปภาพก่อนโพสต์");
      const media=[];
      for(const raw of images){
        const imageUrl=String(raw||"").trim(),match=imageUrl.match(/^\/media\/([0-9a-f-]{36})$/i);
        if(!match)throw new HttpError("รูปภาพโพสต์ไม่ถูกต้อง");
        const found=await env.ASSETS.list({prefix:"images/"+match[1]+".",limit:1});
        if(!found.objects?.length)throw new HttpError("ไม่พบไฟล์รูปภาพที่แนบ");
        media.push({url:imageUrl,key:found.objects[0].key});
      }
      const id=randomId();
      await env.DB.prepare("INSERT INTO posts(id,content,author_id,author_name_snapshot) VALUES(?,?,?,?)").bind(id,content,admin.id,admin.username||"CREAMYU").run();
      if(media.length)await env.DB.batch(media.map((m,index)=>env.DB.prepare("INSERT INTO post_media(id,post_id,object_key,image_url,sort_order) VALUES(?,?,?,?,?)").bind(randomId(),id,m.key,m.url,index*10)));
      await audit(env,admin.id,"post.create","post",id,{image_count:media.length});
      try{
        const notificationId=randomId(),notificationMessage=content||"ร้านค้าเผยแพร่โพสต์พร้อมรูปภาพใหม่";
        await env.DB.prepare("INSERT INTO notifications(id,user_id,title,message,image_url,link_url,category,created_by,send_push,send_email) VALUES(?,NULL,?,?,?,?,?,?,1,1)").bind(notificationId,"มีโพสต์ใหม่จาก CREAMYU",notificationMessage,media[0]?.url||null,"/post/"+encodeURIComponent(id),"post",admin.id).run();
        const notificationTask=dispatchNotification(env,notificationId).catch(error=>console.error("creamyu_post_notification_dispatch_failed",error&&error.message?error.message:"unknown"));
        if(ctx&&typeof ctx.waitUntil==="function")ctx.waitUntil(notificationTask);else await notificationTask;
      }catch(error){
        console.error("creamyu_post_notification_create_failed",error&&error.message?error.message:"unknown");
      }
      return json({success:true,id},201);
    }
    const adminPostParts=path.split("/");
    const adminPostId=adminPostParts[0]===""&&adminPostParts[1]==="api"&&adminPostParts[2]==="admin"&&adminPostParts[3]==="posts"?decodeURIComponent(adminPostParts[4]||""):"";
    if(adminPostId&&adminPostParts.length===5&&method==="GET"){
      const post=await env.DB.prepare("SELECT id,content,author_name_snapshot,is_pinned,is_archived,created_at,updated_at FROM posts WHERE id=?").bind(adminPostId).first();
      if(!post)throw new HttpError("ไม่พบโพสต์",404);
      const media=await env.DB.prepare("SELECT id,image_url,object_key,sort_order FROM post_media WHERE post_id=? ORDER BY sort_order,id").bind(adminPostId).all();
      return json({success:true,post:{...post,is_pinned:!!post.is_pinned,is_archived:!!post.is_archived,images:media.results||[]}});
    }
    if(adminPostId&&adminPostParts.length===5&&["PUT","DELETE"].includes(method)){
      if(method==="PUT"){
        const body=await readJson(request),content=String(body.content||"").slice(0,10000).trim(),images=Array.isArray(body.images)?body.images.slice(0,10):[];
        if(!content&&!images.length)throw new HttpError("โพสต์ต้องมีข้อความหรือรูปภาพอย่างน้อย 1 รายการ");
        const existing=await env.DB.prepare("SELECT object_key,image_url FROM post_media WHERE post_id=?").bind(adminPostId).all();
        const post=await env.DB.prepare("SELECT id FROM posts WHERE id=?").bind(adminPostId).first();if(!post)throw new HttpError("ไม่พบโพสต์",404);
        const next=[];
        for(const raw of images){
          const imageUrl=String(raw||"").trim(),match=imageUrl.match(/^\/media\/([0-9a-f-]{36})$/i);
          if(!match)throw new HttpError("รูปภาพโพสต์ไม่ถูกต้อง");
          const found=await env.ASSETS.list({prefix:"images/"+match[1]+".",limit:1});
          if(!found.objects?.length)throw new HttpError("ไม่พบไฟล์รูปภาพที่แนบ");
          next.push({url:imageUrl,key:found.objects[0].key});
        }
        const keep=new Set(next.map(x=>x.key));
        for(const old of existing.results||[])if(!keep.has(old.object_key))await env.ASSETS.delete(old.object_key);
        const statements=[env.DB.prepare("UPDATE posts SET content=?,updated_at=datetime('now') WHERE id=?").bind(content,adminPostId),env.DB.prepare("DELETE FROM post_media WHERE post_id=?").bind(adminPostId)];
        next.forEach((m,index)=>statements.push(env.DB.prepare("INSERT INTO post_media(id,post_id,object_key,image_url,sort_order) VALUES(?,?,?,?,?)").bind(randomId(),adminPostId,m.key,m.url,index*10)));
        await env.DB.batch(statements);
        await audit(env,admin.id,"post.update","post",adminPostId,{image_count:next.length});
        return json({success:true});
      }
      const exists=await env.DB.prepare("SELECT id FROM posts WHERE id=?").bind(adminPostId).first();if(!exists)throw new HttpError("ไม่พบโพสต์",404);
      const media=await env.DB.prepare("SELECT object_key FROM post_media WHERE post_id=?").bind(adminPostId).all();
      const commentMedia=await env.DB.prepare("SELECT image_object_key FROM post_comments WHERE post_id=? AND image_object_key<>''").bind(adminPostId).all();
      for(const row of media.results||[])if(row.object_key)await env.ASSETS.delete(row.object_key);
      for(const row of commentMedia.results||[])if(row.image_object_key)await env.ASSETS.delete(row.image_object_key);
      await env.DB.prepare("DELETE FROM posts WHERE id=?").bind(adminPostId).run();
      await audit(env,admin.id,"post.delete","post",adminPostId);
      return json({success:true});
    }
    if(adminPostId&&adminPostParts.length===6&&adminPostParts[5]==="status"&&method==="PATCH"){
      const body=await readJson(request),action=String(body.action||"");
      const post=await env.DB.prepare("SELECT id FROM posts WHERE id=?").bind(adminPostId).first();if(!post)throw new HttpError("ไม่พบโพสต์",404);
      if(action==="pin"||action==="unpin")await env.DB.prepare("UPDATE posts SET is_pinned=?,updated_at=datetime('now') WHERE id=?").bind(action==="pin"?1:0,adminPostId).run();
      else if(action==="archive"||action==="restore")await env.DB.prepare("UPDATE posts SET is_archived=?,is_pinned=CASE WHEN ?=1 THEN 0 ELSE is_pinned END,updated_at=datetime('now') WHERE id=?").bind(action==="archive"?1:0,action==="archive"?1:0,adminPostId).run();
      else throw new HttpError("คำสั่งจัดการโพสต์ไม่ถูกต้อง");
      await audit(env,admin.id,"post."+action,"post",adminPostId);
      return json({success:true});
    }
    if(adminPostId&&adminPostParts.length===6&&adminPostParts[5]==="comments"&&method==="GET"){
      const canSeePrivate=isStoreOwner(admin)||hasAdminPermission(admin,"posts.orders.view");
      const orderFields=canSeePrivate?",o.id AS linked_order_id,o.order_no AS linked_order_no,o.game_name_snapshot AS linked_game_name,o.package_name_snapshot AS linked_package_name,o.order_status AS linked_order_status,o.payment_status AS linked_payment_status,o.total_satang AS linked_total_satang":"";
      const rows=await env.DB.prepare("SELECT c.id,c.parent_id,c.content,c.image_url,c.created_at,u.id AS user_id,u.username,u.role AS user_role,(SELECT ca.avatar_url FROM connected_accounts ca WHERE ca.user_id=u.id AND ca.avatar_url IS NOT NULL AND ca.avatar_url<>'' ORDER BY CASE WHEN ca.provider='google' THEN 0 ELSE 1 END,ca.updated_at DESC LIMIT 1) AS avatar_url"+orderFields+" FROM post_comments c LEFT JOIN users u ON u.id=c.user_id LEFT JOIN orders o ON o.id=c.order_id WHERE c.post_id=? "+(canSeePrivate?"":"AND (c.content<>'' OR c.image_url IS NOT NULL)")+" ORDER BY c.created_at,c.id LIMIT 300").bind(adminPostId).all();
      const comments=(rows.results||[]).map(c=>{const item={id:c.id,parent_id:c.parent_id,content:c.content,image_url:c.image_url,created_at:c.created_at,username:c.username||"สมาชิกที่ลบไปแล้ว",user_role:c.user_role,avatar_url:c.avatar_url||null};if(canSeePrivate&&c.linked_order_id)item.order={id:c.linked_order_id,order_no:c.linked_order_no,game_name:c.linked_game_name,package_name:c.linked_package_name,order_status:c.linked_order_status,payment_status:c.linked_payment_status,total_satang:c.linked_total_satang};return item;});
      return json({success:true,can_see_private_orders:canSeePrivate,comments});
    }
    if(adminPostId&&adminPostParts.length===7&&adminPostParts[5]==="comments"&&method==="DELETE"){
      const cid=decodeURIComponent(adminPostParts[6]),comment=await env.DB.prepare("SELECT id,image_object_key FROM post_comments WHERE id=? AND post_id=?").bind(cid,adminPostId).first();
      if(!comment)throw new HttpError("ไม่พบความคิดเห็น",404);
      if(comment.image_object_key)await env.ASSETS.delete(comment.image_object_key);
      await env.DB.prepare("DELETE FROM post_comments WHERE id=? AND post_id=?").bind(cid,adminPostId).run();
      await audit(env,admin.id,"post.comment.delete","post_comment",cid,{post_id:adminPostId});
      return json({success:true});
    }
    if(adminPostParts[0]===""&&adminPostParts[1]==="api"&&adminPostParts[2]==="admin"&&adminPostParts[3]==="posts"&&adminPostParts[4]==="orders"&&adminPostParts.length===6&&method==="GET"){
      if(!isStoreOwner(admin)&&!hasAdminPermission(admin,"posts.orders.view"))throw new HttpError("ไม่มีสิทธิ์ดูคำสั่งซื้อที่แนบในความคิดเห็น",403);
      const orderId=decodeURIComponent(adminPostParts[5]),order=await env.DB.prepare("SELECT o.id,o.order_no,o.game_name_snapshot,o.package_name_snapshot,o.total_satang,o.payment_status,o.order_status,o.fulfillment_status,o.created_at,u.username FROM orders o JOIN users u ON u.id=o.user_id WHERE o.id=?").bind(orderId).first();
      if(!order)throw new HttpError("ไม่พบคำสั่งซื้อ",404);
      return json({success:true,order});
    }
    const userRestriction=path.match(/^\/api\/admin\/users\/([^/]+)\/restriction$/);
    if(userRestriction&&method==="POST"){
      const uid=decodeURIComponent(userRestriction[1]),b=await readJson(request),action=String(b.action||"");
      const target=await env.DB.prepare("SELECT id,username,account_status FROM users WHERE id=?").bind(uid).first();
      if(!target)throw new HttpError("ไม่พบสมาชิก",404);
      if(action==="unban"){
        await env.DB.prepare("UPDATE users SET account_status='active',suspended_until=NULL,restriction_reason=NULL,restriction_image_url=NULL,restricted_at=NULL,updated_at=datetime('now') WHERE id=?").bind(uid).run();
        await audit(env,admin.id,"member.unrestrict","user",uid);
        await createUserNotification(env,uid,{title:"บัญชีของคุณกลับมาใช้งานได้แล้ว",message:"แอดมินได้คืนสิทธิ์การใช้งานบัญชีของคุณแล้ว",link_url:"/account",category:"account"},ctx,{push:true,email:true});
        return json({success:true});
      }
      const reason=String(b.reason||"").trim().slice(0,1500),imageUrl=String(b.image_url||"").trim();
      if(!reason)throw new HttpError("กรุณาระบุเหตุผล");
      if(imageUrl&&!/^https:\/\/[^\s]+$/i.test(imageUrl)&&!/^\/media\/[0-9a-f-]{36}$/i.test(imageUrl))throw new HttpError("รูปภาพประกอบไม่ถูกต้อง");
      if(action==="suspend"){
        const until=new Date(String(b.suspended_until||""));
        if(!Number.isFinite(until.getTime())||until.getTime()<=Date.now())throw new HttpError("กรุณากำหนดวันและเวลาสิ้นสุดการระงับในอนาคต");
        const sqlUntil=until.toISOString().slice(0,19).replace("T"," ");
        await env.DB.prepare("UPDATE users SET account_status='suspended',suspended_until=?,restriction_reason=?,restriction_image_url=?,restricted_at=datetime('now'),updated_at=datetime('now') WHERE id=?").bind(sqlUntil,reason,imageUrl||null,uid).run();
        await audit(env,admin.id,"member.suspend","user",uid,{suspended_until:sqlUntil,has_image:!!imageUrl});
        await createUserNotification(env,uid,{title:"บัญชีของคุณถูกระงับการใช้งานชั่วคราว",message:reason,image_url:imageUrl||null,link_url:"/account",category:"account"},ctx,{push:true,email:true});
        return json({success:true,account_status:"suspended",suspended_until:sqlUntil});
      }
      if(action==="ban"){
        await env.DB.prepare("UPDATE users SET account_status='banned',suspended_until=NULL,restriction_reason=?,restriction_image_url=?,restricted_at=datetime('now'),updated_at=datetime('now') WHERE id=?").bind(reason,imageUrl||null,uid).run();
        await audit(env,admin.id,"member.ban","user",uid,{has_image:!!imageUrl});
        await createUserNotification(env,uid,{title:"บัญชีของคุณถูกแบน",message:reason,image_url:imageUrl||null,link_url:"/account",category:"account"},ctx,{push:true,email:true});
        return json({success:true,account_status:"banned"});
      }
      throw new HttpError("รูปแบบการจัดการบัญชีไม่ถูกต้อง");
    }

    if(path==="/api/admin/ban-appeals"&&method==="GET"){
      const rows=await env.DB.prepare("SELECT a.id,a.user_id,a.appeal_message,a.image_url,a.status,a.admin_note,a.created_at,a.reviewed_at,u.username,u.email,COALESCE((SELECT display_name FROM connected_accounts WHERE user_id=u.id AND display_name IS NOT NULL AND display_name<>'' ORDER BY created_at LIMIT 1),u.username) AS account_name FROM ban_appeals a JOIN users u ON u.id=a.user_id ORDER BY CASE a.status WHEN 'pending' THEN 0 ELSE 1 END,a.created_at DESC LIMIT 100").all();
      const appeals=rows.results||[];
      for(const appeal of appeals){
        const providers=await env.DB.prepare("SELECT provider,username,display_name,avatar_url FROM connected_accounts WHERE user_id=? ORDER BY provider").bind(appeal.user_id).all();
        appeal.platforms=providers.results||[];
      }
      return json({success:true,appeals});
    }
    const banAppealReview=path.match(/^\/api\/admin\/ban-appeals\/([^/]+)$/);
    if(banAppealReview&&method==="DELETE"){
      const id=decodeURIComponent(banAppealReview[1]),appeal=await env.DB.prepare("SELECT id,user_id,image_url FROM ban_appeals WHERE id=?").bind(id).first();
      if(!appeal)throw new HttpError("ไม่พบคำร้อง",404);
      const media=String(appeal.image_url||"").match(/^\/media\/([0-9a-f-]{36})$/i);
      if(media){
        const listed=await env.ASSETS.list({prefix:"images/"+media[1]+".",limit:2});
        for(const object of listed.objects||[])await env.ASSETS.delete(object.key);
      }
      await env.DB.prepare("DELETE FROM ban_appeals WHERE id=?").bind(id).run();
      await audit(env,admin.id,"ban_appeal.delete","ban_appeal",id,{user_id:appeal.user_id,had_image:!!media});
      return json({success:true});
    }
    if(banAppealReview&&method==="PATCH"){
      const id=decodeURIComponent(banAppealReview[1]),b=await readJson(request),decision=String(b.status||""),note=String(b.admin_note||"").trim().slice(0,1500);
      if(!["approved","rejected"].includes(decision))throw new HttpError("กรุณาเลือกผลการพิจารณา");
      const appeal=await env.DB.prepare("SELECT id,user_id,status FROM ban_appeals WHERE id=?").bind(id).first();
      if(!appeal)throw new HttpError("ไม่พบคำร้อง",404);
      if(appeal.status!=="pending")throw new HttpError("คำร้องนี้ได้รับการพิจารณาแล้ว");
      if(decision==="approved"){
        await env.DB.batch([
          env.DB.prepare("UPDATE ban_appeals SET status='approved',admin_note=?,reviewed_by=?,reviewed_at=datetime('now'),updated_at=datetime('now') WHERE id=? AND status='pending'").bind(note,admin.id,id),
          env.DB.prepare("UPDATE users SET account_status='active',suspended_until=NULL,restriction_reason=NULL,restriction_image_url=NULL,restricted_at=NULL,updated_at=datetime('now') WHERE id=? AND account_status='banned'").bind(appeal.user_id)
        ]);
      }else{
        await env.DB.prepare("UPDATE ban_appeals SET status='rejected',admin_note=?,reviewed_by=?,reviewed_at=datetime('now'),updated_at=datetime('now') WHERE id=? AND status='pending'").bind(note,admin.id,id).run();
      }
      await audit(env,admin.id,"ban_appeal."+decision,"ban_appeal",id);
      await createUserNotification(env,appeal.user_id,{title:decision==="approved"?"คำร้องปลดแบนได้รับการอนุมัติ":"ผลการพิจารณาคำร้องปลดแบน",message:decision==="approved"?"แอดมินอนุมัติคำร้องแล้ว บัญชีของคุณกลับมาใช้งานได้ตามปกติ":("คำร้องของคุณยังไม่ได้รับการอนุมัติ"+(note?" · "+note:"")),link_url:"/account",category:"account"},ctx,{push:true,email:true});
      return json({success:true});
    }

    if (path === "/api/admin/users" && method === "GET") {
      const search=String(url.searchParams.get("q")||"").trim().slice(0,80);
      const rows=await env.DB.prepare("SELECT u.id,u.username,u.email,u.role,u.agent_status,u.account_status,u.suspended_until,u.restriction_reason,u.restriction_image_url,u.agent_suspended_until,u.agent_suspension_reason,u.agent_suspension_image_url,u.agent_revoked_reason,u.agent_revoked_image_url,u.created_at,COALESCE(w.balance_satang,0) AS balance_satang,(SELECT status FROM ban_appeals ba WHERE ba.user_id=u.id LIMIT 1) AS ban_appeal_status FROM users u LEFT JOIN wallets w ON w.user_id=u.id WHERE (?='' OR u.username LIKE '%'||?||'%' OR u.email LIKE '%'||?||'%') ORDER BY u.created_at DESC LIMIT 100").bind(search,search,search).all();
      return json({success:true,users:rows.results||[]});
    }
    const userCredit=path.match(/^\/api\/admin\/users\/([^/]+)\/credit$/);
    if(userCredit && method==="POST"){
      const uid=decodeURIComponent(userCredit[1]),b=await readJson(request),amount=satang(b.amount_satang);
      const action=b.action==="subtract"?"subtract":"add";
      if(amount<1) throw new HttpError("จำนวนเครดิตต้องมากกว่า 0");
      const target=await env.DB.prepare("SELECT id FROM users WHERE id=?").bind(uid).first();
      if(!target) throw new HttpError("ไม่พบสมาชิก",404);
      const reference="admin-adjust:"+randomId(),description=String(b.note||"ปรับยอดโดยแอดมิน").trim().slice(0,200);
      const rows=action==="add"?await env.DB.batch([
        env.DB.prepare("UPDATE wallets SET balance_satang=balance_satang+?,updated_at=datetime('now') WHERE user_id=?").bind(amount,uid),
        env.DB.prepare("INSERT INTO wallet_transactions(id,user_id,type,amount_satang,status,reference,description) SELECT ?,?,'admin_adjustment',?,'completed',?,? WHERE changes()=1").bind(randomId(),uid,amount,reference,description)
      ]):await env.DB.batch([
        env.DB.prepare("UPDATE wallets SET balance_satang=balance_satang-?,updated_at=datetime('now') WHERE user_id=? AND balance_satang>=?").bind(amount,uid,amount),
        env.DB.prepare("INSERT INTO wallet_transactions(id,user_id,type,amount_satang,status,reference,description) SELECT ?,?,'admin_adjustment',?,'completed',?,? WHERE changes()=1").bind(randomId(),uid,amount,reference,description)
      ]);
      if(!rows[0].meta.changes||!rows[1].meta.changes) throw new HttpError(action==="subtract"?"เครดิตคงเหลือของสมาชิกไม่เพียงพอ":"ไม่สามารถปรับเครดิตได้",409);
      await audit(env,admin.id,"member.wallet."+action,"user",uid,{amount_satang:amount,note:description});
      await createUserNotification(env,uid,{title:action==="add"?"ได้รับการเติมเครดิตจากแอดมิน":"ยอดเครดิตมีการปรับปรุง",message:(action==="add"?"เพิ่มเครดิต":"หักเครดิต")+" "+(amount/100).toFixed(2)+" บาท · "+description,link_url:"/wallet",category:"wallet"},ctx,{push:true,email:true});
      return json({success:true});
    }
    if(path==="/api/admin/24term/sync" && method==="POST"){
      if(!env["TERM24_API_KEY"]) throw new HttpError("ยังไม่ได้ตั้งค่า 24Term API Key",503);
      const pending=await env.DB.prepare("SELECT id,provider_order_id FROM orders WHERE provider='24term' AND payment_status='approved' AND fulfillment_status='processing' AND provider_order_id IS NOT NULL ORDER BY updated_at ASC LIMIT 10").all();
      const outcomes=await Promise.all((pending.results||[]).map(async order=>{
        try{
          const response=await fetch("https://24term.in.th/api/v1/order/"+encodeURIComponent(order.provider_order_id),{
            headers:{"X-API-Key":env["TERM24_API_KEY"]},signal:AbortSignal.timeout(7000)
          });
          const data=await response.json();
          if(!response.ok || data.success!==true) return {id:order.id,status:"unknown"};
          const status=String(data.data?.order?.status||data.data?.status||data.status||"").toLowerCase();
          const done=status==="success"||status==="completed";
          const failed=status==="canceled"||status==="cancelled"||status==="failed";
          if(!done&&!failed) return {id:order.id,status:status||"processing"};
          const result=await env.DB.prepare("UPDATE orders SET fulfillment_status=?,order_status=?,completed_at=CASE WHEN ?='completed' THEN datetime('now') ELSE completed_at END,admin_note=?,updated_at=datetime('now') WHERE id=? AND fulfillment_status='processing'")
            .bind(done?"completed":"failed",done?"completed":"failed",done?"completed":"", "24Term status: "+status,order.id).run();
            if(done&&result.meta.changes)await notifyOrderReviewReady(env,order.id,ctx);
          const refund=failed && result.meta.changes ? await issueRefund(env,order.id,ctx) : null;
          return {id:order.id,status:done?"completed":"failed",refunded:!!refund?.refunded};
        }catch(error){
          console.error("creamyu_24term_sync_failed",order.id);
          return {id:order.id,status:"unknown"};
        }
      }));
      await audit(env,admin.id,"24term.sync","orders",null,{checked:outcomes.length});
      return json({success:true,checked:outcomes.length,completed:outcomes.filter(x=>x.status==="completed").length,failed:outcomes.filter(x=>x.status==="failed").length,pending:outcomes.filter(x=>!["completed","failed"].includes(x.status)).length,results:outcomes});
    }
    if (path === "/api/admin/reports" && method === "GET") {
      const summary=await env.DB.prepare("SELECT COUNT(*) AS orders,COALESCE(SUM(total_satang),0) AS revenue_satang,COALESCE(SUM(cost_satang),0) AS cost_satang,COALESCE(SUM(total_satang-cost_satang),0) AS profit_satang FROM orders WHERE payment_status='approved' AND NOT EXISTS(SELECT 1 FROM wallet_transactions wt WHERE wt.reference='refund:'||orders.id)").first();
      const daily=await env.DB.prepare("SELECT date(created_at) AS day,COUNT(*) AS orders,COALESCE(SUM(total_satang),0) AS revenue_satang,COALESCE(SUM(cost_satang),0) AS cost_satang,COALESCE(SUM(total_satang-cost_satang),0) AS profit_satang FROM orders WHERE payment_status='approved' AND NOT EXISTS(SELECT 1 FROM wallet_transactions wt WHERE wt.reference='refund:'||orders.id) GROUP BY date(created_at) ORDER BY day DESC LIMIT 30").all();
      return json({success:true,summary, daily:daily.results||[]});
    }


    const campaignResend=path.match(new RegExp("^/api/admin/notification-campaigns/([^/]+)/resend$"));
    if(campaignResend&&method==="POST"){
      const originalId=decodeURIComponent(campaignResend[1]),body=await readJson(request);
      const sendPush=body.send_push===true,sendEmail=body.send_email===true;
      if(!sendPush&&!sendEmail)throw new HttpError("กรุณาเลือกช่องทางส่งประกาศอย่างน้อยหนึ่งช่องทาง");
      const original=await env.DB.prepare("SELECT title,message,image_url,link_url FROM notifications WHERE id=? AND user_id IS NULL").bind(originalId).first();
      if(!original)throw new HttpError("ไม่พบประกาศที่ต้องการส่งซ้ำ",404);
      let deviceCount=0,emailCount=0;
      if(sendPush){
        const devices=await env.DB.prepare("SELECT COUNT(*) AS total FROM push_subscriptions").first();
        deviceCount=Number(devices?.total||0);
        if(!deviceCount)throw new HttpError("ยังไม่มีอุปกรณ์ที่เปิดรับ Web Push",409);
      }
      if(sendEmail){
        const recipients=await env.DB.prepare("SELECT COUNT(*) AS total FROM users WHERE email IS NOT NULL AND email_verified_at IS NOT NULL").first();
        emailCount=Number(recipients?.total||0);
        if(!emailCount)throw new HttpError("ยังไม่มีสมาชิกที่ยืนยันอีเมลสำหรับรับประกาศ",409);
      }
      const id=randomId();
      await env.DB.prepare("INSERT INTO notifications(id,user_id,title,message,image_url,link_url,category,created_by,send_push,send_email) VALUES(?,NULL,?,?,?,?,?,?,?,?)").bind(id,original.title,original.message,original.image_url,original.link_url,"broadcast",admin.id,sendPush?1:0,sendEmail?1:0).run();
      await audit(env,admin.id,"notification.broadcast.resend","notification",id,{original_id:originalId,send_push:sendPush,send_email:sendEmail});
      const task=dispatchNotification(env,id).catch(error=>console.error("creamyu_broadcast_resend_failed",error&&error.message?error.message:"unknown"));
      if(ctx&&typeof ctx.waitUntil==="function")ctx.waitUntil(task);else await task;
      return json({success:true,id,queued:true,send_push:sendPush,send_email:sendEmail,devices:deviceCount,email_recipients:emailCount},201);
    }

    const campaignDelete=path.match(/^\/api\/admin\/notification-campaigns\/([^/]+)$/);
    if(campaignDelete&&method==="DELETE"){
      const id=decodeURIComponent(campaignDelete[1]),campaign=await env.DB.prepare("SELECT id,image_url FROM notifications WHERE id=? AND user_id IS NULL").bind(id).first();
      if(!campaign)throw new HttpError("ไม่พบประกาศที่ต้องการลบ",404);
      const media=String(campaign.image_url||"").match(/^\/media\/([0-9a-f-]{36})$/i);
      if(media){const listed=await env.ASSETS.list({prefix:"images/"+media[1]+".",limit:2});for(const object of listed.objects||[])await env.ASSETS.delete(object.key);}
      await env.DB.prepare("DELETE FROM notifications WHERE id=? AND user_id IS NULL").bind(id).run();
      await audit(env,admin.id,"notification.broadcast.delete","notification",id);
      return json({success:true});
    }

    if (path === "/api/admin/notification-campaigns" && method === "GET") {
      const rows=await env.DB.prepare("SELECT id,title,message,image_url,link_url,send_push,send_email,push_sent_at,email_sent_at,created_at FROM notifications WHERE user_id IS NULL ORDER BY created_at DESC LIMIT 40").all();
      return json({success:true,campaigns:rows.results||[]});
    }
    if (path === "/api/admin/notifications/send" && method === "POST") {
      const body=await readJson(request),title=String(body.title||"").trim().slice(0,160),message=String(body.message||"").trim().slice(0,3000);
      const imageUrl=String(body.image_url||"").trim(),linkUrl=String(body.link_url||"/").trim()||"/",sendPush=body.send_push!==false,sendEmail=body.send_email===true;
      if(!title||!message)throw new HttpError("กรุณากรอกหัวข้อและรายละเอียดการแจ้งเตือน");
      if(!sendPush&&!sendEmail)throw new HttpError("กรุณาเลือกช่องทางแจ้งเตือนอย่างน้อยหนึ่งช่องทาง");
      if(imageUrl&&!/^https:\/\/[^\s]+$/i.test(imageUrl)&&!/^\/media\/[0-9a-f-]{36}$/i.test(imageUrl))throw new HttpError("รูปภาพต้องเป็นไฟล์ที่อัปโหลดหรือ URL HTTPS");
      if(!/^\/(?!\/)/.test(linkUrl)&&!/^https:\/\/[^\s]+$/i.test(linkUrl))throw new HttpError("ลิงก์ปลายทางต้องเป็นลิงก์ภายในเว็บไซต์หรือ HTTPS");
      const id=randomId();
      await env.DB.prepare("INSERT INTO notifications(id,user_id,title,message,image_url,link_url,category,created_by,send_push,send_email) VALUES(?,NULL,?,?,?,?,?,?,?,?)").bind(id,title,message,imageUrl||null,linkUrl,"broadcast",admin.id,sendPush?1:0,sendEmail?1:0).run();
      await audit(env,admin.id,"notification.broadcast","notification",id,{send_push:sendPush,send_email:sendEmail,has_image:!!imageUrl});
      const task=dispatchNotification(env,id).catch(error=>console.error("creamyu_broadcast_dispatch_failed",error&&error.message?error.message:"unknown"));
      if(ctx&&typeof ctx.waitUntil==="function")ctx.waitUntil(task);else await task;
      return json({success:true,id,queued:true},201);
    }

    if (path === "/api/admin/notifications" && method === "GET") {
      const rows=await env.DB.prepare("SELECT id,type,title,message,entity_type,entity_id,is_read,created_at FROM admin_notifications ORDER BY created_at DESC LIMIT 100").all();
      return json({success:true,notifications:rows.results||[]});
    }
    const notificationRead=path.match(/^\/api\/admin\/notifications\/([^/]+)\/read$/);
    if (notificationRead && method==="POST") {
      await env.DB.prepare("UPDATE admin_notifications SET is_read=1 WHERE id=?").bind(decodeURIComponent(notificationRead[1])).run();
      return json({success:true});
    }
    if (path === "/api/admin/wallet/deposits" && method === "GET") {
      const rows=await env.DB.prepare("SELECT d.id,d.user_id,u.username,d.amount_satang,d.status,d.slip_key,d.review_note,d.created_at FROM wallet_deposits d JOIN users u ON u.id=d.user_id ORDER BY CASE WHEN d.status='pending_review' AND d.slip_key IS NOT NULL THEN 0 ELSE 1 END,d.created_at DESC LIMIT 200").all();
      return json({success:true,deposits:(rows.results||[]).map(x=>Object.assign({},x,{has_slip:!!x.slip_key}))});
    }
    const adminWalletDeleteRoute = path.match(/^\/api\/admin\/wallet\/deposits\/([^/]+)$/);
    if (adminWalletDeleteRoute && method === "DELETE") {
      const did = decodeURIComponent(adminWalletDeleteRoute[1]);
      const deposit = await env.DB.prepare("SELECT id,user_id,amount_satang,status,slip_key FROM wallet_deposits WHERE id=?").bind(did).first();
      if (!deposit) throw new HttpError("ไม่พบรายการเติมเครดิต",404);
      const credited = await env.DB.prepare("SELECT id FROM wallet_transactions WHERE reference=? AND type='deposit' LIMIT 1").bind("deposit:"+did).first();
      if (deposit.status === "approved" || credited) throw new HttpError("ลบไม่ได้ เนื่องจากรายการนี้ได้รับการอนุมัติหรือเพิ่มเครดิตแล้ว",409);
      if (!["pending_review","rejected"].includes(deposit.status)) throw new HttpError("สถานะรายการนี้ไม่อนุญาตให้ลบ",409);
      const removed = await env.DB.prepare("DELETE FROM wallet_deposits WHERE id=? AND status IN ('pending_review','rejected') AND NOT EXISTS (SELECT 1 FROM wallet_transactions WHERE reference='deposit:'||wallet_deposits.id AND type='deposit')").bind(did).run();
      if (!removed.meta.changes) throw new HttpError("รายการนี้เปลี่ยนสถานะแล้ว จึงไม่สามารถลบได้",409);
      await env.DB.prepare("DELETE FROM admin_notifications WHERE entity_type='wallet_deposit' AND entity_id=?").bind(did).run();
      await audit(env,admin.id,"wallet.deposit.delete","wallet_deposit",did,{amount_satang:deposit.amount_satang,status:deposit.status,had_slip:!!deposit.slip_key});
      if (deposit.slip_key) {
        try { await env.ASSETS.delete(deposit.slip_key); }
        catch (error) { console.error("wallet_slip_cleanup_failed",did); }
      }
      return json({success:true});
    }
    const walletSlipAdmin=path.match(/^\/api\/admin\/wallet\/deposits\/([^/]+)\/slip$/);
    if (walletSlipAdmin && method==="GET") {
      const d=await env.DB.prepare("SELECT id,amount_satang,slip_key FROM wallet_deposits WHERE id=?").bind(decodeURIComponent(walletSlipAdmin[1])).first();
      if(!d||!d.slip_key) throw new HttpError("ไม่พบหลักฐานการเติมเครดิต",404);
      const obj=await env.ASSETS.get(d.slip_key); if(!obj) throw new HttpError("ไม่พบไฟล์หลักฐานการเติมเครดิต",404);
      return json({success:true,amount_satang:d.amount_satang,url:"data:"+(obj.httpMetadata.contentType||"image/jpeg")+";base64,"+toB64(new Uint8Array(await obj.arrayBuffer()))});
    }
    const walletReview=path.match(/^\/api\/admin\/wallet\/deposits\/([^/]+)$/);
    if (walletReview && method==="PATCH") {
      const did=decodeURIComponent(walletReview[1]),b=await readJson(request);
      if(!["approve","reject"].includes(b.action)) throw new HttpError("คำสั่งไม่ถูกต้อง");
      if(b.action==="reject"){
        const r=await env.DB.prepare("UPDATE wallet_deposits SET status='rejected',reviewer_id=?,review_note=?,reviewed_at=datetime('now') WHERE id=? AND status='pending_review' AND slip_key IS NOT NULL")
          .bind(admin.id,String(b.note||"").slice(0,500),did).run();
        if(!r.meta.changes) throw new HttpError("รายการนี้ถูกตรวจสอบแล้ว หรือยังไม่มีสลิป",409);
      }else{
        const results=await env.DB.batch([
          env.DB.prepare("UPDATE wallet_deposits SET status='approved',reviewer_id=?,review_note=?,reviewed_at=datetime('now') WHERE id=? AND status='pending_review' AND slip_key IS NOT NULL")
            .bind(admin.id,String(b.note||"").slice(0,500),did),
          env.DB.prepare("INSERT OR IGNORE INTO wallet_transactions(id,user_id,type,amount_satang,status,reference,description) SELECT ?,user_id,'deposit',amount_satang,'completed','deposit:'||id,'เติมเครดิตผ่านการโอนเงิน' FROM wallet_deposits WHERE id=? AND status='approved' AND slip_key IS NOT NULL")
            .bind(randomId(),did),
          env.DB.prepare("UPDATE wallets SET balance_satang=balance_satang+(SELECT amount_satang FROM wallet_transactions WHERE reference=? AND type='deposit'),updated_at=datetime('now') WHERE user_id=(SELECT user_id FROM wallet_deposits WHERE id=?) AND changes()=1")
            .bind("deposit:"+did,did)
        ]);
        if(!results[1].meta.changes && !await env.DB.prepare("SELECT id FROM wallet_transactions WHERE reference=?").bind("deposit:"+did).first()) throw new HttpError("ไม่สามารถเพิ่มเครดิตได้ กรุณาตรวจสอบรายการอีกครั้ง",409);
      }
      await audit(env,admin.id,"wallet.deposit."+b.action,"wallet_deposit",did);
      const reviewedDeposit=await env.DB.prepare("SELECT user_id,amount_satang FROM wallet_deposits WHERE id=?").bind(did).first();
      if(reviewedDeposit)await createUserNotification(env,reviewedDeposit.user_id,{title:b.action==="approve"?"เติมเครดิตสำเร็จแล้ว":"รายการเติมเครดิตถูกปฏิเสธ",message:"รายการเติมเครดิต "+(reviewedDeposit.amount_satang/100).toFixed(2)+" บาท "+(b.action==="approve"?"ได้รับการอนุมัติและเพิ่มเครดิตแล้ว":"ไม่ผ่านการตรวจสอบ กรุณาติดต่อแอดมินหากต้องการสอบถาม"),link_url:"/wallet",category:"wallet"},ctx,{push:true,email:true});
      return json({success:true});
    }
    if (path === "/api/admin/agents" && method === "GET") {
      const rows=await env.DB.prepare("SELECT id,username,email,agent_status,agent_suspended_until,agent_suspension_reason,agent_suspension_image_url,agent_revoked_reason,agent_revoked_image_url,agent_action_at,created_at FROM users WHERE agent_status IN ('pending','approved','rejected') ORDER BY CASE agent_status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END,created_at DESC LIMIT 200").all();
      return json({success:true,agents:rows.results||[]});
    }
    const agentReview=path.match(/^\/api\/admin\/agents\/([^/]+)$/);
    if(agentReview && method==="PATCH"){
      const uid=decodeURIComponent(agentReview[1]),b=await readJson(request),action=String(b.action||"");
      const target=await env.DB.prepare("SELECT id,username,agent_status FROM users WHERE id=?").bind(uid).first();
      if(!target)throw new HttpError("ไม่พบสมาชิก",404);
      if(action==="revoke"){
        const reason=String(b.reason||"").trim().slice(0,1500),imageUrl=String(b.image_url||"").trim();
        if(!reason)throw new HttpError("กรุณาระบุเหตุผลการปลดตัวแทน");
        if(imageUrl&&!/^https:\/\/[^\s]+$/i.test(imageUrl)&&!/^\/media\/[0-9a-f-]{36}$/i.test(imageUrl))throw new HttpError("รูปภาพประกอบไม่ถูกต้อง");
        await env.DB.prepare("UPDATE users SET agent_status='none',agent_suspended_until=NULL,agent_suspension_reason=NULL,agent_suspension_image_url=NULL,agent_revoked_reason=?,agent_revoked_image_url=?,agent_action_at=datetime('now'),updated_at=datetime('now') WHERE id=?").bind(reason,imageUrl||null,uid).run();
        await audit(env,admin.id,"agent.revoke","user",uid,{has_image:!!imageUrl});
        await createUserNotification(env,uid,{title:"สิทธิ์ตัวแทนจำหน่ายถูกยกเลิก",message:reason,image_url:imageUrl||null,link_url:"/agent",category:"agent"},ctx,{push:true,email:true});
        return json({success:true});
      }
      if(action==="suspend"){
        const reason=String(b.reason||"").trim().slice(0,1500),imageUrl=String(b.image_url||"").trim(),until=new Date(String(b.suspended_until||""));
        if(!reason)throw new HttpError("กรุณาระบุเหตุผลการระงับตัวแทน");
        if(!Number.isFinite(until.getTime())||until.getTime()<=Date.now())throw new HttpError("กรุณากำหนดวันและเวลาสิ้นสุดการระงับในอนาคต");
        if(imageUrl&&!/^https:\/\/[^\s]+$/i.test(imageUrl)&&!/^\/media\/[0-9a-f-]{36}$/i.test(imageUrl))throw new HttpError("รูปภาพประกอบไม่ถูกต้อง");
        const sqlUntil=until.toISOString().slice(0,19).replace("T"," ");
        await env.DB.prepare("UPDATE users SET agent_suspended_until=?,agent_suspension_reason=?,agent_suspension_image_url=?,agent_action_at=datetime('now'),updated_at=datetime('now') WHERE id=? AND agent_status='approved'").bind(sqlUntil,reason,imageUrl||null,uid).run();
        const saved=await env.DB.prepare("SELECT agent_suspended_until FROM users WHERE id=?").bind(uid).first();
        if(!saved?.agent_suspended_until)throw new HttpError("บัญชีนี้ยังไม่ได้เป็นตัวแทนที่ใช้งานได้",409);
        await audit(env,admin.id,"agent.suspend","user",uid,{suspended_until:sqlUntil,has_image:!!imageUrl});
        await createUserNotification(env,uid,{title:"สิทธิ์ตัวแทนจำหน่ายถูกระงับชั่วคราว",message:reason,image_url:imageUrl||null,link_url:"/agent",category:"agent"},ctx,{push:true,email:true});
        return json({success:true,suspended_until:sqlUntil});
      }
      if(action==="restore"){
        await env.DB.prepare("UPDATE users SET agent_suspended_until=NULL,agent_suspension_reason=NULL,agent_suspension_image_url=NULL,agent_action_at=datetime('now'),updated_at=datetime('now') WHERE id=? AND agent_status='approved'").bind(uid).run();
        await audit(env,admin.id,"agent.restore","user",uid);
        await createUserNotification(env,uid,{title:"สิทธิ์ตัวแทนจำหน่ายกลับมาใช้งานแล้ว",message:"แอดมินได้คืนสิทธิ์ตัวแทนจำหน่ายให้คุณแล้ว",link_url:"/agent",category:"agent"},ctx,{push:true,email:true});
        return json({success:true});
      }
      if(!["approved","rejected"].includes(b.status))throw new HttpError("สถานะไม่ถูกต้อง");
      await env.DB.prepare("UPDATE users SET agent_status=?,agent_suspended_until=NULL,agent_suspension_reason=NULL,agent_suspension_image_url=NULL,agent_revoked_reason=NULL,agent_revoked_image_url=NULL,agent_action_at=datetime('now'),updated_at=datetime('now') WHERE id=? AND agent_status IN ('pending','approved','rejected','none')").bind(b.status,uid).run();
      await audit(env,admin.id,"agent."+b.status,"user",uid);
      await createUserNotification(env,uid,{title:b.status==="approved"?"ยินดีด้วย! คำขอตัวแทนได้รับการอนุมัติ":"ผลการพิจารณาคำขอตัวแทน",message:b.status==="approved"?"บัญชีของคุณได้รับสิทธิ์ตัวแทนจำหน่ายแล้ว สามารถเข้าสู่ระบบเพื่อดูราคาตัวแทนได้":"คำขอสมัครตัวแทนยังไม่ได้รับการอนุมัติในครั้งนี้ หากต้องการสอบถามสามารถติดต่อแอดมินได้",link_url:"/agent",category:"agent"},ctx,{push:true,email:true});
      return json({success:true});
    }
    if (path === "/api/admin/banners" && method === "GET") {
      const rows=await env.DB.prepare("SELECT * FROM banners ORDER BY sort_order,id").all();
      return json({success:true,banners:(rows.results||[]).map(x=>Object.assign({},x,{active:!!x.active}))});
    }
    if (path === "/api/admin/banners" && method === "POST") {
      const b=await readJson(request),title=String(b.title||"").trim().slice(0,100);
      if(!title) throw new HttpError("กรุณากรอกชื่อแบนเนอร์");
      const bid=randomId();
      const imageUrl=String(b.image_url||"").trim().slice(0,500),linkUrl=String(b.link_url||"").trim().slice(0,500);
      if(imageUrl && !/^https:\/\/[^\s]+$/i.test(imageUrl) && !/^\/media\/[0-9a-f-]{36}$/i.test(imageUrl)) throw new HttpError("รูปภาพต้องเป็นไฟล์ที่อัปโหลดหรือ URL HTTPS");
      if(linkUrl && !/^https:\/\/[^\s]+$/i.test(linkUrl)) throw new HttpError("ลิงก์แบนเนอร์ต้องเป็น HTTPS");
      const width=Math.max(25,Math.min(100,Number.parseInt(b.width_percent,10)||100)),height=Math.max(100,Math.min(700,Number.parseInt(b.height_px,10)||240)),opacity=Math.max(0,Math.min(1,Number.isFinite(Number(b.overlay_opacity))?Number(b.overlay_opacity):1)),textSize=Math.max(12,Math.min(48,Number.parseInt(b.text_size_px,10)||22)),textColor=/^#[0-9a-f]{6}$/i.test(String(b.text_color||""))?String(b.text_color).toLowerCase():"#ffffff",aspectRatio=String(b.aspect_ratio||"16:9").trim(),ratioParts=aspectRatio.split(":").map(Number);
      if(!/^\d{1,4}:\d{1,4}$/.test(aspectRatio)||ratioParts.length!==2||ratioParts.some(n=>!Number.isInteger(n)||n<1||n>4096)||ratioParts[0]/ratioParts[1]<0.1||ratioParts[0]/ratioParts[1]>10)throw new HttpError("อัตราส่วนภาพแบนเนอร์ไม่ถูกต้อง");
      await env.DB.prepare("INSERT INTO banners(id,title,subtitle,image_url,link_url,active,sort_order,width_percent,height_px,overlay_opacity,text_size_px,text_color,text_outline_color,text_outline_width_px,aspect_ratio) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(bid,title,String(b.subtitle||"").slice(0,200),imageUrl,linkUrl,b.active===false?0:1,Number(b.sort_order||0),width,height,opacity,textSize,textColor,/^#[0-9a-f]{6}$/i.test(String(b.text_outline_color||""))?String(b.text_outline_color).toLowerCase():"#000000",Math.max(0,Math.min(6,Number(b.text_outline_width_px)||0)),aspectRatio).run();
      await audit(env,admin.id,"banner.create","banner",bid); return json({success:true,id:bid},201);
    }
    const bannerRoute=path.match(/^\/api\/admin\/banners\/([^/]+)$/);
    if(bannerRoute && method==="PUT"){
      const bid=decodeURIComponent(bannerRoute[1]),b=await readJson(request),title=String(b.title||"").trim().slice(0,100);
      if(!title) throw new HttpError("กรุณากรอกชื่อแบนเนอร์");
      const imageUrl=String(b.image_url||"").trim().slice(0,500),linkUrl=String(b.link_url||"").trim().slice(0,500);
      if(imageUrl && !/^https:\/\/[^\s]+$/i.test(imageUrl) && !/^\/media\/[0-9a-f-]{36}$/i.test(imageUrl)) throw new HttpError("รูปภาพต้องเป็นไฟล์ที่อัปโหลดหรือ URL HTTPS");
      if(linkUrl && !/^https:\/\/[^\s]+$/i.test(linkUrl)) throw new HttpError("ลิงก์แบนเนอร์ต้องเป็น HTTPS");
      const width=Math.max(25,Math.min(100,Number.parseInt(b.width_percent,10)||100)),height=Math.max(100,Math.min(700,Number.parseInt(b.height_px,10)||240)),opacity=Math.max(0,Math.min(1,Number.isFinite(Number(b.overlay_opacity))?Number(b.overlay_opacity):1)),textSize=Math.max(12,Math.min(48,Number.parseInt(b.text_size_px,10)||22)),textColor=/^#[0-9a-f]{6}$/i.test(String(b.text_color||""))?String(b.text_color).toLowerCase():"#ffffff",aspectRatio=String(b.aspect_ratio||"16:9").trim(),ratioParts=aspectRatio.split(":").map(Number);
      if(!/^\d{1,4}:\d{1,4}$/.test(aspectRatio)||ratioParts.length!==2||ratioParts.some(n=>!Number.isInteger(n)||n<1||n>4096)||ratioParts[0]/ratioParts[1]<0.1||ratioParts[0]/ratioParts[1]>10)throw new HttpError("อัตราส่วนภาพแบนเนอร์ไม่ถูกต้อง");
      await env.DB.prepare("UPDATE banners SET title=?,subtitle=?,image_url=?,link_url=?,active=?,sort_order=?,width_percent=?,height_px=?,overlay_opacity=?,text_size_px=?,text_color=?,text_outline_color=?,text_outline_width_px=?,aspect_ratio=?,updated_at=datetime('now') WHERE id=?")
        .bind(title,String(b.subtitle||"").slice(0,200),imageUrl,linkUrl,b.active===false?0:1,Number(b.sort_order||0),width,height,opacity,textSize,textColor,/^#[0-9a-f]{6}$/i.test(String(b.text_outline_color||""))?String(b.text_outline_color).toLowerCase():"#000000",Math.max(0,Math.min(6,Number(b.text_outline_width_px)||0)),aspectRatio,bid).run();
      await audit(env,admin.id,"banner.update","banner",bid); return json({success:true});
    }
    if(bannerRoute && method==="DELETE"){
      const bid=decodeURIComponent(bannerRoute[1]);
      await env.DB.prepare("DELETE FROM banners WHERE id=?").bind(bid).run();
      await audit(env,admin.id,"banner.delete","banner",bid); return json({success:true});
    }
    if (path === "/api/admin/games" && method === "GET") {
      const rows = await env.DB.prepare("SELECT * FROM games ORDER BY sort_order,id").all();
      return json({success:true,games:(rows.results||[]).map(g=>Object.assign({},g,{is_active:!!g.is_active,is_featured:!!g.is_featured}))});
    }
    const fieldList=path.match(/^\/api\/admin\/games\/([^/]+)\/fields$/);
    if(fieldList && method==="GET"){
      const gid=decodeURIComponent(fieldList[1]);
      const [rows,game,countries]=await Promise.all([
        env.DB.prepare("SELECT f.*,s.country_id FROM game_input_fields f LEFT JOIN game_input_field_scopes s ON s.field_id=f.id WHERE f.game_id=? ORDER BY f.sort_order,f.id").bind(gid).all(),
        env.DB.prepare("SELECT player_id_enabled FROM games WHERE id=?").bind(gid).first(),
        env.DB.prepare("SELECT id,name,sort_order FROM game_countries WHERE game_id=? AND active=1 ORDER BY sort_order,id").bind(gid).all()
      ]);
      return json({success:true,player_id_enabled:game?Number(game.player_id_enabled)!==0:false,countries:countries.results||[],fields:(rows.results||[]).map(x=>Object.assign({},x,{required:!!x.required,is_sensitive:!!x.is_sensitive,active:!!x.active,max_files:Number(x.max_files)||1,options:(()=>{try{const parsed=JSON.parse(x.options||"[]");return Array.isArray(parsed)?parsed:[]}catch{return[]}})()}))});
    }
    if(fieldList && method==="POST"){
      const gid=decodeURIComponent(fieldList[1]),b=await readJson(request),key=String(b.field_key||"").trim().toLowerCase(),label=String(b.label||"").trim().slice(0,80),allowedTypes=["text","password","email","url","number","image","file","dropdown"],type=allowedTypes.includes(b.input_type)?b.input_type:"text",maxFiles=["image","file"].includes(type)?Math.max(1,Math.min(10,Math.trunc(Number(b.max_files)||1))):1,options=type==="dropdown"?(Array.isArray(b.options)?b.options:[]).map(value=>String(value??"").trim()):[],visibleCountryId=String(b.visible_country_id||"").trim();
      if(!/^[a-z][a-z0-9_]{1,39}$/.test(key)||!label) throw new HttpError("ข้อมูลช่องข้อมูลไม่ถูกต้อง");
      if(type==="dropdown"&&(options.length<2||options.length>100||options.some(value=>!value||value.length>100)||new Set(options).size!==options.length))throw new HttpError("Dropdown ต้องมีตัวเลือกที่ไม่ซ้ำกันอย่างน้อย 2 รายการ และไม่เกิน 100 รายการ");
      if(type==="password"&&!/^[0-9a-fA-F]{64}$/.test(String(env.PLAYER_DATA_ENCRYPTION_KEY||""))) throw new HttpError("ต้องตั้งค่า PLAYER_DATA_ENCRYPTION_KEY ก่อนเพิ่มช่องรหัส");
      if(visibleCountryId&&!(await env.DB.prepare("SELECT id FROM game_countries WHERE id=? AND game_id=? AND active=1").bind(visibleCountryId,gid).first()))throw new HttpError("ตัวเลือกวิธีเติมที่กำหนดไม่ถูกต้อง");
      const fid=randomId();
      await env.DB.prepare("INSERT INTO game_input_fields(id,game_id,field_key,label,input_type,placeholder,required,is_sensitive,active,sort_order,max_files,options) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(fid,gid,key,label,type,String(b.placeholder||"").slice(0,120),b.required===false?0:1,["password","image","file"].includes(type)?1:0,b.active===false?0:1,Number(b.sort_order||0),maxFiles,JSON.stringify(options)).run();
      if(visibleCountryId)await env.DB.prepare("INSERT INTO game_input_field_scopes(field_id,country_id) VALUES(?,?)").bind(fid,visibleCountryId).run();
      await audit(env,admin.id,"game.field.create","game_field",fid,{input_type:type,max_files:maxFiles}); return json({success:true,id:fid},201);
    }
    const playerIdFieldRoute=path.match(/^\/api\/admin\/games\/([^/]+)\/player-id-field$/);
    if(playerIdFieldRoute && method==="PUT"){
      const gid=decodeURIComponent(playerIdFieldRoute[1]),b=await readJson(request),enabled=b.enabled===true;
      const result=await env.DB.prepare("UPDATE games SET player_id_enabled=?,updated_at=datetime('now') WHERE id=?").bind(enabled?1:0,gid).run();
      if(!result.meta.changes)throw new HttpError("ไม่พบเกมที่ต้องการแก้ไข",404);
      await audit(env,admin.id,enabled?"game.player_id.enable":"game.player_id.disable","game",gid);
      return json({success:true,player_id_enabled:enabled});
    }
    const fieldRoute=path.match(/^\/api\/admin\/games\/([^/]+)\/fields\/([^/]+)$/);
    if(fieldRoute && method==="PUT"){
      const gid=decodeURIComponent(fieldRoute[1]),fid=decodeURIComponent(fieldRoute[2]),b=await readJson(request),key=String(b.field_key||"").trim().toLowerCase(),label=String(b.label||"").trim().slice(0,80),allowedTypes=["text","password","email","url","number","image","file","dropdown"],type=allowedTypes.includes(b.input_type)?b.input_type:"text",maxFiles=["image","file"].includes(type)?Math.max(1,Math.min(10,Math.trunc(Number(b.max_files)||1))):1,options=type==="dropdown"?(Array.isArray(b.options)?b.options:[]).map(value=>String(value??"").trim()):[],visibleCountryId=String(b.visible_country_id||"").trim();
      if(!/^[a-z][a-z0-9_]{1,39}$/.test(key)||!label) throw new HttpError("ข้อมูลช่องข้อมูลไม่ถูกต้อง");
      if(type==="dropdown"&&(options.length<2||options.length>100||options.some(value=>!value||value.length>100)||new Set(options).size!==options.length))throw new HttpError("Dropdown ต้องมีตัวเลือกที่ไม่ซ้ำกันอย่างน้อย 2 รายการ และไม่เกิน 100 รายการ");
      if(type==="password"&&!/^[0-9a-fA-F]{64}$/.test(String(env.PLAYER_DATA_ENCRYPTION_KEY||""))) throw new HttpError("ต้องตั้งค่า PLAYER_DATA_ENCRYPTION_KEY ก่อนเพิ่มช่องรหัส");
      if(visibleCountryId&&!(await env.DB.prepare("SELECT id FROM game_countries WHERE id=? AND game_id=? AND active=1").bind(visibleCountryId,gid).first()))throw new HttpError("ตัวเลือกวิธีเติมที่กำหนดไม่ถูกต้อง");
      await env.DB.prepare("UPDATE game_input_fields SET field_key=?,label=?,input_type=?,placeholder=?,required=?,is_sensitive=?,active=?,sort_order=?,max_files=?,options=? WHERE id=? AND game_id=?")
        .bind(key,label,type,String(b.placeholder||"").slice(0,120),b.required===false?0:1,["password","image","file"].includes(type)?1:0,b.active===false?0:1,Number(b.sort_order||0),maxFiles,JSON.stringify(options),fid,gid).run();
      await env.DB.prepare("DELETE FROM game_input_field_scopes WHERE field_id=?").bind(fid).run();
      if(visibleCountryId)await env.DB.prepare("INSERT INTO game_input_field_scopes(field_id,country_id) VALUES(?,?)").bind(fid,visibleCountryId).run();
      await audit(env,admin.id,"game.field.update","game_field",fid,{input_type:type,max_files:maxFiles}); return json({success:true});
    }
    if(fieldRoute && method==="DELETE"){
      const fid=decodeURIComponent(fieldRoute[2]);
      await env.DB.prepare("DELETE FROM game_input_fields WHERE id=? AND game_id=?").bind(fid,decodeURIComponent(fieldRoute[1])).run();
      return json({success:true});
    }
    const playerDataRoute=path.match(/^\/api\/admin\/orders\/([^/]+)\/player-data$/);
    if(playerDataRoute && method==="GET"){
      const o=await env.DB.prepare("SELECT id,order_no,game_id,player_id,player_note,player_data_enc FROM orders WHERE id=?").bind(decodeURIComponent(playerDataRoute[1])).first();
      if(!o) throw new HttpError("ไม่พบคำสั่งซื้อ",404);
      const values=await decryptPlayerData(env,o.player_data_enc);
      for(const [fieldKey,value] of Object.entries(values)){
        if(!Array.isArray(value))continue;
        const descriptors=[];
        for(const id of value){
          if(typeof id!=="string"||!/^[0-9a-f-]{36}$/i.test(id))continue;
          const object=await env.ASSETS.head("player-uploads/"+id);
          if(!object)continue;
          const meta=object.customMetadata||{};
          descriptors.push({id,name:meta.original_name||"ไฟล์แนบ",size:Number(meta.size)||0,type:meta.mime_type||"application/octet-stream"});
        }
        values[fieldKey]=descriptors;
      }
      const fieldRows=await env.DB.prepare("SELECT field_key,label,input_type FROM game_input_fields WHERE game_id=? ORDER BY sort_order,id").bind(o.game_id).all();
      const fieldLabels=Object.fromEntries((fieldRows.results||[]).map(field=>[field.field_key,field.label]));
      const fieldTypes=Object.fromEntries((fieldRows.results||[]).map(field=>[field.field_key,field.input_type]));
      return json({success:true,order_no:o.order_no,player_id:o.player_id,player_note:o.player_note||"",field_labels:fieldLabels,field_types:fieldTypes,player_data:values});
    }
    const refundRoute=path.match(/^\/api\/admin\/orders\/([^/]+)\/refund$/);
    if(refundRoute && method==="POST"){
      const oid=decodeURIComponent(refundRoute[1]),o=await env.DB.prepare("SELECT id,user_id,total_satang,payment_status,fulfillment_status FROM orders WHERE id=?").bind(oid).first();
      if(!o||o.payment_status!=="approved"||o.fulfillment_status!=="failed") throw new HttpError("คืนเครดิตได้เฉพาะออเดอร์ที่ชำระแล้วและยืนยันว่าเติมไม่สำเร็จ");
      const ref="refund:"+oid;
      const result=await env.DB.batch([
        env.DB.prepare("INSERT OR IGNORE INTO wallet_transactions(id,user_id,type,amount_satang,status,reference,description) SELECT ?,user_id,'refund',total_satang,'completed',?,'คืนเครดิตจากออเดอร์ที่เติมไม่สำเร็จ' FROM orders WHERE id=? AND payment_status='approved' AND fulfillment_status='failed'")
          .bind(randomId(),ref,oid),
        env.DB.prepare("UPDATE wallets SET balance_satang=balance_satang+(SELECT amount_satang FROM wallet_transactions WHERE reference=?),updated_at=datetime('now') WHERE user_id=? AND changes()=1")
          .bind(ref,o.user_id)
      ]);
      if(!result[0].meta.changes) throw new HttpError("ออเดอร์นี้ได้รับเครดิตคืนแล้ว หรือไม่เข้าเงื่อนไข",409);
      await audit(env,admin.id,"order.refund","order",oid);
      return json({success:true,refunded_satang:o.total_satang});
    }
    if (path==="/api/admin/integrations/24term/products/detail" && method==="GET") {
      if (!env["TERM24_API_KEY"]) throw new HttpError("ยังไม่ได้ตั้งค่า 24Term API Key",503);
      const productCode=String(url.searchParams.get("product_code")||"").trim();
      if(!productCode || productCode.length>40 || !/^[A-Za-z0-9_-]+$/.test(productCode)) throw new HttpError("รหัสเกมจากผู้ให้บริการไม่ถูกต้อง");
      const res=await fetch("https://24term.in.th/api/v1/products/detail?product_code="+encodeURIComponent(productCode),{headers:{"X-API-Key":env["TERM24_API_KEY"]},signal:AbortSignal.timeout(12000)});
      let data={};try{data=await res.json()}catch{}
      if(!res.ok || data.success!==true || !data.data?.product || !Array.isArray(data.data.product_detail)){
        console.error("24term_product_detail_failed",res.status,data.code||"unknown");
        throw new HttpError("ไม่สามารถดึงแพ็กเกจของเกมนี้จากผู้ให้บริการได้",502);
      }
      return json({success:true,product:{product_code:String(data.data.product.product_code),name:data.data.product.name,image:data.data.product.image||"",description:data.data.product.description||""},packages:data.data.product_detail.map(p=>({package_id:String(p.package_id),name:p.name,price:Number(p.price)}))});
    }
    if (path==="/api/admin/integrations/24term/products" && method==="GET") {
      if (!env["TERM24_API_KEY"]) throw new HttpError("ยังไม่ได้ตั้งค่า 24Term API Key",503);
      const res=await fetch("https://24term.in.th/api/v1/products",{headers:{"X-API-Key":env["TERM24_API_KEY"]},signal:AbortSignal.timeout(12000)});
      let data={}; try { data=await res.json(); } catch {}
      if (!res.ok || data.success!==true || !Array.isArray(data.data)) { console.error("24term_products_failed",res.status); throw new HttpError("ไม่สามารถดึงรายการเกมจากผู้ให้บริการได้",502); }
      return json({success:true,products:data.data.map(p=>({product_code:String(p.product_code),name:p.name,description:p.description||"",image:p.image||"",min_price:p.min_price||0,popular:!!p.popular}))});
    }
  }
  return json({success:false,message:"ไม่พบรายการที่ต้องการ"},404);
}

export default {
  async scheduled(controller,env,ctx) {
    if(!env["TERM24_API_KEY"]) return;
    ctx.waitUntil((async()=>{
      const rows=await env.DB.prepare("SELECT id,provider_order_id FROM orders WHERE provider='24term' AND payment_status='approved' AND fulfillment_status='processing' AND provider_order_id IS NOT NULL AND updated_at<datetime('now','-1 minute') ORDER BY updated_at ASC LIMIT 30").all();
      for(const order of (rows.results||[])){
        try{
          const response=await fetch("https://24term.in.th/api/v1/order/"+encodeURIComponent(order.provider_order_id),{
            headers:{"X-API-Key":env["TERM24_API_KEY"]},
            signal:AbortSignal.timeout(10000)
          });
          const data=await response.json();
          if(!response.ok||data.success!==true) throw new Error("provider_status_unavailable");
          const status=String(data.data?.order?.status||"").toLowerCase();
          const done=status==="success"||status==="completed";
          const failed=status==="canceled"||status==="cancelled"||status==="failed";
          if(done||failed){
            const changed=await env.DB.prepare("UPDATE orders SET fulfillment_status=?,order_status=?,completed_at=CASE WHEN ?='completed' THEN datetime('now') ELSE completed_at END,admin_note=?,updated_at=datetime('now') WHERE id=? AND fulfillment_status='processing'")
              .bind(done?"completed":"failed",done?"completed":"failed",done?"completed":"", "24Term status: "+status,order.id).run();
            if(changed.meta.changes){
              let refund=null;if(failed)refund=await issueRefund(env,order.id,ctx);
              const customer=await env.DB.prepare("SELECT user_id,order_no,game_name_snapshot FROM orders WHERE id=?").bind(order.id).first();
              if(done||(failed&&!refund?.refunded))await createAdminAlert(env,ctx,{type:done?"order_completed":"order_failed",title:done?"ออเดอร์เติมเกมสำเร็จแล้ว":"ออเดอร์เติมเกมไม่สำเร็จ",message:"เลขออเดอร์ "+(customer?.order_no||order.id)+" · "+(customer?.game_name_snapshot||"เกม")+" · "+(done?"ดำเนินการสำเร็จแล้ว":"ไม่สามารถดำเนินการได้"),entity_type:"order",entity_id:order.id,link_url:"/admin"});
              if(customer&&done)await notifyOrderReviewReady(env,order.id,ctx);else if(customer)createUserNotification(env,customer.user_id,{title:"การเติมเกมไม่สำเร็จ",message:"คำสั่งซื้อ "+customer.order_no+" · "+customer.game_name_snapshot+" ไม่สามารถดำเนินการได้"+(refund?.refunded?" และระบบคืนเครดิตแล้ว":""),link_url:"/orders",category:"fulfillment"},ctx,{push:true,email:true});
            }
          }else{
            await env.DB.prepare("UPDATE orders SET admin_note=?,updated_at=datetime('now') WHERE id=? AND fulfillment_status='processing'")
              .bind("24Term status: "+(status||"pending"),order.id).run();
          }
        }catch(error){
          console.error("creamyu_24term_poll_failed",order.id);
          await env.DB.prepare("UPDATE orders SET admin_note='ยังตรวจสอบสถานะจากผู้ให้บริการไม่ได้ ระบบจะลองตรวจอีกครั้ง',updated_at=datetime('now') WHERE id=? AND fulfillment_status='processing'").bind(order.id).run();
        }
      }
    })());
  },
  async fetch(request, env, ctx) {
    try {
      const url = new URL(request.url);

      if (url.pathname === "/app-icons/creamyu-notification-badge.png" && ["GET","HEAD"].includes(request.method)) {
        const bytes=Uint8Array.from(atob(NOTIFICATION_BADGE_PNG_BASE64),c=>c.charCodeAt(0));
        const headers={"content-type":"image/png","cache-control":"public, max-age=31536000, immutable","x-content-type-options":"nosniff"};
        return new Response(request.method==="HEAD"?null:bytes,{headers});
      }
      if (url.pathname === "/manifest.webmanifest" && ["GET","HEAD"].includes(request.method)) {
        const manifest={id:"/",name:"CREAMYU — Game Top Up",short_name:"CREAMYU",description:"เติมเกมง่าย ๆ ในสไตล์ที่เป็นคุณ",start_url:"/",scope:"/",display:"standalone",orientation:"portrait-primary",background_color:"#fff7fc",theme_color:"#fff7fc",icons:[{src:"/app-icons/creamyu-512.jpg?v=5",sizes:"512x512",type:"image/jpeg",purpose:"any maskable"},{src:"/app-icons/creamyu-192.jpg?v=5",sizes:"192x192",type:"image/jpeg",purpose:"any"},{src:"/app-icons/creamyu-notification-badge.png?v=1",sizes:"96x96",type:"image/png",purpose:"monochrome"}]};
        return new Response(request.method==="HEAD"?null:JSON.stringify(manifest),{headers:{"content-type":"application/manifest+json; charset=utf-8","cache-control":"no-cache","x-content-type-options":"nosniff"}});
      }
      if (url.pathname === "/sw.js" && ["GET","HEAD"].includes(request.method)) {
        return new Response(request.method==="HEAD"?null:SW_SOURCE,{headers:{"content-type":"application/javascript; charset=utf-8","cache-control":"no-cache","service-worker-allowed":"/","x-content-type-options":"nosniff"}});
      }
      if (url.pathname === "/tiktokfjfETOJJLuWukzRkdpNTyQyJWfiqXa11.txt" && (request.method === "GET" || request.method === "HEAD")) {
        const verification = "tiktok-developers-site-verification=fjfETOJJLuWukzRkdpNTyQyJWfiqXa11";
        return new Response(request.method === "HEAD" ? null : verification, {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=300",
            "x-content-type-options": "nosniff"
          }
        });
      }
      if(url.pathname==="/admin/create-admin"&&["GET","HEAD"].includes(request.method))return Response.redirect(new URL("/admin",request.url),302);
      if(url.pathname==="/admin/brand-logo"&&["GET","HEAD"].includes(request.method)){
        const headers={"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"strict-origin-when-cross-origin","content-security-policy":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; connect-src 'self'; base-uri 'self'; form-action 'self'"};
        return new Response(request.method==="HEAD"?null:brandLogoUploadPage(),{headers});
      }
      if(url.pathname==="/line-login"&&request.method==="GET")return Response.redirect(new URL("/line-login/",request.url),308);
      if(url.pathname==="/line-login/"&&["GET","HEAD"].includes(request.method)){
        if(!env.LINE_LIFF_ID)return new Response("LINE Login ยังไม่ได้ตั้งค่า",{status:503,headers:{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"}});
        const headers={"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"strict-origin-when-cross-origin","content-security-policy":"default-src 'self'; script-src 'self' 'unsafe-inline' https://static.line-scdn.net; connect-src 'self' https://api.line.me https://access.line.me; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; base-uri 'self'; form-action 'self'"};
        return new Response(request.method==="HEAD"?null:lineLiffLoginPage(env.LINE_LIFF_ID),{headers});
      }
      if(url.pathname==="/auth/provider/callback" && ["GET","POST"].includes(request.method))return await oauthCallback(request,env);
      if(url.pathname.startsWith("/api/"))return await api(request,env,ctx);


      if(url.pathname==="/brand/creamyu-logo.jpg"&&["GET","HEAD"].includes(request.method)){
        const object=await env.ASSETS.get("brand/creamyu-logo.jpg")||await env.ASSETS.get("app-icons/creamyu-192.jpg");
        if(!object)return new Response("Not Found",{status:404});
        const headers=new Headers();object.writeHttpMetadata(headers);headers.set("content-type","image/jpeg");headers.set("cache-control","public, max-age=300");headers.set("x-content-type-options","nosniff");
        return new Response(request.method==="HEAD"?null:object.body,{headers});
      }
      const appIconAssets={"/app-icons/creamyu-192.jpg":"app-icons/creamyu-192.jpg","/app-icons/creamyu-512.jpg":"app-icons/creamyu-512.jpg","/app-icons/creamyu-180.jpg":"app-icons/creamyu-180.jpg","/app-icons/creamyu-32.jpg":"app-icons/creamyu-32.jpg"};
      if(appIconAssets[url.pathname]&&["GET","HEAD"].includes(request.method)){
        const [icon,brand]=await Promise.all([env.ASSETS.get(appIconAssets[url.pathname]),env.ASSETS.get("brand/creamyu-logo.jpg")]);const object=icon||brand;if(!object)return new Response("Not Found",{status:404});
        const headers=new Headers();object.writeHttpMetadata(headers);headers.set("content-type","image/jpeg");headers.set("cache-control","public, max-age=300");headers.set("x-content-type-options","nosniff");
        return new Response(request.method==="HEAD"?null:object.body,{headers});
      }
      const appIcons={"/app-icon-192.jpg":"brand/creamyu-logo.jpg","/app-icon-96.png":"brand/creamyu-logo.jpg"};
      if(appIcons[url.pathname]&&["GET","HEAD"].includes(request.method)){
        const brand=await env.ASSETS.get("brand/creamyu-logo.jpg");
        const object=brand||await env.ASSETS.get(url.pathname.endsWith(".jpg")?"app-icons/creamyu-192.jpg":"app-icons/creamyu-96.png");if(!object)return new Response("Not Found",{status:404});
        const headers=new Headers();object.writeHttpMetadata(headers);headers.set("content-type",brand?"image/jpeg":(url.pathname.endsWith(".jpg")?"image/jpeg":"image/png"));headers.set("cache-control","public, max-age=300");headers.set("x-content-type-options","nosniff");
        return new Response(request.method==="HEAD"?null:object.body,{headers});
      }

      if (url.pathname.startsWith("/media/")) {
        const id=decodeURIComponent(url.pathname.slice("/media/".length));
        if(!/^[0-9a-f-]{36}$/i.test(id))return new Response("Not Found",{status:404});
        const prefix="images/"+id+".",listed=await env.ASSETS.list({prefix,limit:1}),key=listed.objects?.[0]?.key;
        if(!key)return new Response("Not Found",{status:404});
        const object=await env.ASSETS.get(key);if(!object)return new Response("Not Found",{status:404});
        const headers=new Headers();object.writeHttpMetadata(headers);headers.set("cache-control","public, max-age=31536000, immutable");headers.set("x-content-type-options","nosniff");
        return new Response(request.method==="HEAD"?null:object.body,{headers});
      }

      if (request.method!=="GET" && request.method!=="HEAD") return new Response("Method Not Allowed",{status:405});
      const headers={
        "content-type":"text/html; charset=utf-8",
        "cache-control":"no-store",
        "x-content-type-options":"nosniff",
        "referrer-policy":"strict-origin-when-cross-origin",
        "permissions-policy":"camera=(), microphone=(), geolocation=()",
        "content-security-policy":"default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com; font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com; script-src 'self' 'unsafe-inline' https://accounts.google.com https://cdnjs.cloudflare.com https://cdn.jsdelivr.net https://connect.facebook.net; connect-src 'self' https://accounts.google.com https://oauth2.googleapis.com https://cdn.jsdelivr.net https://graph.facebook.com https://www.facebook.com; worker-src 'self' blob: https://cdn.jsdelivr.net; frame-src 'self' https://accounts.google.com https://www.facebook.com https://web.facebook.com https://m.facebook.com; base-uri 'self'; form-action 'self'"
      };
      return new Response(request.method==="HEAD"?null:APP_HTML,{headers});
    } catch (e) {
      if (e instanceof HttpError) return json({success:false,message:e.message},e.status);
      console.error("creamyu_error",e && e.message ? e.message : "unknown");
      return json({success:false,message:"เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง"},500);
    }
  }
};
