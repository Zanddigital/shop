(() => {
  "use strict";
  const SUPABASE_URL = "https://sfdnuodujndpqcdrsmvj.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_QOg4gJ0SMuOuskkN1EmzMg_NIpzvSa_";
  const $ = (id) => document.getElementById(id);
  const statusBox = $("memberStatus");
  const forms = ["memberLoginForm","memberSignupForm","memberResetForm","memberUsernameHelp","memberPasswordForm","memberProfileForm","memberAccount"];
  let supabase;
  let currentUser = null;
  let currentProfile = null;
  let recoveryMode = false;

  function status(message, type="info") {
    statusBox.textContent = message;
    statusBox.className = "member-status show " + type;
  }
  function clearStatus() {
    statusBox.textContent = "";
    statusBox.className = "member-status";
  }
  function show(view) {
    clearStatus();
    forms.forEach(id => $(id).hidden = true);
    const map = {login:"memberLoginForm",signup:"memberSignupForm",reset:"memberResetForm","username-help":"memberUsernameHelp",password:"memberPasswordForm",profile:"memberProfileForm",account:"memberAccount"};
    if (map[view]) $(map[view]).hidden = false;
    $("memberActions").hidden = view === "account" || view === "password" || view === "profile";
  }
  function friendlyError(error) {
    const message = String(error?.message || "");
    if (/Invalid login credentials/i.test(message)) return "ایمیل یا رمز عبور صحیح نیست.";
    if (/User already registered/i.test(message)) return "این ایمیل قبلاً ثبت‌نام کرده است؛ از بخش ورود استفاده کنید.";
    if (/duplicate key|unique constraint/i.test(message)) return "این نام کاربری قبلاً انتخاب شده است؛ نام دیگری وارد کنید.";
    if (/password should be at least/i.test(message)) return "رمز عبور باید حداقل ۸ کاراکتر باشد.";
    if (/email not confirmed/i.test(message)) return "ابتدا ایمیل خود را از طریق لینک تأیید ارسال‌شده تأیید کنید.";
    if (/rate limit|too many requests/i.test(message)) return "تعداد درخواست‌ها زیاد شده است؛ کمی بعد دوباره تلاش کنید.";
    return message || "خطایی رخ داد. لطفاً دوباره تلاش کنید.";
  }
  function validUsername(value) {
    return /^[A-Za-z0-9_]{3,24}$/.test(value);
  }
  async function loadProfile(user) {
    const { data, error } = await supabase.from("profiles").select("id,username,full_name").eq("id",user.id).maybeSingle();
    if (error) throw error;
    if (data) return data;
    const metadata = user.user_metadata || {};
    const username = String(metadata.username || "").trim();
    const fullName = String(metadata.full_name || "").trim();
    $("profileUsername").value = username;
    $("profileFullName").value = fullName;
    $("memberProfileTitle").textContent = "تکمیل اطلاعات حساب";
    show("profile");
    status("ایمیل شما تأیید شده است. برای تکمیل عضویت، نام کاربری و نام نمایشی را تأیید کنید.", "info");
    return null;
  }
  function renderAccount(user, profile) {
    currentUser = user;
    currentProfile = profile;
    $("accountFullName").textContent = profile.full_name || "—";
    $("accountUsername").textContent = profile.username;
    $("accountEmail").textContent = user.email || "—";
    show("account");
  }
  async function refreshAccount() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    if (!user) {
      currentUser = null;
      currentProfile = null;
      show("login");
      return;
    }
    currentUser = user;
    const profile = await loadProfile(user);
    if (profile) renderAccount(user,profile);
  }

  $("memberActions").addEventListener("click", (event) => {
    const button = event.target.closest("[data-member-view]");
    if (button) show(button.dataset.memberView);
  });
  document.querySelectorAll("[data-member-view]").forEach(button => {
    if (button.closest("#memberActions")) return;
    button.addEventListener("click", () => show(button.dataset.memberView));
  });

  $("memberLoginForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = $("loginEmail").value.trim();
    const password = $("loginPassword").value;
    const button = event.submitter;
    button.disabled = true;
    try {
      const { error } = await supabase.auth.signInWithPassword({email,password});
      if (error) throw error;
      await refreshAccount();
      status("با موفقیت وارد حساب کاربری شدید.", "success");
    } catch (error) {
      status(friendlyError(error),"error");
    } finally { button.disabled = false; }
  });

  $("memberSignupForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const full_name = $("signupFullName").value.trim();
    const username = $("signupUsername").value.trim();
    const email = $("signupEmail").value.trim();
    const password = $("signupPassword").value;
    if (!validUsername(username)) return status("نام کاربری باید ۳ تا ۲۴ کاراکتر انگلیسی، عدد یا زیرخط باشد.","error");
    const button = event.submitter;
    button.disabled = true;
    try {
      const redirectTo = window.location.origin + window.location.pathname + "#member-area";
      const { data, error } = await supabase.auth.signUp({
        email,password,
        options:{emailRedirectTo:redirectTo,data:{username,full_name}}
      });
      if (error) throw error;
      if (data.session) {
        await refreshAccount();
        status("حساب شما ساخته شد و وارد شدید.","success");
      } else {
        show("login");
        $("loginEmail").value = email;
        status("ثبت‌نام انجام شد. برای فعال‌سازی حساب، لینک تأیید را از ایمیل خود باز کنید؛ سپس با ایمیل و رمز عبور وارد شوید.","success");
      }
    } catch (error) {
      status(friendlyError(error),"error");
    } finally { button.disabled = false; }
  });

  $("memberResetForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = $("resetEmail").value.trim();
    const button = event.submitter;
    button.disabled = true;
    try {
      const redirectTo = window.location.origin + window.location.pathname + "#member-area";
      const { error } = await supabase.auth.resetPasswordForEmail(email,{redirectTo});
      if (error) throw error;
      status("اگر این ایمیل حساب فعالی داشته باشد، لینک بازیابی رمز برای آن ارسال می‌شود. صندوق ورودی و پوشه هرزنامه را بررسی کنید.","success");
    } catch (error) {
      status(friendlyError(error),"error");
    } finally { button.disabled = false; }
  });

  $("memberPasswordForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const password = $("newPassword").value;
    const button = event.submitter;
    button.disabled = true;
    try {
      const { error } = await supabase.auth.updateUser({password});
      if (error) throw error;
      recoveryMode = false;
      $("newPassword").value = "";
      await refreshAccount();
      status("رمز عبور جدید با موفقیت ذخیره شد.","success");
    } catch (error) {
      status(friendlyError(error),"error");
    } finally { button.disabled = false; }
  });

  $("memberProfileForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!currentUser) return status("ابتدا وارد حساب کاربری شوید.","error");
    const username = $("profileUsername").value.trim();
    const full_name = $("profileFullName").value.trim();
    if (!validUsername(username)) return status("نام کاربری باید ۳ تا ۲۴ کاراکتر انگلیسی، عدد یا زیرخط باشد.","error");
    const button = event.submitter;
    button.disabled = true;
    try {
      const payload = {id:currentUser.id,username,full_name};
      const { error } = await supabase.from("profiles").upsert(payload,{onConflict:"id"});
      if (error) throw error;
      const { data,error:readError } = await supabase.from("profiles").select("id,username,full_name").eq("id",currentUser.id).single();
      if (readError) throw readError;
      renderAccount(currentUser,data);
      status("اطلاعات حساب ذخیره شد.","success");
    } catch (error) {
      status(friendlyError(error),"error");
    } finally { button.disabled = false; }
  });

  $("editProfileButton").addEventListener("click", () => {
    $("profileUsername").value = currentProfile?.username || "";
    $("profileFullName").value = currentProfile?.full_name || "";
    $("memberProfileTitle").textContent = "ویرایش اطلاعات حساب";
    show("profile");
  });
  $("changePasswordButton").addEventListener("click", () => {
    show("reset");
    $("resetEmail").value = currentUser?.email || "";
    status("برای تغییر رمز، لینک امن بازیابی به ایمیل شما ارسال می‌شود.","info");
  });
  $("signOutButton").addEventListener("click", async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      currentUser = null; currentProfile = null;
      show("login");
      status("از حساب کاربری خارج شدید.","success");
    } catch (error) { status(friendlyError(error),"error"); }
  });

  async function init() {
    if (!window.supabase?.createClient) {
      show("login");
      return status("اتصال کتابخانه ورود ناموفق بود. صفحه را تازه‌سازی کنید.","error");
    }
    supabase = window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{
      auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}
    });
    supabase.auth.onAuthStateChange((event,session) => {
      if (event === "PASSWORD_RECOVERY") {
        recoveryMode = true;
        show("password");
        status("لینک بازیابی تأیید شد. رمز عبور جدید خود را وارد کنید.","info");
      } else if (event === "SIGNED_OUT") {
        currentUser = null; currentProfile = null;
        show("login");
      } else if (event === "SIGNED_IN" && session?.user && !recoveryMode) {
        setTimeout(() => refreshAccount().catch(error => status(friendlyError(error),"error")),0);
      }
    });
    try {
      const {data:{session}} = await supabase.auth.getSession();
      if (session?.user) await refreshAccount();
      else show("login");
      if (window.location.hash.includes("error_description")) {
        status("لینک ایمیل معتبر نیست یا منقضی شده است. دوباره درخواست بازیابی یا تأیید ایمیل بدهید.","error");
      }
    } catch (error) {
      show("login");
      status(friendlyError(error),"error");
    }
  }
  init();
})();