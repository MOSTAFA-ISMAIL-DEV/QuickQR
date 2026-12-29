const translations = {
  en: {
    navGenerator:"Generator",navHow:"How it works",eyebrow:"FAST · SIMPLE · FREE",
    heroTitle:'Your link.<br><span>One quick scan.</span>',heroText:"Create clean, custom QR codes in seconds. No account, no fuss — just scan and go.",
    stepOne:"STEP 01",yourContent:"Your content",website:"Website",text:"Text",wifi:"Wi-Fi",email:"Email",
    destinationUrl:"Destination URL",urlHint:"Paste the full link you want people to visit.",yourText:"Your text",
    networkName:"Network name (SSID)",wifiPassword:"Password",security:"Security",emailAddress:"Email address",subject:"Subject",message:"Message",
    stepTwo:"STEP 02",customize:"Customize",qrColor:"QR color",background:"Background",size:"Size",generate:"Generate QR code",
    privacy:"Your content stays in your browser.",stepThree:"STEP 03",yourQr:"Your QR code",ready:"READY",
    previewPlaceholder:"Your QR code<br>will appear here",scanMe:"SCAN ME",waitingTitle:"Waiting for your content",waitingText:"Add a link or text, then hit generate.",
    downloadPng:"Download PNG",copyContent:"Copy content",simpleAs:"SIMPLE AS 1, 2, 3",howTitle:"Ready in three steps.",
    howOneTitle:"Add your content",howOneText:"Paste a website link, write a message, or choose another format.",
    howTwoTitle:"Make it yours",howTwoText:"Pick your colors and size to match your style.",
    howThreeTitle:"Download & share",howThreeText:"Save your QR code as a PNG and share it anywhere.",
    footer:"Made for quick connections. © 2026 QuickQR",backTop:"Back to top ↑",
    enterContent:"Please enter some content first.",invalidUrl:"Please enter a valid URL (including https://).",
    enterWifi:"Please enter a network name.",enterEmail:"Please enter a valid email address.",
    generated:"Your QR code is ready!",downloaded:"PNG downloaded successfully.",copied:"Content copied!",
    copyFailed:"Could not copy content.",libraryMissing:"QR library did not load. Check your internet connection.",
    logoLabel:"Center logo (optional)",removeLogo:"Remove logo",logoHint:"Upload an image to place it in the center of your QR code.",
    logoTooLarge:"Please choose an image smaller than 2 MB.",logoLoaded:"Logo added to your QR code.",
    historyTitle:"Recent QR codes",clearHistory:"Clear history",historyEmpty:"Your generated QR codes will appear here.",historyCleared:"History cleared.",saveHistory:"Save non-sensitive items in this browser"
  },
  ar: {
    navGenerator:"إنشاء QR",navHow:"طريقة الاستخدام",eyebrow:"سريع · بسيط · مجاني",
    heroTitle:'رابطك.<br><span>بمسحة واحدة.</span>',heroText:"أنشئ رمز QR مخصصًا في ثوانٍ. بدون حساب وبدون تعقيد — امسح وانطلق.",
    stepOne:"الخطوة 01",yourContent:"المحتوى",website:"موقع",text:"نص",wifi:"واي فاي",email:"بريد",
    destinationUrl:"رابط الموقع",urlHint:"الصق الرابط الكامل الذي تريد مشاركته.",yourText:"النص الخاص بك",
    networkName:"اسم الشبكة (SSID)",wifiPassword:"كلمة المرور",security:"نوع الحماية",emailAddress:"البريد الإلكتروني",subject:"الموضوع",message:"الرسالة",
    stepTwo:"الخطوة 02",customize:"التخصيص",qrColor:"لون الرمز",background:"لون الخلفية",size:"الحجم",generate:"إنشاء رمز QR",
    privacy:"محتواك يظل داخل متصفحك.",stepThree:"الخطوة 03",yourQr:"رمز QR الخاص بك",ready:"جاهز",
    previewPlaceholder:"سيظهر رمز QR<br>هنا",scanMe:"امسحني",waitingTitle:"في انتظار المحتوى",waitingText:"أضف رابطًا أو نصًا ثم اضغط إنشاء.",
    downloadPng:"تحميل PNG",copyContent:"نسخ المحتوى",simpleAs:"ببساطة في 3 خطوات",howTitle:"جاهز في ثلاث خطوات.",
    howOneTitle:"أضف المحتوى",howOneText:"الصق رابط موقع أو اكتب رسالة أو اختر نوعًا آخر.",
    howTwoTitle:"خصص الرمز",howTwoText:"اختر الألوان والحجم بما يناسب ذوقك.",
    howThreeTitle:"حمّل وشارك",howThreeText:"احفظ رمز QR بصيغة PNG وشاركه في أي مكان.",
    footer:"صُنع لربط أسرع. © 2026 QuickQR",backTop:"العودة للأعلى ↑",
    enterContent:"من فضلك أدخل محتوى أولاً.",invalidUrl:"أدخل رابطًا صحيحًا يبدأ بـ https://.",
    enterWifi:"من فضلك أدخل اسم الشبكة.",enterEmail:"أدخل بريدًا إلكترونيًا صحيحًا.",
    generated:"رمز QR جاهز!",downloaded:"تم تحميل الصورة بنجاح.",copied:"تم نسخ المحتوى!",
    copyFailed:"تعذر نسخ المحتوى.",libraryMissing:"مكتبة QR لم تعمل. تحقق من اتصال الإنترنت.",
    logoLabel:"شعار في المنتصف (اختياري)",removeLogo:"إزالة الشعار",logoHint:"ارفع صورة لوضعها في منتصف رمز QR.",
    logoTooLarge:"اختر صورة حجمها أقل من 2 ميجابايت.",logoLoaded:"تمت إضافة الشعار إلى رمز QR.",
    historyTitle:"أحدث رموز QR",clearHistory:"مسح السجل",historyEmpty:"ستظهر رموز QR التي أنشأتها هنا.",historyCleared:"تم مسح السجل.",saveHistory:"احفظ العناصر غير الحساسة في هذا المتصفح"
  }
};

let language = "en";
let currentType = "url";
let currentContent = "";
let generated = false;
let logoDataUrl = "";
let historyEnabled = false;
const HISTORY_KEY = "quickqr-history-v1";
const $ = id => document.getElementById(id);

// The overlay is also composited into the downloaded PNG.
const logoOverlay = document.createElement("img");
logoOverlay.className = "qr-logo-overlay";
logoOverlay.alt = "QR center logo";
$("qrcode").parentElement.appendChild(logoOverlay);

function t(key){ return translations[language][key] || key; }
function setLanguage(next){
  language = next;
  document.body.classList.toggle("rtl", language === "ar");
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if(translations[language][key]) el.innerHTML = translations[language][key];
  });
  $("languageBtn").textContent = language === "en" ? "عربي" : "English";
  if($("historyList")) renderHistory();
}
$("languageBtn").addEventListener("click", () => setLanguage(language === "en" ? "ar" : "en"));

document.querySelectorAll(".type-tab").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".type-tab").forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");
    currentType = button.dataset.type;
    ["url","text","wifi","email"].forEach(type => $(type+"Fields").classList.toggle("hidden", type !== currentType));
  });
});

function getContent(){
  if(currentType === "url"){
    const value = $("contentInput").value.trim();
    if(!value) throw new Error(t("enterContent"));
    try { const url = new URL(value); if(!["http:","https:"].includes(url.protocol)) throw 0; }
    catch { throw new Error(t("invalidUrl")); }
    return value;
  }
  if(currentType === "text"){
    const value = $("textInput").value.trim();
    if(!value) throw new Error(t("enterContent"));
    return value;
  }
  if(currentType === "wifi"){
    const ssid = $("wifiName").value.trim();
    if(!ssid) throw new Error(t("enterWifi"));
    const security = $("wifiSecurity").value;
    const password = $("wifiPassword").value;
    const esc = value => value.replace(/([\\;,:"])/g,"\\$1");
    return `WIFI:T:${security};S:${esc(ssid)};P:${security === "nopass" ? "" : esc(password)};;`;
  }
  const address = $("emailAddress").value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) throw new Error(t("enterEmail"));
  const subject = encodeURIComponent($("emailSubject").value.trim());
  const body = encodeURIComponent($("emailBody").value.trim());
  return `mailto:${address}?subject=${subject}&body=${body}`;
}

function renderQR(content){
  if(typeof QRCode === "undefined") throw new Error(t("libraryMissing"));
  const size = Number($("qrSize").value);
  $("qrcode").innerHTML = "";
  $("qrcode").style.display = "block";
  $("qrPlaceholder").style.display = "none";
  try {
    new QRCode($("qrcode"), {
      text: content, width: size, height: size,
      colorDark: $("qrColor").value, colorLight: $("bgColor").value,
      correctLevel: QRCode.CorrectLevel.H
    });
  } catch (error) {
    $("qrcode").innerHTML = "";
    $("qrcode").style.display = "none";
    $("qrPlaceholder").style.display = "flex";
    throw new Error(language === "ar" ? "تعذر إنشاء الرمز. جرّب محتوى أقصر أو ألوانًا مختلفة." : "Could not generate this QR code. Try shorter content or different colors.");
  }
  $("qrcode").dataset.size = size;
  logoOverlay.style.width = `${Math.round(size * 0.19)}px`;
  logoOverlay.style.height = `${Math.round(size * 0.19)}px`;
  logoOverlay.style.display = logoDataUrl ? "block" : "none";
  $("qrInfoTitle").textContent = t("generated");
  $("qrInfoText").textContent = content.length > 58 ? content.slice(0,55)+"..." : content;
  $("downloadBtn").disabled = false;
  $("copyBtn").disabled = false;
  generated = true;
  if(historyEnabled && currentType !== "wifi") addHistory(content, currentType);
}


function loadHistory(){
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"); }
  catch { return []; }
}
function saveHistory(items){
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0,8))); }
  catch { showToast(language === "ar" ? "تعذر حفظ السجل في المتصفح." : "Browser storage is unavailable.", true); }
}
function addHistory(content, type){
  const items = loadHistory();
  items.unshift({content, type, date: new Date().toLocaleString(language === "ar" ? "ar-EG" : "en-US")});
  saveHistory(items.filter((item, index) => items.findIndex(x => x.content === item.content) === index));
  renderHistory();
}
function renderHistory(){
  const list = $("historyList");
  if(!list) return;
  const items = loadHistory().filter(item => item && item.type !== "wifi");
  list.innerHTML = "";
  if(!items.length){
    const empty = document.createElement("p");
    empty.className = "history-empty";
    empty.textContent = t("historyEmpty");
    list.appendChild(empty);
    return;
  }
  items.slice(0,8).forEach(item => {
    const row = document.createElement("div");
    row.className = "history-item";
    const icon = document.createElement("span");
    icon.className = "history-type";
    icon.textContent = ({url:"↗",text:"T",wifi:"⌁",email:"@"})[item.type] || "•";
    const details = document.createElement("div");
    details.className = "history-content";
    const title = document.createElement("strong");
    title.textContent = item.content;
    const date = document.createElement("small");
    date.textContent = item.date || "";
    details.append(title,date);
    const use = document.createElement("button");
    use.type = "button";
    use.textContent = language === "ar" ? "إنشاء" : "Use";
    use.addEventListener("click", () => {
      currentContent = item.content;
      currentType = item.type;
      document.querySelectorAll(".type-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.type === item.type));
      ["url","text","wifi","email"].forEach(type => $(type+"Fields").classList.toggle("hidden", type !== item.type));
      if(item.type === "url") $("contentInput").value = item.content;
      else if(item.type === "text") $("textInput").value = item.content;
      else {
        showToast(language === "ar" ? "هذا النوع محفوظ كسجل نصي؛ يمكنك إدخال بياناته مرة أخرى." : "This saved item is a text record; re-enter its fields to edit it.", true);
        return;
      }
      renderQR(item.content);
      showToast(t("generated"));
    });
    row.append(icon,details,use);
    list.appendChild(row);
  });
}
if($("clearHistoryBtn")) $("clearHistoryBtn").addEventListener("click", () => {
  localStorage.removeItem(HISTORY_KEY);
  renderHistory();
  showToast(t("historyCleared"));
});
if($("logoInput")) $("logoInput").addEventListener("change", event => {
  const file = event.target.files && event.target.files[0];
  if(!file) return;
  if(!["image/png","image/jpeg","image/webp"].includes(file.type) || file.size > 2 * 1024 * 1024){
    event.target.value = "";
    showToast(t("logoTooLarge"), true);
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    logoDataUrl = String(reader.result || "");
    logoOverlay.src = logoDataUrl;
    logoOverlay.style.display = "block";
    if(generated) renderQR(currentContent);
    showToast(t("logoLoaded"));
  };
  reader.readAsDataURL(file);
});
if($("removeLogoBtn")) $("removeLogoBtn").addEventListener("click", () => {
  logoDataUrl = "";
  $("logoInput").value = "";
  logoOverlay.removeAttribute("src");
  logoOverlay.style.display = "none";
  if(generated) renderQR(currentContent);
});

$("qrForm").addEventListener("submit", event => {
  event.preventDefault();
  try{
    currentContent = getContent();
    renderQR(currentContent);
    showToast(t("generated"));
  }catch(error){ showToast(error.message, true); }
});

function showToast(message, error=false){
  $("toast").textContent = message;
  $("toast").style.color = error ? "#ff9c83" : "var(--green)";
}
$("qrSize").addEventListener("input", () => {
  $("sizeValue").textContent = `${$("qrSize").value} × ${$("qrSize").value}`;
});
["qrColor","bgColor"].forEach(id => {
  $(id).addEventListener("input", () => {
    $(id+"Value").textContent = $(id).value.toUpperCase();
  });
});

function getQRCanvas(){
  const canvas = $("qrcode").querySelector("canvas");
  if(canvas) return canvas;
  const img = $("qrcode").querySelector("img");
  if(!img) return null;
  const canvasCopy = document.createElement("canvas");
  canvasCopy.width = img.naturalWidth || Number($("qrSize").value);
  canvasCopy.height = img.naturalHeight || Number($("qrSize").value);
  canvasCopy.getContext("2d").drawImage(img,0,0);
  return canvasCopy;
}
async function getDownloadCanvas(){
  const source = getQRCanvas();
  if(!source) return null;
  const output = document.createElement("canvas");
  output.width = source.width;
  output.height = source.height;
  const ctx = output.getContext("2d");
  ctx.drawImage(source, 0, 0);
  if(logoDataUrl){
    const logo = new Image();
    logo.src = logoDataUrl;
    await new Promise((resolve, reject) => { logo.onload = resolve; logo.onerror = reject; });
    const box = Math.round(output.width * 0.19);
    const x = (output.width - box) / 2;
    const y = (output.height - box) / 2;
    ctx.fillStyle = $("bgColor").value;
    ctx.beginPath();
    ctx.roundRect(x - 5, y - 5, box + 10, box + 10, 9);
    ctx.fill();
    ctx.drawImage(logo, x, y, box, box);
  }
  return output;
}
$("downloadBtn").addEventListener("click", async () => {
  const canvas = await getDownloadCanvas();
  if(!canvas){ showToast(t("libraryMissing"), true); return; }
  const link = document.createElement("a");
  link.download = "quickqr-code.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast(t("downloaded"));
});
$("copyBtn").addEventListener("click", async () => {
  try{
    await navigator.clipboard.writeText(currentContent);
    showToast(t("copied"));
  }catch{
    showToast(t("copyFailed"), true);
  }
});
// Privacy-first history: opt in, and never persist Wi-Fi credentials.
$("saveHistory").addEventListener("change", event => {
  historyEnabled = event.target.checked;
  if(!historyEnabled) {
    try { localStorage.removeItem(HISTORY_KEY); } catch {}
    renderHistory();
    showToast(language === "ar" ? "تم إيقاف السجل ومسح البيانات المحفوظة." : "History disabled and saved entries cleared.");
  } else {
    showToast(language === "ar" ? "سيتم حفظ العناصر غير الحساسة فقط." : "Only non-sensitive items will be saved.");
    if(generated && currentType !== "wifi") addHistory(currentContent,currentType);
  }
});
$("wifiSecurity").addEventListener("change", () => {
  const noPassword = $("wifiSecurity").value === "nopass";
  $("wifiPassword").disabled = noPassword;
  $("togglePassword").disabled = noPassword;
  if(noPassword) $("wifiPassword").value = "";
});
$("togglePassword").addEventListener("click", () => {
  const field = $("wifiPassword");
  const visible = field.type === "password";
  field.type = visible ? "text" : "password";
  $("togglePassword").textContent = visible ? (language === "ar" ? "إخفاء" : "Hide") : (language === "ar" ? "إظهار" : "Show");
  $("togglePassword").setAttribute("aria-label", visible ? "Hide password" : "Show password");
});
["qrSize","qrColor","bgColor"].forEach(id => $(id).addEventListener("change", () => {
  if(generated) {
    try { renderQR(currentContent); } catch(error) { showToast(error.message,true); }
  }
}));
$("logoInput").addEventListener("change", event => {
  const file = event.target.files && event.target.files[0];
  if(!file) return;
  if(!["image/png","image/jpeg","image/webp"].includes(file.type) || file.size > 2*1024*1024) {
    event.target.value = "";
    showToast(language === "ar" ? "استخدم PNG أو JPG أو WEBP بحجم أقل من 2MB." : "Use a PNG, JPG or WEBP image under 2 MB.", true);
    return;
  }
});
setLanguage("en");
renderHistory();

const configuredGithub = window.QUICKQR_CONFIG && window.QUICKQR_CONFIG.githubUrl;
if(configuredGithub && /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/?$/.test(configuredGithub) && configuredGithub !== "https://github.com/") {
  $("githubLink").href = configuredGithub;
}
