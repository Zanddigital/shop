(() => {
  "use strict";
  const SUPABASE_URL = "https://sfdnuodujndpqcdrsmvj.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_QOg4gJ0SMuOuskkN1EmzMg_NIpzvSa_";
  const $ = (id) => document.getElementById(id);
  const statusBox = $("memberStatus");
  const modal = $("member-area");
  const forms = ["memberLoginForm","memberSignupForm","memberResetForm","memberUsernameHelp","memberPasswordForm","memberProfileForm","memberAccount","paymentSubmissionForm"];
  let supabase, currentUser = null, currentProfile = null, recoveryMode = false;
  function status(message,type="info"){statusBox.textContent=message;statusBox.className="member-status show "+type;}
  function clearStatus(){statusBox.textContent="";statusBox.className="member-status";}
  function openModal(view="login"){modal.hidden=false;show(view);document.body.classList.add("member-modal-open");}
  function closeModal(){modal.hidden=true;$("memberHeaderMenu").hidden=true;document.body.classList.remove("member-modal-open");}
  function show(view){
    clearStatus();forms.forEach(id=>$(id).hidden=true);
    const map={login:"memberLoginForm",signup:"memberSignupForm",reset:"memberResetForm","username-help":"memberUsernameHelp",password:"memberPasswordForm",profile:"memberProfileForm",account:"memberAccount",payments:"paymentSubmissionForm"};
    if(map[view])$(map[view]).hidden=false;
    $("memberActions").hidden=["account","password","profile","payments"].includes(view);
  }
  function digits(v){return String(v||"").replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));}
  function validUsername(v){return /^[A-Za-z0-9_]{3,24}$/.test(v);}
  function validateOptional(v,len,label){const x=digits(v).replace(/\D/g,"");return !x||x.length===len?null:label+" باید "+len+" رقم باشد.";}
  function profilePayload(prefix){
    return {
      full_name:$(prefix+"FullName").value.trim(),
      username:$(prefix+"Username").value.trim(),
      phone:$(prefix+"Phone").value.trim(),
      address:$(prefix+"Address").value.trim(),
      postal_code:digits($(prefix+"PostalCode").value).replace(/\D/g,""),
      national_id:digits($(prefix+"NationalId").value).replace(/\D/g,""),
      birth_date:$(prefix+"BirthDate").value||null
    };
  }
  function validateProfile(p){
    if(!validUsername(p.username))return "نام کاربری باید ۳ تا ۲۴ کاراکتر انگلیسی، عدد یا زیرخط باشد.";
    let e=validateOptional(p.postal_code,10,"کد پستی");if(e)return e;
    e=validateOptional(p.national_id,10,"کد ملی");if(e)return e;
    return null;
  }
  function fillProfile(prefix,p){
    $(prefix+"FullName").value=p.full_name||"";
    $(prefix+"Username").value=p.username||"";
    $(prefix+"Phone").value=p.phone||"";
    $(prefix+"Address").value=p.address||"";
    $(prefix+"PostalCode").value=p.postal_code||"";
    $(prefix+"NationalId").value=p.national_id||"";
    $(prefix+"BirthDate").value=p.birth_date||"";
  }
  function setHeader(user,profile){
    const label=$("headerMemberLabel"),icon=$("headerMemberIcon");
    if(user){
      label.textContent=(profile?.full_name||profile?.username||user.email?.split("@")[0]||"حساب").slice(0,18);
      icon.textContent="●";
      $("headerMemberButton").classList.add("is-signed-in");
    }else{
      label.textContent="ورود / عضویت";icon.textContent="♙";
      $("headerMemberButton").classList.remove("is-signed-in");
    }
  }
  function friendlyError(error){
    const m=String(error?.message||"");
    if(/Invalid login credentials/i.test(m))return "ایمیل یا رمز عبور صحیح نیست.";
    if(/User already registered/i.test(m))return "این ایمیل قبلاً ثبت‌نام کرده است؛ از بخش ورود استفاده کنید.";
    if(/duplicate key|unique constraint/i.test(m))return "این نام کاربری قبلاً انتخاب شده است؛ نام دیگری وارد کنید.";
    if(/password should be at least/i.test(m))return "رمز عبور باید حداقل ۸ کاراکتر باشد.";
    if(/email not confirmed/i.test(m))return "ابتدا ایمیل خود را از طریق لینک تأیید ارسال‌شده تأیید کنید.";
    if(/rate limit|too many requests/i.test(m))return "تعداد درخواست‌ها زیاد شده است؛ کمی بعد دوباره تلاش کنید.";
    return m||"خطایی رخ داد. لطفاً دوباره تلاش کنید.";
  }
  async function loadProfile(user){
    const {data,error}=await supabase.from("profiles").select("id,username,full_name,phone,address,postal_code,national_id,birth_date").eq("id",user.id).maybeSingle();
    if(error)throw error;
    if(data)return data;
    const meta=user.user_metadata||{};
    fillProfile("profile",{full_name:meta.full_name,username:meta.username,phone:meta.phone,address:meta.address,postal_code:meta.postal_code,national_id:meta.national_id,birth_date:meta.birth_date});
    $("memberProfileTitle").textContent="تکمیل اطلاعات حساب";
    openModal("profile");
    status("ایمیل شما تأیید شده است. اطلاعات نمایه خود را تکمیل کنید.","info");
    return null;
  }
  function renderAccount(user,profile){
    currentUser=user;currentProfile=profile;setHeader(user,profile);
    $("accountFullName").textContent=profile.full_name||"—";
    $("accountUsername").textContent=profile.username||"—";
    $("accountEmail").textContent=user.email||"—";
    show("account");
  }
  async function refreshAccount(){
    const {data:{user},error}=await supabase.auth.getUser();if(error)throw error;
    if(!user){currentUser=null;currentProfile=null;setHeader(null,null);show("login");return;}
    currentUser=user;
    const profile=await loadProfile(user);
    if(profile)renderAccount(user,profile);
  }
  $("headerMemberButton").addEventListener("click",()=>{
    if(currentUser){$("memberHeaderMenu").hidden=!$("memberHeaderMenu").hidden;}
    else openModal("login");
  });
  $("headerEditProfile").addEventListener("click",()=>{
    $("memberHeaderMenu").hidden=true;
    if(currentProfile)fillProfile("profile",currentProfile);
    $("memberProfileTitle").textContent="تغییرات نمایه";
    openModal("profile");
  });
  $("headerSignOut").addEventListener("click",async()=>{
    $("memberHeaderMenu").hidden=true;
    try{const {error}=await supabase.auth.signOut();if(error)throw error;currentUser=null;currentProfile=null;setHeader(null,null);closeModal();status("از حساب کاربری خارج شدید.","success");}
    catch(e){openModal("login");status(friendlyError(e),"error");}
  });
  $("closeMemberModal").addEventListener("click",closeModal);
  modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeModal();});
  $("memberActions").addEventListener("click",e=>{const b=e.target.closest("[data-member-view]");if(b)show(b.dataset.memberView);});
  document.querySelectorAll("[data-member-view]").forEach(b=>{if(!b.closest("#memberActions"))b.addEventListener("click",()=>show(b.dataset.memberView));});
  $("memberLoginForm").addEventListener("submit",async e=>{
    e.preventDefault();const button=e.submitter;button.disabled=true;
    try{const {error}=await supabase.auth.signInWithPassword({email:$("loginEmail").value.trim(),password:$("loginPassword").value});if(error)throw error;await refreshAccount();if(!modal.querySelector("#memberProfileForm").hidden){return;}closeModal();status("با موفقیت وارد حساب کاربری شدید.","success");}
    catch(err){status(friendlyError(err),"error");}finally{button.disabled=false;}
  });
  $("memberSignupForm").addEventListener("submit",async e=>{
    e.preventDefault();
    const p=profilePayload("signup");const email=$("signupEmail").value.trim();const password=$("signupPassword").value;
    const problem=validateProfile(p);if(problem)return status(problem,"error");
    const button=e.submitter;button.disabled=true;
    try{
      const redirectTo=window.location.origin+window.location.pathname+"#member-area";
      const {data,error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:redirectTo,data:p}});
      if(error)throw error;
      if(data.session){await refreshAccount();if($("memberProfileForm").hidden)closeModal();else status("حساب ساخته شد؛ لطفاً اطلاعات نمایه را تکمیل کنید.","success");}
      else{show("login");$("loginEmail").value=email;status("ثبت‌نام انجام شد. لینک تأیید را از ایمیل باز کنید؛ سپس با ایمیل و رمز عبور وارد شوید.","success");}
    }catch(err){status(friendlyError(err),"error");}finally{button.disabled=false;}
  });
  $("memberResetForm").addEventListener("submit",async e=>{
    e.preventDefault();const b=e.submitter;b.disabled=true;
    try{const redirectTo=window.location.origin+window.location.pathname+"#member-area";const {error}=await supabase.auth.resetPasswordForEmail($("resetEmail").value.trim(),{redirectTo});if(error)throw error;status("اگر این ایمیل حساب فعالی داشته باشد، لینک بازیابی برای آن ارسال می‌شود. صندوق ورودی و هرزنامه را بررسی کنید.","success");}
    catch(err){status(friendlyError(err),"error");}finally{b.disabled=false;}
  });
  $("memberPasswordForm").addEventListener("submit",async e=>{
    e.preventDefault();const b=e.submitter;b.disabled=true;
    try{const {error}=await supabase.auth.updateUser({password:$("newPassword").value});if(error)throw error;recoveryMode=false;$("newPassword").value="";await refreshAccount();closeModal();status("رمز عبور جدید با موفقیت ذخیره شد.","success");}
    catch(err){status(friendlyError(err),"error");}finally{b.disabled=false;}
  });
  $("memberProfileForm").addEventListener("submit",async e=>{
    e.preventDefault();if(!currentUser)return status("ابتدا وارد حساب کاربری شوید.","error");
    const p=profilePayload("profile");const problem=validateProfile(p);if(problem)return status(problem,"error");
    const b=e.submitter;b.disabled=true;
    try{
      const {error}=await supabase.from("profiles").upsert({id:currentUser.id,...p},{onConflict:"id"});if(error)throw error;
      const {data,error:readError}=await supabase.from("profiles").select("id,username,full_name,phone,address,postal_code,national_id,birth_date").eq("id",currentUser.id).single();if(readError)throw readError;
      renderAccount(currentUser,data);closeModal();status("اطلاعات نمایه با موفقیت ذخیره شد.","success");
    }catch(err){status(friendlyError(err),"error");}finally{b.disabled=false;}
  });

  $("openPaymentSubmissions").addEventListener("click",openPaymentSubmissionView);
  function openPaymentSubmissionView(){ $("memberHeaderMenu").hidden=true; openModal("payments"); $("paymentSubmissionForm").hidden=false; $("memberActions").hidden=true; loadPaymentHistory().catch(e=>status(friendlyError(e),"error")); }
  $("headerOpenPayments").addEventListener("click",openPaymentSubmissionView);
  window.addEventListener("zand:open-payments",()=>{if(!currentUser){openModal("login");status("برای ثبت فیش ابتدا وارد حساب کاربری شوید.","info");return;}openPaymentSubmissionView();});
  $("backToMemberAccount").addEventListener("click",()=>show("account"));
  $("receiptImage").addEventListener("change",()=>{const f=$("receiptImage").files[0],host=$("receiptPreview");host.innerHTML="";host.hidden=!f;if(f){const img=document.createElement("img");img.alt="پیش‌نمایش فیش";img.src=URL.createObjectURL(f);host.appendChild(img);}});
  async function loadPaymentHistory(){
    const host=$("paymentHistory");host.innerHTML="<h4>سوابق پیش پرداخت / پرداخت</h4><p>در حال بارگذاری...</p>";
    const {data,error}=await supabase.from("payment_submissions").select("id,payer_card_number,payer_name,transfer_date,recipient_name,destination_bank,receipt_path,created_at").eq("user_id",currentUser.id).order("created_at",{ascending:false});
    if(error)throw error;
    if(!data.length){host.innerHTML="<h4>سوابق پیش پرداخت / پرداخت</h4><p>هنوز فیشی ثبت نکرده‌اید.</p>";return;}
    const entries=await Promise.all(data.map(async item=>{const {data:signed,error:signError}=await supabase.storage.from("payment-receipts").createSignedUrl(item.receipt_path,3600);return {item,url:signError?null:signed.signedUrl};}));
    host.innerHTML="<h4>سوابق پیش پرداخت / پرداخت</h4>"+entries.map(({item,url})=>'<article class="payment-history-item"><strong>'+escapeHtml(item.payer_name)+'</strong><span>تاریخ واریز: '+escapeHtml(item.transfer_date)+'</span><span>شماره کارت: '+escapeHtml(item.payer_card_number)+'</span><span>بانک مقصد: '+escapeHtml(item.destination_bank)+'</span>'+(url?'<a href="'+url+'" target="_blank" rel="noopener">مشاهده فیش ارسالی</a>':'<small>تصویر فعلاً قابل دریافت نیست.</small>')+'</article>').join("");
  }
  function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  $("paymentSubmissionForm").addEventListener("submit",async e=>{
    e.preventDefault();if(!currentUser)return status("ابتدا وارد حساب کاربری شوید.","error");
    const file=$("receiptImage").files[0];if(!file)return status("لطفاً تصویر فیش واریزی را انتخاب کنید.","error");
    if(file.size>5*1024*1024)return status("حجم تصویر باید کمتر از ۵ مگابایت باشد.","error");
    if(!["image/jpeg","image/png","image/webp"].includes(file.type))return status("فقط تصویر JPG، PNG یا WEBP مجاز است.","error");
    const b=e.submitter;b.disabled=true;
    const path=currentUser.id+"/"+Date.now()+"-"+file.name.replace(/[^a-zA-Z0-9._-]/g,"_");
    try{
      const {error:uploadError}=await supabase.storage.from("payment-receipts").upload(path,file,{contentType:file.type,upsert:false});if(uploadError)throw uploadError;
      const row={user_id:currentUser.id,payer_card_number:digits($("payerCardNumber").value).replace(/\D/g,""),payer_name:$("payerName").value.trim(),transfer_date:$("transferDate").value,recipient_name:$("recipientName").value.trim(),destination_bank:$("destinationBank").value.trim(),receipt_path:path};
      if(row.payer_card_number.length!==16)throw new Error("شماره کارت واریز کننده باید ۱۶ رقم باشد.");
      const {error:insertError}=await supabase.from("payment_submissions").insert(row);if(insertError)throw insertError;
      const {error:reservationError}=await supabase.rpc("mark_my_cart_payment_submitted");
      const reservationWarning=!!reservationError;
      if(reservationError)console.warn("Reservation status update failed:",reservationError);
      else window.dispatchEvent(new CustomEvent("zand:cart-updated"));
      $("paymentSubmissionForm").reset();$("recipientName").value="معین زندسلیمی";$("destinationBank").value="بلو بانک";$("receiptPreview").hidden=true;
      status(reservationWarning?"فیش ثبت شد؛ اما وضعیت رزرو سبد نیازمند بررسی فروشگاه است.":"اطلاعات و تصویر فیش با موفقیت ثبت شد.","success");await loadPaymentHistory();
    }catch(err){status(friendlyError(err),"error");}finally{b.disabled=false;}
  });

  window.zandCheckAuth=async function(){try{if(!supabase)return false;const {data,error}=await supabase.auth.getSession();if(error)throw error;currentUser=data.session?.user||null;return !!currentUser;}catch(error){console.error("Auth check failed:",error);return false;}};
  window.addEventListener("zand:request-login",event=>{openModal("login");status(event.detail?.message||"برای ادامه خرید وارد حساب کاربری شوید یا ثبت‌نام کنید.","error");});
  async function init(){
    if(!window.supabase?.createClient){setHeader(null,null);return status("اتصال کتابخانه ورود ناموفق بود. صفحه را تازه‌سازی کنید.","error");}
    supabase=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});window.zandSupabase=supabase;
    supabase.auth.onAuthStateChange((event,session)=>{
      if(event==="PASSWORD_RECOVERY"){recoveryMode=true;openModal("password");status("لینک بازیابی تأیید شد. رمز عبور جدید را وارد کنید.","info");}
      else if(event==="SIGNED_OUT"){currentUser=null;currentProfile=null;setHeader(null,null);closeModal();}
      else if(event==="SIGNED_IN"&&session?.user&&!recoveryMode){setTimeout(()=>refreshAccount().catch(err=>status(friendlyError(err),"error")),0);}
    });
    try{
      const {data:{session}}=await supabase.auth.getSession();
      if(session?.user){await refreshAccount();if(currentProfile)closeModal();}
      else{setHeader(null,null);show("login");}
      if(window.location.hash.includes("error_description")){openModal("login");status("لینک ایمیل معتبر نیست یا منقضی شده است. دوباره درخواست تأیید یا بازیابی بدهید.","error");}
    }catch(err){setHeader(null,null);show("login");status(friendlyError(err),"error");}
  }
  init();
})();