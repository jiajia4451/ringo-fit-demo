/* =========================================================
   りんごフィット — main.js
   ========================================================= */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---------- header scroll state ---------- */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (window.scrollY > 20) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("nav");
  function closeNav() {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "メニューを開く");
  }
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeNav();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) closeNav();
  });

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- contact form (demo, client-side only) ---------- */
  var form = document.getElementById("contactForm");
  var success = document.getElementById("formSuccess");
  var successMeta = document.getElementById("successMeta");
  var resetBtn = document.getElementById("resetForm");

  function setError(name, msg) {
    var input = form.querySelector("[name='" + name + "']");
    var err = form.querySelector(".error[data-for='" + name + "']");
    if (input) input.classList.toggle("invalid", !!msg);
    if (err) {
      err.textContent = msg || "";
      err.classList.toggle("show", !!msg);
    }
  }

  function validate() {
    var ok = true;
    var v = function (n) { var el = form.querySelector("[name='" + n + "']"); return el ? el.value.trim() : ""; };

    if (!v("name")) { setError("name", "お名前を入力してください。"); ok = false; }
    else setError("name", "");

    var email = v("email");
    if (!email) { setError("email", "メールアドレスを入力してください。"); ok = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("email", "メールアドレスの形式が正しくありません。"); ok = false; }
    else setError("email", "");

    var tel = v("tel").replace(/[０-９]/g, function (s) { return String.fromCharCode(s.charCodeAt(0) - 0xFEE0); });
    if (!tel) { setError("tel", "電話番号を入力してください。"); ok = false; }
    else if (!/^[0-9+\-() ]{10,15}$/.test(tel)) { setError("tel", "電話番号の形式が正しくありません（例：090-0000-0000）。"); ok = false; }
    else setError("tel", "");

    var agree = form.querySelector("#agree");
    if (agree && !agree.checked) { setError("agree", "プライバシーポリシーへの同意が必要です。"); ok = false; }
    else setError("agree", "");

    return ok;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate()) {
      var firstInvalid = form.querySelector(".invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    var name = form.querySelector("#name").value.trim();
    var plan = form.querySelector("#plan").value;
    var date = form.querySelector("#date").value.trim();
    form.hidden = true;
    success.hidden = false;
    successMeta.textContent = "ご予約内容：" + plan + "／" + name + " 様" + (date ? "（ご希望：" + date + "）" : "");
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      form.reset();
      Array.prototype.forEach.call(form.querySelectorAll(".error"), function (err) {
        err.textContent = "";
        err.classList.remove("show");
      });
      Array.prototype.forEach.call(form.querySelectorAll(".invalid"), function (el) {
        el.classList.remove("invalid");
      });
      success.hidden = true;
      form.hidden = false;
      var nameEl = form.querySelector("#name");
      if (nameEl) nameEl.focus();
    });
  }

  /* clear error on input */
  form.addEventListener("input", function (e) {
    var name = e.target.getAttribute("name");
    if (name) setError(name, "");
  });

  /* ---------- footer year ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
