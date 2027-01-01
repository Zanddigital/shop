const catalog = {
  "موبایل": {"برندها":["سامسونگ","شیائومی","آیفون","هانر","نوکیا","داریا","غیره"],"زیرشاخه":["موبایل استوک"]},
  "گیمینگ": {"کنسول":["پلی‌استیشن","ایکس‌باکس","نینتندو","غیره"],"لوازم جانبی":{"دسته بازی":["پلی‌استیشن ۴","پلی‌استیشن ۵","ایکس‌باکس","دسته بازی کامپیوتر","دسته بازی موبایل"],"پایه شارژ کنسول":["استند فن و شارژر PS5 دابی TP5-0593","پایه شارژ دسته PS4 دابی DOBE TP4-002"],"کیف کنسول بازی":["پلی‌استیشن ۴","پلی‌استیشن ۵","ایکس‌باکس","غیره"],"محافظ دسته بازی":["پلی‌استیشن ۴","پلی‌استیشن ۵","ایکس‌باکس","غیره"],"سایر":["روکش آنالوگ","دیسک بازی","سیستم اسمبل‌شده گیمینگ","نرم‌افزار","ماگ گیمینگ","کوسن گیمینگ","برچسب کنسول و دسته بازی","متفرقه"]}},
  "صوتی و تصویری":["اسپیکر","ایرپاد","هدست","هندزفری","غیره"],
  "لوازم جانبی موبایل":["گلس ضد ضربه","قاب موبایل","کابل شارژ","تبدیل‌ها","کله شارژ","پاوربانک","شارژر فندکی","اکسسوری","غیره"],
  "وسایل برقی":["سه‌راهی برقی","پاوربانک","تبدیل ۳ به ۲","غیره"]
};
const icons={"موبایل":"▣","گیمینگ":"⌘","صوتی و تصویری":"♫","لوازم جانبی موبایل":"◉","وسایل برقی":"ϟ"};
const categoryCards=document.getElementById("categoryCards");
const browseState=document.getElementById("browseState");
const searchInput=document.getElementById("searchInput");
function renderTree(obj){if(Array.isArray(obj)){const symbols={"سامسونگ":"▣","شیائومی":"◉","آیفون":"▰","هانر":"✦","نوکیا":"▣","موبایل استوک":"▣","اسپیکر":"♫","ایرپاد":"◖","هدست":"◉","هندزفری":"♪","سه‌راهی برقی":"ϟ","پاوربانک":"▰","تبدیل ۳ به ۲":"⌁","گلس ضد ضربه":"◇","قاب موبایل":"▣","کابل شارژ":"⌁","تبدیل‌ها":"↔","کله شارژ":"ϟ","شارژر فندکی":"⚡","اکسسوری":"✧"};return "<div class=\"dropdown-category-grid\">"+obj.map(x=>"<button class=\"dropdown-category-tile\" type=\"button\" data-category=\""+x+"\"><span>"+(symbols[x]||"◈")+"</span><strong>"+x+"</strong><b>←</b></button>").join("")+"</div>";}return Object.entries(obj).map(function(entry){const key=entry[0],val=entry[1];if(Array.isArray(val))return "<details><summary>"+key+"</summary>"+renderTree(val)+"</details>";if(val&&typeof val==="object")return "<details><summary>"+key+"</summary>"+renderTree(val)+"</details>";return "<button type=\"button\" data-category=\""+key+"\">"+key+"</button>";}).join("");}
document.getElementById("mobileMenuList").innerHTML=renderTree(catalog["موبایل"]);
document.getElementById("gamingMenuList").innerHTML=renderTree(catalog["گیمینگ"]);
document.getElementById("avMenuList").innerHTML=renderTree(catalog["صوتی و تصویری"]);
document.getElementById("mobileAccessoriesMenu").innerHTML=renderTree(catalog["لوازم جانبی موبایل"]);
document.getElementById("electricMenu").innerHTML=renderTree(catalog["وسایل برقی"]);
const cats=Object.keys(catalog);
categoryCards.innerHTML=cats.map(c=>"<button class=\"category-card\" type=\"button\" data-main-category=\""+c+"\"><span class=\"category-icon\">"+icons[c]+"</span><strong>"+c+"</strong><small>مشاهده زیرشاخه‌ها و محصولات ←</small></button>").join("");
function findCategoryNode(target,obj){obj=obj||catalog;for(const key of Object.keys(obj)){const value=obj[key];if(key===target)return value;if(value&&typeof value==="object"){const found=findCategoryNode(target,value);if(found!==undefined)return found;}if(Array.isArray(value)&&value.includes(target))return null;}return undefined;}
function renderCategoryChoices(category,node){let entries=[];if(Array.isArray(node))entries=node.map(x=>[x,null]);else if(node&&typeof node==="object")entries=Object.entries(node);const symbols={"برندها":"✦","زیرشاخه":"▣","کنسول":"🎮","لوازم جانبی":"⌘","دسته بازی":"🎮","پایه شارژ کنسول":"ϟ","کیف کنسول بازی":"▰","محافظ دسته بازی":"◈","سایر":"✧"};const cards=entries.map(e=>{const title=e[0],hasChildren=!!(e[1]&&typeof e[1]==="object");const symbol=symbols[title]||"◈";const subtitle=hasChildren?"مشاهده زیرشاخه‌ها و محصولات":"مشاهده محصولات این بخش";return "<button type=\"button\" class=\"category-subcategory-button\" data-category=\""+title+"\"><span class=\"subcategory-icon\">"+symbol+"</span><span class=\"subcategory-copy\"><strong>"+title+"</strong><small>"+subtitle+"</small></span><b class=\"subcategory-arrow\">←</b></button>";}).join("");browseState.innerHTML="<div class=\"category-browser-head\"><strong>"+category+"</strong><span>یکی از زیرشاخه‌ها را انتخاب کنید.</span></div><div class=\"category-subcategory-grid\">"+(cards||"<p class=\"category-empty\">برای این دسته هنوز زیرشاخه‌ای ثبت نشده است.</p>")+"</div>";}
function showCategory(category){const product=storeProducts.find(p=>p.name===category||p.category===category);if(product){renderProduct(product);browseState.scrollIntoView({behavior:"smooth",block:"nearest"});return;}const node=findCategoryNode(category);if(node!==undefined){renderCategoryChoices(category,node);browseState.scrollIntoView({behavior:"smooth",block:"nearest"});return;}browseState.innerHTML="<strong>"+category+"</strong><span>محصولی در این زیرشاخه ثبت نشده است؛ به‌زودی کالاهای این بخش اضافه می‌شوند.</span>";browseState.scrollIntoView({behavior:"smooth",block:"nearest"});}
categoryCards.addEventListener("click",e=>{const btn=e.target.closest("[data-main-category]");if(btn)showCategory(btn.dataset.mainCategory);});
document.addEventListener("click",e=>{const link=e.target.closest("[data-category]");if(!link)return;e.preventDefault();showCategory(link.dataset.category);document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("open"));});
const platforms=[
  {id:"ps2",name:"پلی‌استیشن ۲",short:"PS2",desc:"آرشیو بازی‌های کلاسیک",image:"https://commons.wikimedia.org/wiki/Special:FilePath/PS2-slim-console.jpg"},
  {id:"ps4",name:"پلی‌استیشن ۴",short:"PS4",desc:"آرشیو بازی‌های پلی‌استیشن ۴",image:"https://commons.wikimedia.org/wiki/Special:FilePath/PS4-Console-wDS4.png"},
  {id:"ps5",name:"پلی‌استیشن ۵",short:"PS5",desc:"آرشیو بازی‌های نسل جدید",image:"https://commons.wikimedia.org/wiki/Special:FilePath/PlayStation_5.jpg"},
  {id:"xbox",name:"ایکس‌باکس",short:"XBOX",desc:"آرشیو بازی‌های خانواده Xbox",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Xbox_Series_X_2.jpg"},
  {id:"pc",name:"کامپیوتر",short:"PC",desc:"آرشیو بازی‌های کامپیوتری",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Gaming_pc.jpg"},
  {id:"mobile",name:"موبایل",short:"MOBILE",desc:"آرشیو بازی‌های موبایلی",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Android_phones.jpg"}
];
// بارگذاری آرشیو PS4 از فایل ZIP ذخیره‌شده در مخزن
const gameCatalog={ps2:[],ps4:[],ps5:[],xbox:[],pc:[],mobile:[]};
const archiveReady=(async()=>{
  try{
    const [jsonResponse,zipResponse]=await Promise.all([fetch("./games-ps4.json"),fetch("./ZANDDIGITAL_PS4_Archive_Assets.zip")]);
    if(!jsonResponse.ok||!zipResponse.ok)throw new Error("دریافت فایل‌های آرشیو ناموفق بود");
    const records=await jsonResponse.json();
    const zip=await JSZip.loadAsync(await zipResponse.arrayBuffer());
    gameCatalog.ps4=await Promise.all(records.map(async game=>{
      const file=zip.file(game.cover);
      if(!file)return null;
      return {...game,cover:URL.createObjectURL(await file.async("blob"))};
    }));
    gameCatalog.ps4=gameCatalog.ps4.filter(Boolean);
    return true;
  }catch(error){console.error("PS4 archive load error:",error);return false;}
})();
const tabs=document.getElementById("gameTabs");
const gameEmpty=document.getElementById("gameEmpty");
tabs.innerHTML=platforms.map(p=>`<button class="game-platform-card" type="button" data-platform="${p.id}" aria-label="مشاهده بازی‌های ${p.name}"><span class="platform-photo"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.closest('.platform-photo').classList.add('image-missing');this.remove()"></span><strong>${p.name}</strong><small>${p.desc}</small></button>`).join("");
/* دریافت تصاویر اختصاصی پلتفرم‌ها از فایل ZIP */
const platformImagesReady=(async()=>{
  try{
    let response=await fetch("./ZANDDIGITAL_Platform_Images_v2.zip");
    if(!response.ok)response=await fetch("./ZANDDIGITAL_Platform_Images.zip");
    if(!response.ok)throw new Error("platform images ZIP not found");
    const archive=await JSZip.loadAsync(await response.arrayBuffer());
    for(const id of ["ps5","xbox","mobile","pc"]){
      const filename=id==="mobile"?"android":id==="pc"?"pc-gaming":id;
      const imageFile=archive.file(`platform-images/${filename}.webp`);
      const imageElement=tabs.querySelector(`[data-platform="${id}"] .platform-photo img`);
      if(imageFile&&imageElement)imageElement.src=URL.createObjectURL(await imageFile.async("blob"));
    }
  }catch(error){console.warn("Platform image archive:",error);}
})();
async function renderGames(platformId){
  const platform=platforms.find(p=>p.id===platformId);
  if(!platform)return;
  tabs.hidden=true;
  gameEmpty.className="game-results";
  const head=`<div class="game-results-head"><button type="button" class="back-platforms" id="backPlatforms">← بازگشت به پلتفرم‌ها</button><div><span class="eyebrow">GAME ARCHIVE / ${platform.short}</span><h3>${platform.name}</h3></div></div>`;
  gameEmpty.innerHTML=head+`<div class="games-empty-state"><h3>در حال بارگذاری آرشیو...</h3><p>لطفاً چند لحظه صبر کنید.</p></div>`;
  document.getElementById("backPlatforms").addEventListener("click",showPlatforms);
  if(platformId==="ps4" && !(await archiveReady)){
    gameEmpty.querySelector(".games-empty-state").innerHTML="<h3>بارگذاری آرشیو انجام نشد</h3><p>اتصال اینترنت را بررسی و صفحه را دوباره بارگذاری کنید.</p>";
    return;
  }
  const games=gameCatalog[platformId]||[];
  if(!games.length){
    gameEmpty.innerHTML=head+`<div class="games-empty-state"><div class="empty-icon">◈</div><h3>هنوز بازی‌ای به این آرشیو اضافه نشده است</h3><p>فهرست بازی‌های این پلتفرم به‌زودی تکمیل می‌شود.</p></div>`;
  }else{
    gameEmpty.innerHTML=head+`<div class="game-list-grid">${games.map(game=>`<article class="game-item"><img src="${game.cover}" alt="کاور ${game.title}" loading="lazy"><div class="game-item-info"><h4>${game.title}</h4><dl><div><dt>حجم بازی</dt><dd>${game.size||"؟!"}</dd></div><div><dt>رده سنی</dt><dd>${game.ageRating||"nn"}</dd></div><div><dt>پلتفرم</dt><dd>PS4</dd></div></dl></div></article>`).join("")}</div>`;
  }
  document.getElementById("backPlatforms").addEventListener("click",showPlatforms);
}
function showPlatforms(){
  tabs.hidden=false;
  gameEmpty.className="game-empty";
  gameEmpty.innerHTML='<div class="empty-icon">◈</div><h3>یک پلتفرم را انتخاب کنید</h3><p>برای مشاهده فهرست بازی‌ها، تصویر کنسول یا دستگاه موردنظرتان را لمس کنید.</p>';
}
tabs.addEventListener("click",e=>{const b=e.target.closest("[data-platform]");if(b)renderGames(b.dataset.platform);});
showPlatforms();
document.querySelectorAll(".nav-trigger").forEach(b=>b.addEventListener("click",()=>{const item=b.parentElement;document.querySelectorAll(".nav-item").forEach(x=>{if(x!==item)x.classList.remove("open")});item.classList.toggle("open")}));
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("navInner").classList.toggle("show"));
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();const q=searchInput.value.trim();if(!q)return;const found=cats.flatMap(c=>[c,...flatten(catalog[c],[]).map(x=>x)]).filter(x=>x.toLocaleLowerCase("fa").includes(q.toLocaleLowerCase("fa")));if(found.length){showCategory(found[0]);browseState.insertAdjacentHTML("beforeend",`<span>موارد منطبق با جستجوی شما: ${[...new Set(found)].slice(0,12).join("، ")}</span>`);}else{browseState.innerHTML=`<strong>نتیجه‌ای برای «${q.replace(/[&<>"']/g,"")}» پیدا نشد.</strong><span>فعلاً جستجو بین دسته‌بندی‌های ثبت‌شده انجام می‌شود؛ جستجوی محصولات بعد از ورود کالاها فعال خواهد شد.</span>`;}document.getElementById("category-showcase").scrollIntoView({behavior:"smooth"});});


const storeProducts=[{id:"dobe-tp5-0593",name:"استند فن و شارژر PS5 دابی TP5-0593",category:"پایه شارژ کنسول",images:["https://www.dobe-game.com/uploads/image/20201221/1608561407.jpg","https://images.cdn-files-a.com/uploads/7681938/800_6568b1fbc697e.jpg"],description:"استند چندمنظوره دابی مدل TP5-0593 برای مرتب‌سازی و استفاده کاربردی‌تر از فضای اطراف کنسول پلی‌استیشن ۵ طراحی شده است. این پایه علاوه بر نگهداری عمودی کنسول، به خنک‌سازی و شارژ دسته‌ها کمک می‌کند.",features:["سازگار با PS5 نسخه دیسک‌خور و دیجیتال","دارای دو فن خنک‌کننده با سه سطح تنظیم سرعت","دارای دو محل شارژ هم‌زمان دسته‌های DualSense","دارای ۱۱ شیار برای نگهداری قاب دیسک بازی","دارای درگاه USB برای اتصال لوازم جانبی","زمان شارژ کامل دسته‌ها حدود ۴ تا ۴٫۵ ساعت"],price:5470000,stock:3,source:"https://asrebazi.com/product/%D8%A7%D8%B3%D8%AA%D9%86%D8%AF-%D9%81%D9%86-%D9%88-%D8%B4%D8%A7%D8%B1%DA%98%D8%B1-ps5-%D8%AF%D8%A7%D8%A8%DB%8C-tp5-0593/"},{id:"dobe-tp4-002",name:"پایه شارژ دسته PS4 دابی DOBE TP4-002",category:"پایه شارژ کنسول",images:["https://asrebazi.com/wp-content/uploads/asrebaziax3277.jpg"],description:"پایه شارژ دابی مدل TP4-002 برای شارژ هم‌زمان دو دسته پلی‌استیشن ۴ طراحی شده است. دسته‌ها بدون نیاز به اتصال مستقیم کابل به خود دسته روی پایه قرار می‌گیرند و شارژ می‌شوند.",features:["مناسب برای دسته‌های پلی‌استیشن ۴","قابلیت شارژ هم‌زمان دو دسته","بدنه ساخته‌شده از پلاستیک ABS","دارای کابل USB همراه","اتصال شارژ از قسمت زیرین دسته‌ها","امکان شارژ بدون روشن نگه داشتن کنسول"],price:1190000,stock:2,source:"https://asrebazi.com/product/%D9%BE%D8%A7%DB%8C%D9%87-%D8%B4%D8%A7%D8%B1%DA%98-%D8%AF%D8%B3%D8%AA%D9%87-ps4-%D8%AF%D8%A7%D8%A8%DB%8C-dobe-tp4-002/"},{id:"ps5-slim-standard-eu-used",name:"کنسول پلی استیشن 5 اسلیم دیسک خور Ps5 Slim Standard اروپا (استوک)",category:"پلی‌استیشن",images:["https://asrebazi.com/wp-content/uploads/8621asrebaaziphoto.jpg","https://asrebazi.com/wp-content/uploads/8624asrebaaziphoto.jpg"],description:"کنسول PS5 Slim Standard اروپا، استوک در حد نو و بدون خط‌وخش. دستگاه به همراه یک دسته DualSense در حد نو ارائه می‌شود. فریمور دستگاه ۱۳.۶۰ و کنسول کپی‌خور است. وسایل همراه و کارتن کامل هستند.",features:["کالای استوک در حد نو و بدون خط‌وخش","ریجن اروپا؛ نسخه دیسک‌خور Standard","فریمور ۱۳.۶۰؛ کپی‌خور","یک عدد دسته DualSense در حد نو","حافظه داخلی SSD با ظرفیت ۱ ترابایت","درایو نوری قابل جداسازی برای اجرای بازی‌های دیسکی","پشتیبانی از وضوح تصویر 4K و نرخ فریم تا ۱۲۰ فریم بر ثانیه","پردازنده AMD Zen 2 هشت‌هسته‌ای و گرافیک AMD RDNA 2","حافظه رم ۱۶ گیگابایت GDDR6","صدای سه‌بعدی Tempest","اقلام همراه: دسته، کابل برق، کابل HDMI، کابل USB-C، پایه نگهدارنده و دفترچه راهنما؛ کارتن و وسایل کامل"],price:239900000,stock:1,conditionLabel:"کالای استوک",source:"https://asrebazi.com/product/%D9%BE%D9%84%DB%8C-%D8%A7%D8%B3%D8%AA%DB%8C%D8%B4%D9%86-5-%D8%A7%D8%B3%D9%84%DB%8C%D9%85-%D8%AF%D8%B1%D8%A7%DB%8C%D9%88-%D8%AF%D8%A7%D8%B1-%D8%A7%D8%B1%D9%88%D9%BE%D8%A7/"},{id:"ps4-fat-500gb-two-copy-controllers",name:"پلی استیشن 4 فت 500 گیگابایت دو دسته های کپی",category:"پلی‌استیشن",images:["https://upload.wikimedia.org/wikipedia/commons/4/4a/Sony-PlayStation-4-PS4-Console-FL.png","https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A875%2Ccw%3A2250%2Cch%3A2250%2Cq%3A80%2Cw%3A2250/2P4QiZubHpgmGsujBa5RU5.jpg","https://nixoshop.com.ar/cdn/shop/files/D_NQ_NP_2X_917315-MLA84625418597_052025-F.jpg?v=1773591340"],description:"کنسول Sony PlayStation 4 Fat با حافظه داخلی ۵۰۰ گیگابایت؛ دستگاه استوک در حد نو، سرویس‌شده و ضمانتی. این مجموعه با دو دسته های‌کپی در حد نو عرضه می‌شود و به‌صورت کپی‌خور همراه با فول‌گیم ارائه خواهد شد.",features:["وضعیت: سرویس شده ضمانتی","کالا استوک در حد نو","دو دسته های کپی در حد نو","کپی خور / فول گیم","حافظه داخلی ۵۰۰ گیگابایت","پردازنده AMD Jaguar هشت‌هسته‌ای با فرکانس ۱.۶ گیگاهرتز","پردازنده گرافیکی AMD Radeon با توان ۱.۸۴ ترافلاپس","حافظه رم ۸ گیگابایت GDDR5","خروجی تصویر Full HD با وضوح ۱۹۲۰×۱۰۸۰","درایو نوری Blu-ray و DVD","اتصالات: HDMI، دو درگاه USB، Wi-Fi، Ethernet و Bluetooth","اقلام همراه: کنسول، دو دسته های‌کپی، کابل برق، کابل HDMI و کارتن"],price:56900000,stock:1,conditionLabel:"کالا استوک",source:"https://atariran.com/product/sony-playstation-4-8978"}]
let shoppingCart=[];
function toFaNumber(v){return String(v).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[Number(d)]);}
function moneyFa(v){return Number(v).toLocaleString("fa-IR")+" تومان";}
function updateProductButtons(){storeProducts.forEach(p=>{const qty=shoppingCart.find(x=>x.id===p.id)?.qty||0;document.querySelectorAll('[data-add-cart="'+p.id+'"]').forEach(b=>b.disabled=p.stock<=0||qty>=p.stock);});}
function renderProduct(p){const thumbs=p.images.map((src,i)=>"<button type=\"button\" class=\"product-thumb "+(i===0?"active":"")+"\" data-product-id=\""+p.id+"\" data-product-image=\""+i+"\"><img src=\""+src+"\" alt=\"\"></button>").join("");const features=p.features.map(x=>"<li>"+x+"</li>").join("");const item=shoppingCart.find(x=>x.id===p.id);const qty=item?item.qty:0;browseState.innerHTML="<div class=\"product-detail\"><div class=\"product-gallery\"><img class=\"product-main-image\" id=\"productMainImage\" src=\""+p.images[0]+"\" alt=\""+p.name+"\"><div class=\"product-thumbnails\">"+thumbs+"</div>"+(p.conditionLabel?"<span class=\"product-condition-badge\">"+p.conditionLabel+"</span>":"")+"</div><div class=\"product-detail-info\"><span class=\"product-category-label\">گیمینگ / "+p.category+"</span><h3>"+p.name+"</h3><p>"+p.description+"</p><h4>ویژگی‌ها و مشخصات</h4><ul class=\"product-features\">"+features+"</ul><div class=\"product-price\">"+moneyFa(p.price)+"</div><div class=\"product-stock\">موجودی آزاد: <strong>"+toFaNumber(p.stock)+" عدد</strong></div><div class=\"product-actions\"><button type=\"button\" class=\"add-cart-button\" data-add-cart=\""+p.id+"\" "+(p.stock<=qty||p.stock===0?"disabled":"")+">＋ افزودن به سبد خرید</button><span class=\"product-cart-qty\">رزرو شما: "+toFaNumber(qty)+" عدد</span></div></div></div>";}
function renderRecentProducts(){const host=document.getElementById("recentProductsTrack");if(!host)return;host.innerHTML=storeProducts.map(p=>"<article class=\"recent-product-card\"><button type=\"button\" class=\"recent-product-open\" data-open-product=\""+p.id+"\"><img src=\""+p.images[0]+"\" alt=\""+p.name+"\"><span class=\"recent-product-category\">"+p.category+"</span>"+(p.conditionLabel?"<span class=\"product-condition-badge product-condition-badge-small\">"+p.conditionLabel+"</span>":"")+"<strong>"+p.name+"</strong></button><div class=\"recent-product-price\">"+moneyFa(p.price)+"</div><div class=\"recent-product-bottom\"><span class=\"recent-product-stock\">موجودی آزاد "+toFaNumber(p.stock)+" عدد</span><button type=\"button\" class=\"recent-add-button\" data-add-cart=\""+p.id+"\" "+(p.stock<=0?"disabled":"")+">افزودن به سبد</button></div></article>").join("");updateProductButtons();}
function renderCart(){
 const count=shoppingCart.reduce((n,x)=>n+x.qty,0);const badge=document.getElementById("cartCount");if(badge)badge.textContent=toFaNumber(count);
 const host=document.getElementById("cartItems");if(!host)return;if(!shoppingCart.length){host.innerHTML='<p class="cart-empty">سبد خرید شما خالی است.</p>';return;}
 host.innerHTML=shoppingCart.map(item=>{const p=storeProducts.find(x=>x.id===item.id);if(!p)return "";const submitted=item.status==="payment_submitted";const expiry=item.expires_at?new Date(item.expires_at).toLocaleString("fa-IR",{dateStyle:"short",timeStyle:"short"}):"";return '<article class="cart-item"><img src="'+p.images[0]+'" alt=""><div class="cart-item-info"><strong>'+p.name+'</strong><span>تعداد رزروشده: '+toFaNumber(item.qty)+'</span>'+(submitted?'<span class="cart-reservation-status">رسید پرداخت ثبت شده؛ در انتظار تأیید فروشگاه</span>':'<div class="cart-item-controls"><button type="button" data-cart-minus="'+item.id+'" aria-label="کم کردن">−</button><button type="button" data-cart-plus="'+item.id+'" aria-label="زیاد کردن">＋</button><button type="button" class="cart-remove" data-cart-remove="'+item.id+'">حذف</button></div>')+(submitted?'':'<p class="cart-expiry-note">به دلایل حسابداری و مدیریت، در صورت تکمیل نکردن پرداختی، کالا بعد از ۲۴ ساعت از سبد شما به‌صورت خودکار حذف می‌شود و به موجودی انبار بازمی‌گردد.'+(expiry?' مهلت رزرو تا: '+expiry:'')+'</p>')+'</div></article>';}).join("");
}
async function refreshStock(){try{const client=window.zandSupabase;if(!client)return;const {data,error}=await client.rpc("get_public_shop_stock");if(error)throw error;(data||[]).forEach(row=>{const p=storeProducts.find(x=>x.id===row.id);if(p)p.stock=Number(row.available)||0;});renderRecentProducts();}catch(e){console.warn("Stock refresh failed:",e);}}
async function syncCartFromServer(){try{const signedIn=await window.zandCheckAuth?.();if(!signedIn){shoppingCart=[];renderCart();await refreshStock();return;}const {data,error}=await window.zandSupabase.rpc("get_my_cart_reservations");if(error)throw error;shoppingCart=Array.isArray(data)?data:[];shoppingCart.forEach(item=>{const p=storeProducts.find(x=>x.id===item.id);if(p)p.stock=Number(item.stock||0)+Number(item.qty||0);});renderCart();renderRecentProducts();}catch(e){console.error("Cart sync failed:",e);}}
async function addToCart(id){const p=storeProducts.find(x=>x.id===id);if(!p)return;try{const signedIn=await window.zandCheckAuth?.();if(!signedIn){document.getElementById("cartModal").hidden=false;document.getElementById("checkoutLoginWarning").hidden=false;window.dispatchEvent(new CustomEvent("zand:request-login",{detail:{message:"برای رزرو و افزودن کالا به سبد خرید، ابتدا وارد حساب کاربری شوید."}}));return;}const {data,error}=await window.zandSupabase.rpc("change_cart_reservation",{p_product_id:id,p_delta:1});if(error)throw error;await syncCartFromServer();renderProduct(p);renderRecentProducts();}catch(e){alert(e.message||"رزرو کالا انجام نشد. دوباره تلاش کنید.");await syncCartFromServer();}}
async function changeCart(id,delta){try{const {error}=await window.zandSupabase.rpc("change_cart_reservation",{p_product_id:id,p_delta:delta});if(error)throw error;await syncCartFromServer();const p=storeProducts.find(x=>x.id===id);if(p)renderProduct(p);}catch(e){alert(e.message||"تغییر سبد خرید انجام نشد.");await syncCartFromServer();}}
document.getElementById("cartHeaderButton").addEventListener("click",async()=>{document.getElementById("cartModal").hidden=false;await syncCartFromServer();});
document.getElementById("cartClose").addEventListener("click",()=>document.getElementById("cartModal").hidden=true);
document.getElementById("cartModal").addEventListener("click",e=>{if(e.target.id==="cartModal")e.currentTarget.hidden=true;});
document.addEventListener("click",e=>{const openProduct=e.target.closest("[data-open-product]");if(openProduct){const p=storeProducts.find(x=>x.id===openProduct.dataset.openProduct);if(p){renderProduct(p);document.getElementById("category-showcase").scrollIntoView({behavior:"smooth"});}return;}const add=e.target.closest("[data-add-cart]");if(add){addToCart(add.dataset.addCart);return;}const thumb=e.target.closest("[data-product-image]");if(thumb){const product=storeProducts.find(x=>x.id===thumb.dataset.productId);if(product&&product.images[Number(thumb.dataset.productImage)])document.getElementById("productMainImage").src=product.images[Number(thumb.dataset.productImage)];document.querySelectorAll(".product-thumb").forEach(x=>x.classList.toggle("active",x===thumb));return;}const plus=e.target.closest("[data-cart-plus]");if(plus){changeCart(plus.dataset.cartPlus,1);return;}const minus=e.target.closest("[data-cart-minus]");if(minus){changeCart(minus.dataset.cartMinus,-1);return;}const remove=e.target.closest("[data-cart-remove]");if(remove){const item=shoppingCart.find(x=>x.id===remove.dataset.cartRemove);if(item)changeCart(item.id,-item.qty);}});
window.addEventListener("zand:cart-updated",()=>syncCartFromServer());
renderCart();
renderRecentProducts();
refreshStock();
