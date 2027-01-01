const catalog = {
  "موبایل": {"برندها":["سامسونگ","شیائومی","آیفون","هانر","نوکیا","داریا","غیره"],"زیرشاخه":["موبایل استوک"]},
  "گیمینگ": {"کنسول":["پلی‌استیشن","ایکس‌باکس","نینتندو","غیره"],"لوازم جانبی":{"دسته بازی":["پلی‌استیشن ۴","پلی‌استیشن ۵","ایکس‌باکس","دسته بازی کامپیوتر","دسته بازی موبایل"],"کیف کنسول بازی":["پلی‌استیشن ۴","پلی‌استیشن ۵","ایکس‌باکس","غیره"],"محافظ دسته بازی":["پلی‌استیشن ۴","پلی‌استیشن ۵","ایکس‌باکس","غیره"],"سایر":["روکش آنالوگ","دیسک بازی","سیستم اسمبل‌شده گیمینگ","نرم‌افزار","ماگ گیمینگ","کوسن گیمینگ","برچسب کنسول و دسته بازی","متفرقه"]}},
  "صوتی و تصویری":["اسپیکر","ایرپاد","هدست","هندزفری","غیره"],
  "لوازم جانبی موبایل":["گلس ضد ضربه","قاب موبایل","کابل شارژ","تبدیل‌ها","کله شارژ","پاوربانک","شارژر فندکی","اکسسوری","غیره"],
  "وسایل برقی":["سه‌راهی برقی","پاوربانک","تبدیل ۳ به ۲","غیره"]
};
const icons={"موبایل":"▣","گیمینگ":"⌘","صوتی و تصویری":"♫","لوازم جانبی موبایل":"◉","وسایل برقی":"ϟ"};
const categoryCards=document.getElementById("categoryCards");
const browseState=document.getElementById("browseState");
const searchInput=document.getElementById("searchInput");
function renderTree(obj){return Object.entries(obj).map(([key,val])=>{if(Array.isArray(val))return `<details><summary>${key}</summary>${val.map(x=>`<a href="#category-showcase" data-category="${x}">${x}</a>`).join("")}</details>`;if(typeof val==="object")return `<details><summary>${key}</summary>${renderTree(val)}</details>`;return `<a href="#category-showcase" data-category="${key}">${key}</a>`;}).join("");}
document.getElementById("mobileMenuList").innerHTML=renderTree(catalog["موبایل"]);
document.getElementById("gamingMenuList").innerHTML=renderTree(catalog["گیمینگ"]);
document.getElementById("avMenuList").innerHTML=renderTree(catalog["صوتی و تصویری"]);
document.getElementById("mobileAccessoriesMenu").innerHTML=renderTree(catalog["لوازم جانبی موبایل"]);
document.getElementById("electricMenu").innerHTML=renderTree(catalog["وسایل برقی"]);
const cats=Object.keys(catalog);
categoryCards.innerHTML=cats.map(c=>`<button class="category-card" type="button" data-main-category="${c}"><span class="category-icon">${icons[c]}</span><strong>${c}</strong><small>مشاهده زیرشاخه‌ها و محصولات ←</small></button>`).join("");
function flatten(value, result=[]){if(Array.isArray(value)){result.push(...value);return result;}if(value&&typeof value==="object"){for(const [key,child] of Object.entries(value)){result.push(key);flatten(child,result);}}return result;}
function showCategory(category, parent=""){const root=parent||cats.find(c=>c===category)||cats.find(c=>flatten(catalog[c],[]).includes(category))||"دسته‌بندی";const items=parent?flatten(catalog[parent],[]):flatten(catalog[root],[]);const matches=items.filter(x=>x===category||x.startsWith(category));browseState.innerHTML=`<strong>${category}</strong><span>زیرشاخه‌های مرتبط: ${(matches.length?matches:[category]).join("، ")}</span><small>هنوز محصولی در این دسته ثبت نشده است؛ در مرحله بعد کاتالوگ و موجودی کالاها را اضافه می‌کنیم.</small>`;browseState.scrollIntoView({behavior:"smooth",block:"nearest"});}
categoryCards.addEventListener("click",e=>{const b=e.target.closest("[data-main-category]");if(b)showCategory(b.dataset.mainCategory,b.dataset.mainCategory);});
document.addEventListener("click",e=>{const a=e.target.closest("[data-category]");if(!a)return;showCategory(a.dataset.category);});
const platforms=[
  {name:"بازی‌های پلی‌استیشن ۲",short:"PS2",kind:"ps2",desc:"نسل کلاسیک پلی‌استیشن"},
  {name:"بازی‌های پلی‌استیشن ۴",short:"PS4",kind:"ps4",desc:"آرشیو بازی‌های PS4"},
  {name:"بازی‌های پلی‌استیشن ۵",short:"PS5",kind:"ps5",desc:"بازی‌های نسل جدید"},
  {name:"بازی‌های ایکس‌باکس",short:"XBOX",kind:"xbox",desc:"Xbox و سری‌های آن"},
  {name:"بازی‌های کامپیوتری",short:"PC",kind:"pc",desc:"بازی‌های ویندوز و کامپیوتر"},
  {name:"بازی‌های موبایلی",short:"MOBILE",kind:"mobile",desc:"بازی‌های اندروید و موبایل"}
];
const tabs=document.getElementById("gameTabs");
tabs.innerHTML=platforms.map((p,i)=>`<button class="game-platform-card ${i===0?"active":""}" type="button" data-platform="${p.name}" aria-pressed="${i===0}"><span class="platform-art ${p.kind}"><b>${p.short}</b><i></i></span><strong>${p.name}</strong><small>${p.desc}</small></button>`).join("");
tabs.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;tabs.querySelectorAll("button").forEach(x=>{const active=x===b;x.classList.toggle("active",active);x.setAttribute("aria-pressed",String(active));});document.querySelector("#gameEmpty h3").textContent=`${b.dataset.platform}؛ فهرست به‌زودی تکمیل می‌شود`;});
document.querySelectorAll(".nav-trigger").forEach(b=>b.addEventListener("click",()=>{const item=b.parentElement;document.querySelectorAll(".nav-item").forEach(x=>{if(x!==item)x.classList.remove("open")});item.classList.toggle("open")}));
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("navInner").classList.toggle("show"));
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();const q=searchInput.value.trim();if(!q)return;const found=cats.flatMap(c=>[c,...flatten(catalog[c],[]).map(x=>x)]).filter(x=>x.toLocaleLowerCase("fa").includes(q.toLocaleLowerCase("fa")));if(found.length){showCategory(found[0]);browseState.insertAdjacentHTML("beforeend",`<span>موارد منطبق با جستجوی شما: ${[...new Set(found)].slice(0,12).join("، ")}</span>`);}else{browseState.innerHTML=`<strong>نتیجه‌ای برای «${q.replace(/[&<>"']/g,"")}» پیدا نشد.</strong><span>فعلاً جستجو بین دسته‌بندی‌های ثبت‌شده انجام می‌شود؛ جستجوی محصولات بعد از ورود کالاها فعال خواهد شد.</span>`;}document.getElementById("category-showcase").scrollIntoView({behavior:"smooth"});});

