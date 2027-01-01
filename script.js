const catalog = {
  "موبایل": {"برندها":["سامسونگ","شیائومی","آیفون","هانر","نوکیا","داریا","غیره"],"زیرشاخه":["موبایل استوک"]},
  "گیمینگ": {"کنسول":["پلی‌استیشن","ایکس‌باکس","نینتندو","غیره"],"لوازم جانبی":{"دسته بازی":["پلی‌استیشن ۴","پلی‌استیشن ۵","ایکس‌باکس","دسته بازی کامپیوتر","دسته بازی موبایل"],"کیف کنسول بازی":["پلی‌استیشن ۴","پلی‌استیشن ۵","ایکس‌باکس","غیره"],"محافظ دسته بازی":["پلی‌استیشن ۴","پلی‌استیشن ۵","ایکس‌باکس","غیره"],"سایر":["روکش آنالوگ","دیسک بازی","سیستم اسمبل‌شده گیمینگ","نرم‌افزار","ماگ گیمینگ","کوسن گیمینگ","برچسب کنسول و دسته بازی","متفرقه"]}},
  "صوتی و تصویری":["اسپیکر","ایرپاد","هدست","هندزفری","غیره"],
  "لوازم جانبی موبایل":["گلس ضد ضربه","قاب موبایل","کابل شارژ","تبدیل‌ها","کله شارژ","پاوربانک","شارژر فندکی","اکسسوری","غیره"],
  "وسایل برقی":["سه‌راهی برقی","پاوربانک","تبدیل ۳ به ۲","غیره"]
};
const icons={"موبایل":"▣","گیمینگ":"⌘","صوتی و تصویری":"♫","لوازم جانبی موبایل":"◉","وسایل برقی":"ϟ"};
function renderTree(obj){return Object.entries(obj).map(([key,val])=>{if(Array.isArray(val))return `<details><summary>${key}</summary>${val.map(x=>`<a href="#category-showcase" data-category="${x}">${x}</a>`).join("")}</details>`;if(typeof val==="object")return `<details><summary>${key}</summary>${renderTree(val)}</details>`;return `<a href="#category-showcase">${key}</a>`;}).join("");}
document.getElementById("mobileMenuList").innerHTML=renderTree(catalog["موبایل"]);
document.getElementById("gamingMenuList").innerHTML=renderTree(catalog["گیمینگ"]);
document.getElementById("avMenuList").innerHTML=renderTree(catalog["صوتی و تصویری"]);
document.getElementById("mobileAccessoriesMenu").innerHTML=renderTree(catalog["لوازم جانبی موبایل"]);
document.getElementById("electricMenu").innerHTML=renderTree(catalog["وسایل برقی"]);
const cats=Object.keys(catalog);
document.getElementById("categoryCards").innerHTML=cats.map(c=>`<a class="category-card" href="#categories"><div class="category-icon">${icons[c]}</div><strong>${c}</strong><small>مشاهده زیرشاخه‌ها و محصولات ←</small></a>`).join("");
const platforms=["بازی‌های پلی‌استیشن ۲","بازی‌های پلی‌استیشن ۴","بازی‌های پلی‌استیشن ۵","بازی‌های ایکس‌باکس","بازی‌های کامپیوتری","بازی‌های موبایلی"];
const tabs=document.getElementById("gameTabs");
tabs.innerHTML=platforms.map((p,i)=>`<button class="game-tab ${i===0?"active":""}" data-platform="${p}">${p}</button>`).join("");
tabs.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;tabs.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));document.querySelector("#gameEmpty h3").textContent=`${b.dataset.platform}؛ به‌زودی`;});
document.querySelectorAll(".nav-trigger").forEach(b=>b.addEventListener("click",()=>{const item=b.parentElement;document.querySelectorAll(".nav-item").forEach(x=>{if(x!==item)x.classList.remove("open")});item.classList.toggle("open")}));
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("navInner").classList.toggle("show"));
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();const q=document.getElementById("searchInput").value.trim();if(q)alert(`جستجو برای «${q}» در نسخه نمایشی ثبت شد. پس از اتصال محصولات، نتایج اینجا نمایش داده می‌شوند.`);});
document.getElementById("hostButton").addEventListener("click",e=>{e.preventDefault();alert("در مرحله بعد، آدرس هاست اختصاصی PS4 به این دکمه متصل می‌شود.");});