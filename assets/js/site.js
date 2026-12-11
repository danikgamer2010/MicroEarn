(() => {
  "use strict";

  // Персональный ID из трёх ссылок SocPublic, предоставленных владельцем сайта.
  const REFERRAL_ID = "9885101";
  const BASE_URL = "https://socpublic.com/";
  const ROLE_SLIDES = Object.freeze({
    worker: "1",
    advertiser: "2",
    referrer: "3"
  });

  function buildRoleUrl(role) {
    const slide = ROLE_SLIDES[role];
    if (!slide) return BASE_URL;

    const url = new URL(BASE_URL);
    if (REFERRAL_ID) url.searchParams.set("i", REFERRAL_ID);
    url.searchParams.set("slide", slide);
    return url.toString();
  }

  document.querySelectorAll("[data-role-link]").forEach((link) => {
    const role = link.dataset.roleLink;
    link.href = buildRoleUrl(role);
    link.target = "_blank";
    link.rel = "sponsored noopener noreferrer";
  });

  const notice = document.getElementById("referralStatus");
  if (notice && REFERRAL_ID) {
    notice.textContent = "Ссылки ведут на разные разделы SocPublic и содержат реферальный идентификатор владельца MicroEarn. При регистрации и активности приглашённых ему может начисляться вознаграждение по правилам платформы.";
  }
})();
