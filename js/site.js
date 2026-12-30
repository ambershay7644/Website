/**
 * Amber's Loving Paws — layout + content plug-in
 * All wording/prices load from data/content.json
 * Amber edits that file via the Admin (no HTML).
 */
(function () {
  var PAGE = document.body.getAttribute("data-page") || "home";

  function el(html) {
    var d = document.createElement("div");
    d.innerHTML = html.trim();
    return d.firstChild;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /** Prefer Scritches booking link; fall back to contact page */
  function bookHref(biz) {
    var u = (biz && biz.bookingUrl) || "";
    u = String(u).trim();
    return u || "contact.html";
  }

  function bookAttrs(biz) {
    var href = bookHref(biz);
    var external = /^https?:\/\//i.test(href);
    return {
      href: href,
      target: external ? ' target="_blank" rel="noopener noreferrer"' : "",
      label: (biz && biz.bookingLabel) || "Book Consultation",
    };
  }

  function renderHeader(active, biz) {
    var logo = biz.logo || "assets/logo-main.png";
    var name = esc(biz.shortName || biz.name);
    var book = bookAttrs(biz);
    // Header logo: small heart picture + business name as real text (readable on phones).
    // Falls back to the full logo picture when no heart picture is set.
    var logoHtml = biz.logoMark
      ? '<img class="logo-mark" src="' +
        esc(biz.logoMark) +
        '" alt="" width="58" height="57" />' +
        '<span class="logo-text"><strong>' +
        name +
        "</strong>" +
        (biz.logoSub ? "<span>" + esc(biz.logoSub) + "</span>" : "") +
        "</span>"
      : '<img class="logo-header" src="' +
        esc(logo) +
        '" alt="' +
        esc(biz.name) +
        '" />';
    return (
      '<header class="site-header">' +
      '<div class="header-inner">' +
      '<a class="logo-link" href="index.html" aria-label="' +
      name +
      ' home">' +
      logoHtml +
      "</a>" +
      '<button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false">' +
      '<span class="paw-ico" aria-hidden="true"></span><span>Menu</span></button>' +
      "<nav><ul class=\"nav-list\">" +
      navItem("index.html", "Home", active === "home") +
      navItem("about.html", "About", active === "about") +
      navItem("services.html", "Services", active === "services") +
      navItem("training.html", "Certificates", active === "training") +
      navItem("gallery.html", "Gallery", active === "gallery") +
      navItem("contact.html", "Contact", active === "contact") +
      '<li><a class="nav-cta" href="' +
      esc(book.href) +
      '"' +
      book.target +
      ">" +
      esc(book.label) +
      "</a></li>" +
      "</ul></nav></div></header>"
    );
  }

  function navItem(href, label, isActive) {
    return (
      "<li><a" +
      (isActive ? ' class="active"' : "") +
      ' href="' +
      href +
      '">' +
      label +
      "</a></li>"
    );
  }

  /** Social profile links (Instagram, Facebook…) as list items */
  function socialItems(biz) {
    return ((biz && biz.social) || [])
      .map(function (s) {
        return (
          '<li><a href="' +
          esc(s.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          esc(s.name) +
          "</a></li>"
        );
      })
      .join("");
  }

  /** Short trust points shown under the hero buttons */
  function trustList(items) {
    if (!items || !items.length) return "";
    return (
      '<ul class="trust-list">' +
      items
        .map(function (t) {
          var text = esc(t.text);
          return (
            "<li>" +
            (t.href ? '<a href="' + esc(t.href) + '">' + text + "</a>" : text) +
            "</li>"
          );
        })
        .join("") +
      "</ul>"
    );
  }

  /** Drawn icons for the home page top card (shapes, so phones cannot swap them for emoji) */
  var PROOF_ICONS = {
    shield:
      '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2 4 5v6c0 5.2 3.4 9.4 8 11 4.6-1.6 8-5.8 8-11V5zm-1.2 13.6-3.3-3.3 1.4-1.4 1.9 1.9 4.3-4.3 1.4 1.4z"/></svg>',
    cross: '<svg viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg>',
    paw:
      '<svg viewBox="0 0 32 32"><ellipse cx="7.5" cy="14" rx="3" ry="4"/><ellipse cx="13.5" cy="8" rx="3" ry="4.3"/><ellipse cx="20.5" cy="8" rx="3" ry="4.3"/><ellipse cx="26" cy="14.5" rx="2.9" ry="3.9"/><path d="M16.8 15.5c-4.3 0-8.3 4.6-8.3 8.3 0 2.5 1.9 3.8 4 3.8 1.7 0 2.8-.7 4.3-.7s2.6.7 4.3.7c2.1 0 4-1.3 4-3.8 0-3.7-4-8.3-8.3-8.3z"/></svg>',
    heart:
      '<svg viewBox="0 0 24 22"><path d="M12 21s-9.5-6.2-9.5-12.6C2.5 4.6 5 2.5 7.6 2.5c1.8 0 3.4 1 4.4 2.6 1-1.6 2.6-2.6 4.4-2.6 2.6 0 5.1 2.1 5.1 5.9C21.5 14.8 12 21 12 21z"/></svg>',
    camera:
      '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M9 4 7.5 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L15 4zm3 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/></svg>',
    star:
      '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6l-5.9 3.1 1.2-6.6L2.5 9.5l6.6-.9z"/></svg>',
    quote:
      '<svg viewBox="0 0 40 30"><path d="M0 30V18C0 8 5 2 15 0l2 4c-5 2-8 5-8 10h8v16zm22 0V18c0-10 5-16 15-18l2 4c-5 2-8 5-8 10h8v16z"/></svg>',
    chevron:
      '<svg viewBox="0 0 12 12"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  /** Home top card: the facts on a lavender strip, then one short review on a purple band */
  function heroProof(h, reviews) {
    var r = h.heroReview;
    if (!r || !r.quote) return trustList(h.trust);
    var facts = (h.trust || [])
      .map(function (t) {
        var text = esc(t.text);
        var num = /^\d+/.exec(String(t.text));
        var icon = t.icon === "years" && num ? "<b>" + num[0] + "</b>" : PROOF_ICONS[t.icon] || PROOF_ICONS.paw;
        return (
          '<li><i aria-hidden="true">' +
          icon +
          "</i><span>" +
          (t.href ? '<a href="' + esc(t.href) + '">' + text + "</a>" : text) +
          "</span></li>"
        );
      })
      .join("");
    var n = (reviews || []).length;
    var more =
      r.moreLabel && n
        ? '<a class="hero-review-more" href="#reviews">' +
          esc(String(r.moreLabel).replace("{count}", n)) +
          PROOF_ICONS.chevron +
          "</a>"
        : "";
    return (
      (facts ? '<div class="hero-facts"><ul>' + facts + "</ul></div>" : "") +
      '<div class="hero-review">' +
      '<span class="hero-review-stars" role="img" aria-label="Five stars">' +
      new Array(6).join(PROOF_ICONS.star) +
      "</span>" +
      '<span class="hero-review-mark" aria-hidden="true">' +
      PROOF_ICONS.quote +
      '</span><span class="hero-review-paw" aria-hidden="true">' +
      PROOF_ICONS.paw +
      '</span><p class="hero-review-quote">\u201C' +
      esc(r.quote) +
      '\u201D</p><div class="hero-review-foot">' +
      (r.author
        ? '<span class="hero-review-name"><i aria-hidden="true">' + PROOF_ICONS.heart + "</i>" + esc(r.author) + "</span>"
        : "") +
      (r.source === "google" ? googleTag() : "") +
      more +
      "</div></div>"
    );
  }

  /** Round purple badge with a scalloped edge, drawn behind the logo on the home page (shapes only) */
  function logoBadgeArt() {
    var scallops = "";
    for (var i = 0; i < 34; i++) {
      var a = (i / 34) * Math.PI * 2 - Math.PI / 2;
      scallops +=
        '<circle cx="' +
        (150 + Math.cos(a) * 136).toFixed(1) +
        '" cy="' +
        (150 + Math.sin(a) * 136).toFixed(1) +
        '" r="13"/>';
    }
    return (
      '<svg class="logo-badge-art" viewBox="0 0 300 300" aria-hidden="true" focusable="false">' +
      '<g class="logo-badge-edge">' +
      scallops +
      '<circle cx="150" cy="150" r="138"/></g>' +
      '<circle class="logo-badge-face" cx="150" cy="150" r="131"/>' +
      '<circle class="logo-badge-dots" cx="150" cy="150" r="124.5"/>' +
      "</svg>"
    );
  }

  /** Slogan ribbon shown right under the top bar on the home page */
  function sloganRibbon(h) {
    if (!h.slogan) return "";
    return (
      '<div class="slogan-ribbon"><p>' +
      '<span class="paw-ico" aria-hidden="true"></span>' +
      esc(h.slogan) +
      '<span class="paw-ico" aria-hidden="true"></span>' +
      "</p></div>"
    );
  }

  /** Edge-to-edge band of real client pet photos under the first card on the home page */
  function petsBand(h) {
    var photos = h.petsPhotos || [];
    if (!photos.length) return "";
    var label = h.petsLabel || "Pets I've watched";
    var imgs = photos
      .map(function (p) {
        return (
          '<img src="' +
          esc(p.src) +
          '" alt="' +
          esc(p.alt || "") +
          '"' +
          (p.focus ? ' style="object-position:' + esc(p.focus) + '"' : "") +
          ' loading="lazy" decoding="async" />'
        );
      })
      .join("");
    return (
      '<section class="pets-band" aria-label="' +
      esc(label) +
      '">' +
      '<span class="pets-band-pill pets-band-top"><span class="paw-ico" aria-hidden="true"></span>' +
      esc(label) +
      "</span>" +
      '<div class="pets-band-row">' +
      imgs +
      "</div>" +
      '<a class="pets-band-pill pets-band-bottom" href="gallery.html">' +
      esc(h.petsCta || "See all photos") +
      "</a></section>"
    );
  }

  /** "Ready to get started?" card: round pet photos peeking over its top edge */
  function ctaPets(data) {
    var photos = (data && data.ctaPets) || [];
    if (!photos.length) return "";
    return (
      '<div class="cta-pets" aria-hidden="true">' +
      photos
        .map(function (p) {
          return (
            '<img src="' +
            esc(p.src) +
            '" alt="" width="112" height="112"' +
            (p.focus ? ' style="object-position:' + esc(p.focus) + '"' : "") +
            ' loading="lazy" decoding="async" />'
          );
        })
        .join("") +
      "</div>"
    );
  }

  /** Opening tag of that card, with the pet photos when there are any */
  function ctaBandOpen(data) {
    var pets = ctaPets(data);
    return '<div class="cta-band' + (pets ? " has-pets" : "") + '">' + pets;
  }

  /** Home page: sections below the first screen fade in gently as they scroll into view */
  function wireReveal(root) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var pending = [];
    root.querySelectorAll(".pets-band, .section").forEach(function (sec) {
      // Anything already on the first screen stays as it is, so nothing flashes on load.
      if (sec.getBoundingClientRect().top < window.innerHeight) return;
      sec.classList.add("reveal");
      pending.push(sec);
    });
    if (!pending.length) return;
    // Plain position check on scroll: a section shows as soon as its top edge is on screen,
    // and anything the visitor has already scrolled past is shown too, so nothing can stay hidden.
    function check() {
      var line = window.innerHeight * 0.94;
      pending = pending.filter(function (sec) {
        if (sec.getBoundingClientRect().top > line) return true;
        sec.classList.add("in");
        return false;
      });
      if (!pending.length) {
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
      }
    }
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    check();
  }

  var OVERNIGHT_RATES_LINK = '<div class="weekly-ask"><a href="overnight-pet-sitting.html">See overnight rates</a></div>';
  var TAXI_RATES_LINK = '<div class="weekly-ask"><a href="pet-transportation.html">See pet taxi rates</a></div>';
  var DAYCARE_RATES_LINK = '<div class="weekly-ask"><a href="in-home-pet-daycare.html">See daycare rates</a></div>';
  var DROP_IN_RATES_LINK = '<div class="weekly-ask"><a href="drop-in-visits.html">See drop-in rates</a></div>';
  var CAT_RATES_LINK = '<div class="weekly-ask"><a href="cat-sitting.html">See cat sitting rates</a></div>';
  var WALK_RATES_LINK = '<p class="weekly-ask"><a href="dog-walking.html">See dog walking rates</a></p>';
  var BATH_RATES_LINK = '<p class="weekly-ask"><a href="dog-baths.html">See dog bath rates</a></p>';

  /** Home section for recurring weekly dog walks */
  function weeklySection(h, biz) {
    if (!h.weeklyTitle) return "";
    var hasPrice = !!h.weeklyPrice;
    // Hearts and the paw are drawn as shapes, so phones cannot swap them for emoji
    var heart =
      '<svg class="weekly-heart" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21s-9.5-6.2-9.5-12.6C2.5 4.6 5 2.5 7.6 2.5c1.8 0 3.4 1 4.4 2.6 1-1.6 2.6-2.6 4.4-2.6 2.6 0 5.1 2.1 5.1 5.9C21.5 14.8 12 21 12 21z"/></svg>';
    var paw =
      '<svg class="weekly-paw" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="7.5" cy="14" rx="3" ry="4"/><ellipse cx="13.5" cy="8" rx="3" ry="4.3"/><ellipse cx="20.5" cy="8" rx="3" ry="4.3"/><ellipse cx="26" cy="14.5" rx="2.9" ry="3.9"/><path d="M16.8 15.5c-4.3 0-8.3 4.6-8.3 8.3 0 2.5 1.9 3.8 4 3.8 1.7 0 2.8-.7 4.3-.7s2.6.7 4.3.7c2.1 0 4-1.3 4-3.8 0-3.7-4-8.3-8.3-8.3z"/></svg>';
    var bullets = (h.weeklyBullets || [])
      .map(function (b) {
        return hasPrice ? "<li>" + heart + "<span>" + esc(b) + "</span></li>" : "<li>" + esc(b) + "</li>";
      })
      .join("");
    var stamp = "";
    if (hasPrice) {
      var scallops = "";
      for (var i = 0; i < 20; i++) {
        var a = (i / 20) * Math.PI * 2;
        scallops +=
          '<circle cx="' +
          (100 + Math.cos(a) * 82).toFixed(1) +
          '" cy="' +
          (100 + Math.sin(a) * 82).toFixed(1) +
          '" r="14.5"/>';
      }
      stamp =
        '<p class="weekly-stamp"><svg class="weekly-stamp-shape" viewBox="0 0 200 200" aria-hidden="true"><g fill="#ffffff">' +
        scallops +
        '<circle cx="100" cy="100" r="84"/></g><circle cx="100" cy="100" r="74" fill="none" stroke="#c4a8e8" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/></svg>' +
        '<span class="weekly-stamp-text">' +
        (h.weeklyPriceTop ? "<small>" + esc(h.weeklyPriceTop) + "</small> " : "") +
        "<b>" +
        esc(h.weeklyPrice) +
        "</b>" +
        (h.weeklyPriceUnit ? " <small>" + esc(h.weeklyPriceUnit) + "</small>" : "") +
        paw +
        "</span></p>";
    }
    var list =
      '<ul class="' +
      (hasPrice ? "weekly-list weekly-points" : "checklist weekly-list") +
      '">' +
      bullets +
      "</ul>";
    var body = hasPrice
      ? '<div class="weekly-stamp-row">' +
        stamp +
        list +
        "</div>" +
        (h.weeklyPriceNote ? '<p class="weekly-note">' + esc(h.weeklyPriceNote) + "</p>" : "")
      : list;
    var textBtn =
      biz.smsHref && h.weeklyCtaText
        ? '<a class="btn btn-secondary" href="' +
          esc(biz.smsHref) +
          '">' +
          esc(h.weeklyCtaText) +
          "</a>"
        : "";
    // Three short steps, then a button straight to the Dog Walking booking page
    var steps = h.weeklySteps || [];
    var how = steps.length
      ? '<div class="weekly-how"><h3>' +
        esc(h.weeklyHowTitle || "How weekly walks work") +
        '</h3><ol class="weekly-steps">' +
        steps
          .map(function (s, i) {
            return (
              '<li><b aria-hidden="true">' +
              (i + 1) +
              "</b><div><strong>" +
              esc(s.title) +
              "</strong><span>" +
              esc(s.text) +
              "</span></div></li>"
            );
          })
          .join("") +
        "</ol></div>"
      : "";
    var canBook = !!(h.weeklyBookCta && h.weeklyBookUrl);
    var mainBtn = canBook
      ? '<a class="btn btn-primary weekly-book" href="' +
        esc(h.weeklyBookUrl) +
        '" target="_blank" rel="noopener noreferrer">' +
        paw +
        esc(h.weeklyBookCta) +
        "</a>"
      : '<a class="btn btn-primary" href="contact.html">' + esc(h.weeklyCta || "Ask about weekly walks") + "</a>";
    var askLink =
      canBook && h.weeklyAsk
        ? '<p class="weekly-ask"><a href="contact.html">' + esc(h.weeklyAsk) + "</a></p>"
        : "";
    return (
      '<section class="section section-tight" id="weekly-walks"><div class="container"><div class="area-banner weekly-band">' +
      '<span class="section-label">' +
      esc(h.weeklyLabel) +
      "</span><h2>" +
      esc(h.weeklyTitle) +
      '</h2><p class="lead" style="margin:0.75rem auto 0">' +
      esc(h.weeklyLead) +
      "</p>" +
      body +
      WALK_RATES_LINK +
      how +
      '<div class="btn-row" style="justify-content:center">' +
      mainBtn +
      textBtn +
      "</div>" +
      askLink +
      "</div></div></section>"
    );
  }

  /** Small drawn icons for the footer (shapes, so phones cannot swap them for emoji) */
  var FOOTER_ICONS = {
    phone:
      '<path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/>',
    mail:
      '<path fill="currentColor" d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>',
    person:
      '<path fill="currentColor" d="M12 12c2.2 0 4-1.8 4-4s-1.8-4-4-4-4 1.8-4 4 1.8 4 4 4zm0 2c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4z"/>',
    instagram:
      '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<circle cx="17.2" cy="6.8" r="1.3" fill="currentColor"/>',
    facebook:
      '<path fill="currentColor" d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.6-1.5h1.4V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.1v3h2.5V21h2.9z"/>',
    tiktok:
      '<path fill="currentColor" transform="translate(2.4 2.4) scale(.8)" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>',
    heart:
      '<path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>'
  };

  function footerIcon(name) {
    var shape = FOOTER_ICONS[String(name || "").toLowerCase()];
    return shape ? '<svg viewBox="0 0 24 24" aria-hidden="true">' + shape + "</svg>" : "";
  }

  /** Footer: centered logo and name, page links as buttons, contact details with icons, social buttons */
  function renderFooter(biz) {
    var year = new Date().getFullYear();
    var pages = [
      ["index.html", "Home"],
      ["about.html", "About"],
      ["services.html", "Services"],
      ["training.html", "Certificates"],
      ["gallery.html", "Gallery"],
      ["contact.html", "Contact"]
    ];
    var social = ((biz && biz.social) || [])
      .map(function (s) {
        return (
          '<a href="' +
          esc(s.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          footerIcon(s.name) +
          "<span>" +
          esc(s.name) +
          "</span></a>"
        );
      })
      .join("");
    return (
      '<footer class="site-footer"><div class="container">' +
      '<div class="ft-brand">' +
      '<img src="' +
      esc(biz.logoSmall || biz.logo || "assets/logo-main.png") +
      '" alt="" width="240" height="240" loading="lazy" decoding="async" />' +
      "<h3>" +
      esc(biz.name) +
      "</h3><p>" +
      esc(biz.tagline) +
      "</p></div>" +
      '<nav class="ft-nav" aria-label="Explore">' +
      pages
        .map(function (p) {
          return '<a href="' + p[0] + '">' + p[1] + "</a>";
        })
        .join("") +
      "</nav>" +
      '<div class="ft-contact">' +
      '<a href="' +
      esc(biz.phoneHref) +
      '">' +
      footerIcon("phone") +
      "<span>" +
      esc(biz.phone) +
      "</span></a>" +
      '<a class="ft-mail" href="mailto:' +
      esc(biz.email) +
      '">' +
      footerIcon("mail") +
      "<span>" +
      esc(biz.email).replace("@", "<wbr>@") +
      "</span></a>" +
      '<span class="ft-owner">' +
      footerIcon("person") +
      "<span>" +
      esc(biz.owner) +
      "</span></span>" +
      "</div>" +
      (social ? '<div class="ft-social">' + social + "</div>" : "") +
      '<div class="footer-bottom">' +
      '<i class="ft-paw" aria-hidden="true"><span class="paw-ico"></span></i>' +
      "<span>© " +
      year +
      " " +
      esc(biz.name) +
      ". All rights reserved.</span>" +
      '<span class="ft-made">Made with <i class="ft-heart" role="img" aria-label="love">' +
      footerIcon("heart") +
      "</i> for pets &amp; their people</span></div>" +
      "</div></footer>"
    );
  }

  function formatPriceBlock(s) {
    var note = s.priceNote ? String(s.priceNote).trim() : "";
    var unit = s.priceUnit ? String(s.priceUnit).trim() : "";
    var amount = s.price ? String(s.price).trim() : "";
    if (!note && !unit) {
      return (
        '<div class="price-block price-block-solo">' +
        '<span class="price-amount">' +
        esc(amount) +
        "</span></div>"
      );
    }
    return (
      '<div class="price-block">' +
      (note
        ? '<span class="price-prefix">' + esc(note) + "</span>"
        : "") +
      '<span class="price-amount">' +
      esc(amount) +
      "</span>" +
      (unit
        ? '<span class="price-unit">' + esc(unit) + "</span>"
        : "") +
      "</div>"
    );
  }

  function priceLabel(s) {
    var parts = [];
    if (s.priceNote) parts.push(String(s.priceNote).toLowerCase());
    if (s.price) parts.push(s.price);
    if (s.priceUnit) parts.push(s.priceUnit);
    return parts.join(" ");
  }

  function serviceCard(s, longDesc, biz) {
    var desc = longDesc ? s.descriptionLong || s.description : s.description;
    var emphasis =
      longDesc && s.descriptionEmphasis
        ? "<strong>" + esc(s.descriptionEmphasis) + "</strong> "
        : !longDesc && s.descriptionEmphasis
          ? '<span class="service-chip">' +
            esc(s.descriptionEmphasis) +
            "</span>"
          : "";
    var book = bookAttrs(biz || {});
    var btnLabel = s.button || "View Availability";
    var btn =
      '<a class="btn btn-primary" href="' +
      esc(book.href) +
      '"' +
      book.target +
      ">" +
      esc(btnLabel) +
      "</a>";
    var cardClass = longDesc
      ? "price-card price-card-detail"
      : "price-card price-card-compact";
    return (
      '<article class="' +
      cardClass +
      '">' +
      '<img class="service-photo" src="' +
      esc(s.image) +
      '" alt="' +
      esc(s.name) +
      '" loading="lazy" decoding="async" />' +
      "<h3>" +
      esc(s.name) +
      "</h3>" +
      formatPriceBlock(s) +
      (emphasis && longDesc
        ? "<p>" + emphasis + esc(desc) + "</p>"
        : emphasis && !longDesc
          ? emphasis + "<p>" + esc(desc) + "</p>"
          : "<p>" + esc(desc) + "</p>") +
      btn +
      (s.id === "overnight" ? OVERNIGHT_RATES_LINK : "") +
      (s.id === "dropin" ? DROP_IN_RATES_LINK : "") +
      (s.id === "extended-day" ? DAYCARE_RATES_LINK : "") +
      (s.id === "taxi" ? TAXI_RATES_LINK : "") +
      (s.id === "walking" ? '<div class="weekly-ask"><a href="dog-walking.html">See dog walking rates</a></div>' : "") +
      "</article>"
    );
  }

  /** Services page: price list on top, then one block per service (photo rows on wide screens, opening rows on phones) */
  function servicesList(data, p, biz) {
    var list = data.services || [];
    var book = bookAttrs(biz || {});
    var hasDigit = function (s) {
      return /\d/.test(String(s.price || ""));
    };
    var extraNote =
      p.extraPets && p.extraPets.length
        ? '<div class="svc-extra-note"><strong>' +
          esc(p.extraPetsTitle || "Additional pets") +
          "</strong>" +
          p.extraPets
            .map(function (x) {
              return "<div><b>" + esc(x.amount) + "</b><span>" + esc(x.services) + "</span></div>";
            })
            .join("") +
          "</div>"
        : "";
    var menu =
      '<nav class="svc-menu" aria-label="' +
      esc(p.pricesTitle || "Prices") +
      '"><h2>' +
      esc(p.pricesTitle || "Prices") +
      "</h2>" +
      list
        .map(function (s) {
          return (
            '<a href="#svc-' +
            esc(s.id) +
            '"><span>' +
            esc(s.name) +
            '</span><i aria-hidden="true"></i><em>' +
            (s.priceNote ? "<small>from </small>" : "") +
            esc(s.price) +
            (s.priceUnit ? " <small>" + esc(s.priceUnit) + "</small>" : "") +
            "</em></a>"
          );
        })
        .join("") +
      extraNote +
      (p.pricesHint ? "<p>" + esc(p.pricesHint) + "</p>" : "") +
      "</nav>";
    var items = list
      .map(function (s, i) {
        var open = i === 0;
        var image = s.detailImage || s.image;
        var pts = (s.points || [])
          .map(function (t) {
            return "<li>" + esc(t) + "</li>";
          })
          .join("");
        var note = s.priceNote ? "<small>" + esc(s.priceNote) + "</small>" : "";
        var unit = s.priceUnit ? "<span>" + esc(s.priceUnit) + "</span>" : "";
        var word = hasDigit(s) ? "" : " svc-price-word";
        return (
          '<article class="svc' +
          (open ? " is-open" : "") +
          (s.extraPet ? " svc-has-extra" : "") +
          '" id="svc-' +
          esc(s.id) +
          '">' +
          '<h3 class="svc-head-h"><button class="svc-head" type="button" aria-expanded="' +
          (open ? "true" : "false") +
          '" aria-controls="svc-body-' +
          esc(s.id) +
          '"><img class="svc-thumb" src="' +
          esc(image) +
          '" alt="" loading="lazy" decoding="async" />' +
          '<span class="svc-head-name">' +
          esc(s.name) +
          '</span><span class="svc-head-price' +
          word +
          '">' +
          note +
          "<b>" +
          esc(s.priceBadge || s.price) +
          "</b>" +
          unit +
          (s.extraPet
            ? '<span class="svc-head-extra">' + esc(s.extraPet) + " " + esc(s.extraPetLabel || p.extraPetShort || "extra pet") + "</span>"
            : "") +
          '</span><span class="svc-chev" aria-hidden="true"></span></button></h3>' +
          '<div class="svc-body" id="svc-body-' +
          esc(s.id) +
          '"><div class="svc-pic"><img class="svc-photo" src="' +
          esc(image) +
          '" alt="' +
          esc(s.name) +
          '" loading="lazy" decoding="async" /><div class="svc-badge' +
          word +
          '">' +
          note +
          "<b>" +
          esc(s.priceBadge || s.price) +
          "</b>" +
          unit +
          '</div></div><div class="svc-text"><h3 class="svc-title">' +
          esc(s.name) +
          "</h3>" +
          (s.extraPet
            ? '<p class="svc-extra">' + esc(s.extraPet) + " " + esc(s.extraPetLabel || p.extraPetLabel || "per extra pet") + "</p>"
            : "") +
          (pts ? '<ul class="svc-points">' + pts + "</ul>" : "") +
          (pts && s.descriptionLong
            ? '<details class="svc-more"><summary>' +
              esc(p.readMoreLabel || "Read more") +
              "</summary><p>" +
              esc(s.descriptionLong) +
              "</p></details>"
            : '<p class="svc-long">' + esc(s.descriptionLong || s.description) + "</p>") +
          '<a class="btn btn-primary" href="' +
          esc(book.href) +
          '"' +
          book.target +
          ">" +
          esc(s.button || "View Availability") +
          "</a>" +
          (s.id === "walking" ? WALK_RATES_LINK : "") +
          (s.id === "baths" ? BATH_RATES_LINK : "") +
          (s.id === "overnight" ? OVERNIGHT_RATES_LINK : "") +
          (s.id === "dropin" ? DROP_IN_RATES_LINK + CAT_RATES_LINK : "") +
          (s.id === "extended-day" ? DAYCARE_RATES_LINK : "") +
          (s.id === "taxi" ? TAXI_RATES_LINK : "") +
          "</div></div></article>"
        );
      })
      .join("");
    return (
      '<section class="section section-tight"><div class="container">' +
      menu +
      '<div class="svc-list">' +
      items +
      "</div></div></section>"
    );
  }

  /** Services page: rows open and close on phones; a price-list line jumps to its service and opens it */
  function wireServices(root) {
    function setOpen(item, open) {
      item.classList.toggle("is-open", open);
      var b = item.querySelector(".svc-head");
      if (b) b.setAttribute("aria-expanded", open ? "true" : "false");
    }
    function goTo(item, smooth) {
      setOpen(item, true);
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      item.scrollIntoView({ behavior: smooth && !calm ? "smooth" : "auto", block: "start" });
    }
    root.addEventListener("click", function (e) {
      var t = e.target;
      var head = t.closest && t.closest(".svc-head");
      if (head) {
        var item = head.closest(".svc");
        setOpen(item, !item.classList.contains("is-open"));
        return;
      }
      var link = t.closest && t.closest(".svc-menu a");
      if (!link) return;
      var target = document.getElementById(link.getAttribute("href").slice(1));
      if (!target) return;
      e.preventDefault();
      goTo(target, true);
      if (window.history && history.replaceState) history.replaceState(null, "", link.getAttribute("href"));
    });
    if (/^#svc-/.test(location.hash)) {
      var first = document.getElementById(location.hash.slice(1));
      if (first) goTo(first, false);
    }
  }

  function cityChips(cities) {
    return (cities || [])
      .map(function (c) {
        return '<span class="city-chip">' + esc(c) + "</span>";
      })
      .join("");
  }

  function processSteps(steps) {
    return (steps || [])
      .map(function (p) {
        return (
          '<article class="process-step"><div class="step-num">' +
          esc(String(p.num == null ? "" : p.num).replace(/^0+(?=\d)/, "")) +
          "</div><h3>" +
          esc(p.title) +
          "</h3><p>" +
          esc(p.text) +
          "</p></article>"
        );
      })
      .join("");
  }

  /** The Google "G", drawn as shapes */
  function googleG(px) {
    return (
      '<svg class="rv-g" width="' + px + '" height="' + px + '" viewBox="0 0 48 48" aria-hidden="true">' +
      '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>' +
      '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>' +
      '<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>' +
      '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>'
    );
  }

  /** Small white tag that says a review came from Google */
  function googleTag() {
    return '<span class="review-source">' + googleG(14) + "Google review</span>";
  }

  /** Home page: one Google review in a wide spotlight card above the others */
  function featuredReview(h) {
    var f = h.featuredReview;
    if (!f || !f.quote) return "";
    return (
      '<article class="review-spotlight"><div class="review-spotlight-head">' +
      '<span class="review-spotlight-g">' +
      googleG(30) +
      '</span><div><div class="stars" aria-hidden="true">★★★★★</div><span class="review-spotlight-label">' +
      esc(f.label || "5-star Google review") +
      "</span></div></div><blockquote>“" +
      esc(f.quote) +
      '”</blockquote><div class="review-spotlight-foot"><cite>' +
      esc(f.author) +
      "</cite>" +
      (f.url
        ? '<a href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(f.linkLabel || "See it on Google") + PROOF_ICONS.chevron + "</a>"
        : "") +
      "</div></article>"
    );
  }

  /** Home page: lavender card inviting past clients to leave a Google review */
  function reviewInvite(h) {
    if (!h.reviewInviteUrl) return "";
    var g = function (px) {
      return (
        '<svg class="rv-g" width="' + px + '" height="' + px + '" viewBox="0 0 48 48" aria-hidden="true">' +
        '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>' +
        '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>' +
        '<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>' +
        '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>'
      );
    };
    return (
      '<div class="review-invite"><div class="review-invite-badge">' +
      g(40) +
      '</div><div class="review-invite-text"><div class="stars" aria-hidden="true">★★★★★</div><h3>' +
      esc(h.reviewInviteTitle) +
      "</h3><p>" +
      esc(h.reviewInviteText) +
      '</p></div><a class="btn btn-primary review-invite-btn" href="' +
      esc(h.reviewInviteUrl) +
      '" target="_blank" rel="noopener">' +
      g(20) +
      esc(h.reviewInviteButton) +
      "</a></div>"
    );
  }

  function reviewCards(reviews, limit) {
    var list = reviews || [];
    if (limit) list = list.slice(0, limit);
    return list
      .map(function (r) {
        return (
          '<article class="review-card' +
          (r.source === "google" ? " is-google" : "") +
          '"><div class="stars" aria-hidden="true">★★★★★</div>' +
          (r.source === "google" ? googleTag() : "") +
          "<blockquote>“" +
          esc(r.quote) +
          "”</blockquote>" +
          '<cite><span class="cite-dash">— </span>' +
          esc(r.author) +
          "</cite></article>"
        );
      })
      .join("");
  }

  function wireNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".nav-list");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /** Phones and tablets can send a text message straight from a link; most computers cannot. */
  function canText(biz) {
    if (!biz || !biz.smsHref) return false;
    var coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    var mobileUa = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
    return coarse || mobileUa || window.innerWidth <= 700;
  }

  /** sms: link with the message already typed (works on iPhone and Android) */
  function smsLink(biz, text) {
    return biz.smsHref + "?&body=" + encodeURIComponent(text || "");
  }

  function wireContactForm(biz, c) {
    var form = document.getElementById("contact-form");
    if (!form) return;
    c = c || {};
    var textBtn = form.querySelector(".form-send-text");
    var emailBtn = form.querySelector(".form-send-email");
    var hint = document.getElementById("form-hint");
    var mode = "text";
    if (!canText(biz)) {
      // Computer: email is the main button, the text button is hidden
      mode = "email";
      if (textBtn) textBtn.style.display = "none";
      if (emailBtn) emailBtn.className = "btn btn-primary form-send-email";
      if (hint && c.formHintEmail) hint.textContent = c.formHintEmail;
    }
    [textBtn, emailBtn].forEach(function (btn) {
      if (!btn) return;
      btn.addEventListener("click", function () {
        mode = btn.getAttribute("data-send");
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.querySelector('[name="name"]') || {}).value || "";
      var email = (form.querySelector('[name="email"]') || {}).value || "";
      var phone = (form.querySelector('[name="phone"]') || {}).value || "";
      var service = (form.querySelector('[name="service"]') || {}).value || "";
      var message = (form.querySelector('[name="message"]') || {}).value || "";
      var success = document.getElementById("form-success");
      if (mode === "text") {
        var text =
          "Hi Amber! This is " +
          name +
          ". I'm interested in: " +
          service +
          ".\n" +
          message +
          (phone ? "\nBest phone: " + phone : "") +
          (email ? "\nEmail: " + email : "");
        window.location.href = smsLink(biz, text);
        if (success)
          success.textContent =
            "Your text is ready in your messages app, so hit send when it looks good!";
      } else {
        var subject = encodeURIComponent("Pet care inquiry from " + name);
        var body = encodeURIComponent(
          "Name: " +
            name +
            "\nEmail: " +
            email +
            "\nPhone: " +
            phone +
            "\nService: " +
            service +
            "\n\n" +
            message
        );
        window.location.href =
          "mailto:" + biz.email + "?subject=" + subject + "&body=" + body;
        if (success)
          success.textContent =
            "Your email draft should be ready, so hit send when it looks good!";
      }
      if (success) success.classList.add("show");
    });
  }

  /** Phone-only bar fixed to the bottom of the screen: Book online + Text Amber */
  function addMobileBar(biz, c) {
    if (document.getElementById("mobile-cta")) return;
    var book = bookAttrs(biz);
    var textBtn = biz.smsHref
      ? '<a class="btn btn-secondary" href="' +
        esc(smsLink(biz, biz.textGreeting || "")) +
        '">' +
        esc((c && c.textCta) || "Text Amber") +
        "</a>"
      : "";
    document.body.insertAdjacentHTML(
      "beforeend",
      '<div class="mobile-cta" id="mobile-cta">' +
        '<a class="btn btn-primary" href="' +
        esc(book.href) +
        '"' +
        book.target +
        '><span class="paw-ico" aria-hidden="true"></span>' +
        esc(book.label) +
        "</a>" +
        textBtn +
        "</div>"
    );
    document.body.classList.add("has-mobile-cta");
    var bar = document.getElementById("mobile-cta");
    // Appears once the visitor has scrolled past the first buttons on the page
    function update() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      bar.classList.toggle("show", y > 320);
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /** Home page, phones only: slim service rows that open the service on the Services page */
  function homeServiceRows(list) {
    return (
      '<div class="home-svc-rows">' +
      (list || [])
        .map(function (s) {
          var word = !/\d/.test(String(s.price || ""));
          return (
            '<a class="home-svc-row" href="services.html#svc-' +
            esc(s.id) +
            '"><img src="' +
            esc(s.image) +
            '" alt="" loading="lazy" decoding="async" /><span class="home-svc-name">' +
            esc(s.name) +
            '</span><span class="home-svc-price' +
            (word ? " home-svc-word" : "") +
            '">' +
            (s.priceNote ? "<small>" + esc(s.priceNote) + "</small>" : "") +
            "<b>" +
            esc(s.priceBadge || s.price) +
            "</b>" +
            (s.priceUnit ? "<span>" + esc(s.priceUnit) + "</span>" : "") +
            '</span><span class="home-svc-go" aria-hidden="true">›</span></a>' +
            (s.id === "overnight" ? '<div class="weekly-ask" style="text-align:center;margin:0"><a href="overnight-pet-sitting.html" style="display:inline-block;padding:0.4rem 0.8rem">See overnight rates</a></div>' : "") +
            (s.id === "dropin" ? '<div class="weekly-ask" style="text-align:center;margin:0"><a href="drop-in-visits.html" style="display:inline-block;padding:0.4rem 0.8rem">See drop-in rates</a></div>' : "") +
            (s.id === "extended-day" ? '<div class="weekly-ask" style="text-align:center;margin:0"><a href="in-home-pet-daycare.html" style="display:inline-block;padding:0.4rem 0.8rem">See daycare rates</a></div>' : "") +
            (s.id === "walking" ? '<div class="weekly-ask" style="text-align:center;margin:0"><a href="dog-walking.html" style="display:inline-block;padding:0.4rem 0.8rem">See dog walking rates</a></div>' : "")
          );
        })
        .join("") +
      "</div>"
    );
  }

  /** Home page, phones only: button that shows the reviews after the first three */
  function homeReviewsMore(h, reviews) {
    var n = (reviews || []).length;
    if (n <= 3 || !h.reviewsMoreLabel) return "";
    return (
      '<button class="btn btn-secondary home-reviews-more" type="button">' +
      esc(String(h.reviewsMoreLabel).replace("{count}", n)) +
      "</button>"
    );
  }

  function fillHome(data) {
    var h = data.home;
    var biz = data.business;
    var root = document.getElementById("page-root");
    if (!root) return;

    var book = bookAttrs(biz);
    var allServices = data.services || [];
    var featured = allServices.filter(function (s) {
      return s.featured;
    });
    if (!featured.length) featured = allServices.slice(0, 4);
    var servicesHtml = featured
      .map(function (s) {
        return serviceCard(s, false, biz);
      })
      .join("");

    root.innerHTML =
      sloganRibbon(h) +
      '<section class="hero"><div class="container hero-grid">' +
      '<div class="hero-copy' +
      (h.heroReview && h.heroReview.quote ? " has-proof" : "") +
      '">' +
      '<div class="hero-badge">' +
      esc(h.badge) +
      "</div>" +
      "<h1>" +
      esc(h.title) +
      " <em>" +
      esc(h.titleEm) +
      "</em></h1>" +
      (h.offer ? '<p class="hero-offer">' + esc(h.offer) + "</p>" : "") +
      '<p class="lead">' +
      esc(h.lead) +
      "</p>" +
      '<div class="btn-row">' +
      '<a class="btn btn-primary" href="' +
      esc(book.href) +
      '"' +
      book.target +
      ">" +
      esc(h.ctaPrimary) +
      "</a>" +
      '<a class="btn btn-secondary" href="services.html">' +
      esc(h.ctaSecondary) +
      "</a></div>" +
      heroProof(h, data.reviews) +
      "</div>" +
      '<div class="hero-card logo-badge"><div class="logo-badge-inner">' +
      logoBadgeArt() +
      '<img src="' +
      esc(biz.logo) +
      '" alt="' +
      esc(biz.name) +
      '" /></div></div></div></section>' +
      petsBand(h) +
      '<section class="section section-tight" id="services"><div class="container text-center">' +
      '<span class="section-label">' +
      esc(h.servicesLabel) +
      "</span><h2>" +
      esc(h.servicesTitle) +
      '</h2><p class="lead">' +
      esc(h.servicesLead) +
      '</p><div class="price-grid price-grid-featured' +
      (featured.length === 5 ? " price-grid-five" : "") +
      '">' +
      servicesHtml +
      "</div>" +
      homeServiceRows(featured) +
      '<div class="btn-row" style="justify-content:center">' +
      '<a class="btn btn-secondary" href="services.html">See all services</a>' +
      '<a class="btn btn-primary" href="' +
      esc(book.href) +
      '"' +
      book.target +
      ">View Availability</a></div></div></section>" +
      weeklySection(h, biz) +
      '<section class="section area-sec"><div class="container"><div class="area-banner">' +
      '<span class="section-label">' +
      esc(h.areaLabel) +
      "</span><h2>" +
      esc(h.areaTitle) +
      '</h2><p class="lead" style="margin:0.75rem auto 0">' +
      esc(h.areaLead) +
      '</p><p style="margin-top:1.25rem;font-weight:800;color:var(--purple-deep)">' +
      esc(h.areaSubtitle) +
      '</p><div class="city-grid">' +
      cityChips(data.cities) +
      '</div><p style="margin-top:1.75rem;color:var(--text-muted)">' +
      esc(h.areaNote) +
      '</p><div class="btn-row" style="justify-content:center;margin-top:1rem">' +
      '<a class="btn btn-primary" href="contact.html">' +
      esc(h.areaCta) +
      "</a></div></div></div></section>" +
      '<section class="section section-tight process-sec"><div class="container text-center">' +
      '<span class="section-label">' +
      esc(h.processLabel) +
      "</span><h2>" +
      esc(h.processTitle) +
      '</h2><p class="lead">' +
      esc(h.processLead) +
      '</p><div class="process-grid">' +
      processSteps(data.process) +
      "</div></div></section>" +
      '<section class="section reviews-sec" id="reviews"><div class="container text-center">' +
      '<span class="section-label">' +
      esc(h.reviewsLabel) +
      "</span><h2>" +
      esc(h.reviewsTitle) +
      "</h2>" +
      featuredReview(h) +
      '<div class="review-grid">' +
      reviewCards(data.reviews) +
      "</div>" +
      homeReviewsMore(h, data.reviews) +
      reviewInvite(h) +
      "</div></section>" +
      '<section class="section section-tight"><div class="container">' +
      ctaBandOpen(data) +
      "<h2>" +
      esc(h.ctaBandTitle) +
      "</h2><p>" +
      esc(h.ctaBandLead) +
      '</p><div class="btn-row">' +
      '<a class="btn btn-primary" href="' +
      esc(book.href) +
      '"' +
      book.target +
      ">" +
      esc(h.ctaBandPrimary) +
      "</a>" +
      '<a class="btn btn-secondary" href="' +
      esc(biz.phoneHref) +
      '">' +
      esc(h.ctaBandSecondary) +
      "</a></div></div></div></section>";
    var moreBtn = root.querySelector(".home-reviews-more");
    if (moreBtn) {
      moreBtn.addEventListener("click", function () {
        var grid = root.querySelector(".reviews-sec .review-grid");
        if (grid) grid.classList.add("is-all");
        moreBtn.hidden = true;
      });
    }
    // The link under the short review at the top also opens the reviews that phones tuck away
    var heroMore = root.querySelector(".hero-review-more");
    if (heroMore) {
      heroMore.addEventListener("click", function () {
        var grid = root.querySelector(".reviews-sec .review-grid");
        if (grid) grid.classList.add("is-all");
        if (moreBtn) moreBtn.hidden = true;
      });
    }
    wireReveal(root);
  }

  /** About page: photo, facts and pet photos beside Amber's story in headed parts */
  function aboutBlock(data, a, biz, book) {
    var story = a.ownerStory || [];
    var parts = a.storyParts && a.storyParts.length ? a.storyParts : [{ title: "", paragraphs: story.length }];
    var at = 0;
    var partsHtml = parts
      .map(function (p) {
        var ps = story.slice(at, at + (p.paragraphs || 0));
        at += p.paragraphs || 0;
        if (!ps.length) return "";
        return (
          '<div class="about-v2-part">' +
          (p.title ? "<h3>" + esc(p.title) + "</h3>" : "") +
          ps
            .map(function (t) {
              return "<p>" + esc(t) + "</p>";
            })
            .join("") +
          "</div>"
        );
      })
      .join("");
    // any paragraphs the parts did not cover still show
    var rest = story
      .slice(at)
      .map(function (t) {
        return "<p>" + esc(t) + "</p>";
      })
      .join("");
    if (rest) partsHtml += '<div class="about-v2-part">' + rest + "</div>";
    var facts = (a.facts || [])
      .map(function (t) {
        return "<li>" + esc(t) + "</li>";
      })
      .join("");
    var pets = ((data.home && data.home.petsPhotos) || [])
      .slice(0, 4)
      .map(function (p) {
        return (
          '<img src="' +
          esc(p.src) +
          '" alt="' +
          esc(p.alt || "Happy pet") +
          '"' +
          (p.focus ? ' style="object-position:' + esc(p.focus) + '"' : "") +
          ' loading="lazy" decoding="async" />'
        );
      })
      .join("");
    var bullets = (a.bullets || [])
      .map(function (b) {
        return "<li>" + esc(b) + "</li>";
      })
      .join("");
    return (
      '<section class="section section-tight"><div class="container about-v2">' +
      '<div class="about-v2-side">' +
      (a.ownerPhoto
        ? '<img class="about-v2-photo" src="' +
          esc(a.ownerPhoto) +
          '" alt="' +
          esc(a.ownerPhotoAlt || a.ownerLabel || biz.name) +
          '" />'
        : "") +
      (facts
        ? '<div class="about-v2-box about-v2-factsbox"><h3>' +
          esc(a.factsTitle || "At a glance") +
          '</h3><ul class="about-v2-facts">' +
          facts +
          "</ul></div>"
        : "") +
      (pets
        ? '<div class="about-v2-box about-v2-petsbox"><h3>' +
          esc(a.petsTitle || "Pets I've watched") +
          '</h3><div class="about-v2-pets">' +
          pets +
          '</div><a class="about-v2-more" href="gallery.html">' +
          esc(a.petsCta || "See all photos") +
          " →</a></div>"
        : "") +
      "</div>" +
      '<div class="about-v2-main"><span class="about-v2-label">' +
      esc(a.ownerLabel) +
      "</span><h2>" +
      esc(a.ownerTitle) +
      '</h2><p class="about-v2-bio">' +
      esc(a.ownerBio) +
      '</p><div class="about-v2-btns">' +
      '<a class="btn btn-primary" href="' +
      esc(book.href) +
      '"' +
      book.target +
      ">Book a free meet &amp; greet</a>" +
      '<a class="btn btn-secondary" href="services.html">View services</a></div>' +
      partsHtml +
      (a.ownerSignOff ? '<p class="about-v2-sign">' + esc(a.ownerSignOff) + "</p>" : "") +
      (a.ownerSignature ? '<p class="about-v2-signature">' + esc(a.ownerSignature) + "</p>" : "") +
      (bullets ? '<ul class="about-v2-check">' + bullets + "</ul>" : "") +
      "</div></div></section>"
    );
  }

  function fillAbout(data) {
    var a = data.about;
    var biz = data.business;
    var book = bookAttrs(biz);
    var root = document.getElementById("page-root");
    var bullets = (a.bullets || [])
      .map(function (b) {
        return "<li>" + esc(b) + "</li>";
      })
      .join("");
    var story = (a.ownerStory || [])
      .map(function (p) {
        return '<p class="about-story-p">' + esc(p) + "</p>";
      })
      .join("");
    var signOff = a.ownerSignOff
      ? '<p class="about-signoff">' + esc(a.ownerSignOff) + "</p>"
      : "";
    var signature = a.ownerSignature
      ? '<p class="about-signature">' + esc(a.ownerSignature) + "</p>"
      : "";
    var aboutImg = a.ownerPhoto || biz.logo;
    var aboutImgAlt = a.ownerPhotoAlt || a.ownerLabel || biz.name;
    var aboutPhotoBlock = a.ownerPhoto
      ? '<div class="about-photo-wrap">' +
        '<img class="about-photo" src="' +
        esc(a.ownerPhoto) +
        '" alt="' +
        esc(aboutImgAlt) +
        '" />' +
        "</div>"
      : "";

    root.innerHTML =
      '<section class="page-hero"><div class="container">' +
      '<span class="section-label">' +
      esc(a.label) +
      "</span><h1>" +
      esc(a.title) +
      '</h1><p class="lead">' +
      esc(a.lead) +
      "</p></div></section>" +
      aboutBlock(data, a, biz, book) +
      '<section class="section about-reviews"><div class="container text-center">' +
      '<span class="section-label">' +
      esc(a.reviewsLabel) +
      "</span><h2>" +
      esc(a.reviewsTitle) +
      '</h2><div class="review-grid">' +
      reviewCards(data.reviews, 3) +
      '</div><div class="btn-row" style="justify-content:center">' +
      '<a class="btn btn-secondary" href="services.html">See all services</a></div></div></section>' +
      '<section class="section section-tight"><div class="container"><div class="area-banner">' +
      '<span class="section-label">' +
      esc(a.areaLabel) +
      "</span><h2>" +
      esc(a.areaTitle) +
      '</h2><p class="lead" style="margin:0.75rem auto 0">' +
      esc(a.areaLead) +
      '</p><div class="city-grid">' +
      cityChips(data.cities) +
      "</div></div></div></section>";
  }

  function fillServices(data) {
    var faq = document.getElementById("service-faq-template");
    var p = data.servicesPage;
    var biz = data.business;
    var book = bookAttrs(biz);
    var root = document.getElementById("page-root");
    root.innerHTML =
      '<section class="page-hero"><div class="container">' +
      '<span class="section-label">' +
      esc(p.label) +
      "</span><h1>" +
      esc(p.title) +
      '</h1><p class="lead">' +
      esc(p.lead) +
      "</p></div></section>" +
      servicesList(data, p, biz) +
      (faq ? faq.innerHTML : "") +
      '<section class="section"><div class="container text-center">' +
      '<span class="section-label">' +
      esc(p.processLabel) +
      "</span><h2>" +
      esc(p.processTitle) +
      '</h2><p class="lead">' +
      esc(p.processLead) +
      '</p><div class="process-grid">' +
      processSteps(data.process) +
      "</div></div></section>" +
      '<section class="section section-tight"><div class="container">' +
      ctaBandOpen(data) +
      "<h2>" +
      esc(p.ctaTitle) +
      "</h2><p>" +
      esc(p.ctaLead) +
      '</p><div class="btn-row">' +
      '<a class="btn btn-primary" href="' +
      esc(book.href) +
      '"' +
      book.target +
      ">Book a free meet &amp; greet</a>" +
      '<a class="btn btn-secondary" href="' +
      esc(biz.phoneHref) +
      '">' +
      esc(biz.phone) +
      "</a></div></div></div></section>";
    wireServices(root);
  }

  function fillContact(data) {
    var c = data.contactPage;
    var biz = data.business;
    var book = bookAttrs(biz);
    var hasBooking = !!(biz.bookingUrl && String(biz.bookingUrl).trim());
    var root = document.getElementById("page-root");
    var options = (data.services || [])
      .map(function (s) {
        var detail = priceLabel(s);
        var label = detail ? s.name + " (" + detail + ")" : s.name;
        return (
          '<option value="' +
          esc(s.name) +
          '">' +
          esc(label) +
          "</option>"
        );
      })
      .join("");
    options +=
      '<option value="Not sure / meet &amp; greet">Not sure / meet &amp; greet</option>';

    var bookingBanner = hasBooking
      ? '<div class="container" style="margin-bottom:1.5rem"><div class="cta-band book-steps">' +
        '<div class="bk-seal" aria-hidden="true"><span class="paw-ico"></span></div>' +
        "<h2>Book online anytime</h2>" +
        "<p>Send me a request online, and I'll reach out personally to confirm everything.</p>" +
        '<ol class="bk-steps">' +
        '<li><b aria-hidden="true">1</b>Send a request</li>' +
        '<li><b aria-hidden="true">2</b>I reach out</li>' +
        '<li><b aria-hidden="true">3</b>Free meet &amp; greet</li>' +
        "</ol>" +
        '<div class="btn-row"><a class="btn btn-primary" href="' +
        esc(book.href) +
        '"' +
        book.target +
        '><span class="paw-ico" aria-hidden="true"></span>' +
        esc(book.label) +
        "</a></div></div></div>"
      : "";

    root.innerHTML =
      '<section class="page-hero"><div class="container">' +
      '<span class="section-label">' +
      esc(c.label) +
      "</span><h1>" +
      esc(c.title) +
      '</h1><p class="lead">' +
      esc(c.lead) +
      "</p></div></section>" +
      bookingBanner +
      '<section class="section section-tight"><div class="container contact-grid">' +
      '<div class="contact-card contact-card-purple"><h3>' +
      esc(c.cardTitle) +
      "</h3>" +
      '<div class="contact-line"><div class="icon icon-phone" aria-hidden="true"></div><div><strong>Phone / text</strong>' +
      '<a href="' +
      esc(biz.phoneHref) +
      '">' +
      esc(biz.phone) +
      "</a></div></div>" +
      '<div class="contact-line"><div class="icon icon-mail" aria-hidden="true"></div><div><strong>Email</strong>' +
      '<a href="mailto:' +
      esc(biz.email) +
      '">' +
      esc(biz.email) +
      "</a></div></div>" +
      '<div class="contact-line"><div class="icon icon-heart" aria-hidden="true"></div><div><strong>Owner</strong><span>' +
      esc(biz.owner) +
      " · " +
      esc(biz.name) +
      "</span></div></div>" +
      '<div class="contact-line"><div class="icon icon-pin" aria-hidden="true"></div><div><strong>Service area</strong><span>North Houston & surrounding communities</span></div></div>' +
      (biz.social && biz.social.length
        ? '<div class="contact-line"><div class="icon icon-cam" aria-hidden="true"></div><div><strong>Follow along</strong>' +
          '<ul class="contact-social">' +
          socialItems(biz) +
          "</ul></div></div>"
        : "") +
      (biz.smsHref && c.textCta
        ? '<div class="btn-row contact-quick"><a class="btn btn-primary" href="' +
          esc(biz.smsHref) +
          '">' +
          esc(c.textCta) +
          '</a><a class="btn btn-secondary" href="' +
          esc(biz.phoneHref) +
          '">Call</a></div>'
        : "") +
      '<p class="form-note" style="margin-top:1rem">' +
      esc(String(c.locationNote || "").replace(/^\s*\uD83D\uDC3E\s*/, "")) +
      '</p><div class="contact-towns">' +
      (data.cities || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") +
      "</div></div>" +
      '<div class="contact-card"><h3>' +
      esc(c.formTitle) +
      '</h3><form id="contact-form" class="contact-form">' +
      '<div class="field"><label for="name">Your name</label><input id="name" name="name" type="text" required autocomplete="name" /></div>' +
      '<div class="field"><label for="email">Email <span class="optional">(optional)</span></label><input id="email" name="email" type="email" autocomplete="email" /></div>' +
      '<div class="field"><label for="phone">Phone <span class="optional">(optional)</span></label><input id="phone" name="phone" type="tel" autocomplete="tel" /></div>' +
      '<div class="field"><label for="service">Service interested in</label><select id="service" name="service">' +
      options +
      "</select></div>" +
      '<div class="field"><label for="message">Tell me about your pets & location</label>' +
      '<textarea id="message" name="message" required placeholder="Pet names, city, dates needed..."></textarea></div>' +
      '<div class="btn-row form-actions">' +
      '<button class="btn btn-primary form-send-text" type="submit" data-send="text">' +
      esc(c.formTextBtn || "Send as a text") +
      "</button>" +
      '<button class="btn btn-secondary form-send-email" type="submit" data-send="email">' +
      esc(c.formEmailBtn || "Send by email") +
      "</button></div>" +
      '<p class="form-note" id="form-hint">' +
      esc(c.formHint) +
      '</p><div id="form-success" class="form-success" role="status"></div>' +
      "</form></div></div></section>";
  }

  function fillGallery(data) {
    var g = data.galleryPage;
    var biz = data.business;
    var book = bookAttrs(biz);
    var root = document.getElementById("page-root");
    var items = data.gallery || [];
    // A Book strip sits after the ninth photo once there are enough photos to break up
    var stripAt = items.length > 12 && g.stripTitle ? 9 : -1;
    var strip =
      stripAt > 0
        ? '<div class="gallery-strip"><div><h2>' +
          esc(g.stripTitle) +
          "</h2>" +
          (g.stripText ? "<p>" + esc(g.stripText) + "</p>" : "") +
          '</div><a class="btn" href="' +
          esc(book.href) +
          '"' +
          book.target +
          ">" +
          esc(g.stripButton || "Book a Visit") +
          "</a></div>"
        : "";
    var tiles =
      items.length > 0
        ? items
            .map(function (item, i) {
              return (
                '<button class="gallery-tile gallery-tile-photo" type="button" data-photo="' +
                i +
                '" aria-label="' +
                esc((g.openLabel || "See this photo larger") + (item.name ? ": " + item.name : "")) +
                '"><img src="' +
                esc(item.src) +
                '" alt="' +
                esc(item.alt || "Happy pet") +
                '"' +
                (item.focus ? ' style="object-position:' + esc(item.focus) + '"' : "") +
                ' loading="lazy" decoding="async" />' +
                (item.name ? '<span class="gallery-name' + (item.name.length > 16 ? " gallery-name-long" : "") + '">' + esc(item.name) + "</span>" : "") +
                "</button>" +
                (i + 1 === stripAt ? strip : "")
              );
            })
            .join("")
        : '<div class="gallery-tile">🐾 Client photo coming soon</div>' +
          '<div class="gallery-tile">📸 Walk-time smiles</div>' +
          '<div class="gallery-tile">🏠 Cozy sit visits</div>';
    root.innerHTML =
      '<section class="page-hero"><div class="container">' +
      '<span class="section-label">' +
      esc(g.label) +
      "</span><h1>" +
      esc(g.title) +
      '</h1><p class="lead">' +
      esc(g.lead) +
      "</p></div></section>" +
      '<section class="section section-tight"><div class="container">' +
      (items.length && g.hint ? '<p class="gallery-hint">' + esc(g.hint) + "</p>" : "") +
      '<div class="gallery-grid' +
      (stripAt > 0 ? " has-strip" : "") +
      '">' +
      tiles +
      '</div><div class="btn-row" style="justify-content:center;margin-top:2rem">' +
      '<a class="btn btn-primary" href="' +
      esc(book.href) +
      '"' +
      book.target +
      ">Book a Visit</a></div></div></section>";
    if (items.length) wireGallery(root, items, g);
  }

  /** Gallery: tap a photo to see it large, with close, previous and next */
  function wireGallery(root, items, g) {
    var old = document.querySelector(".photo-view");
    if (old) old.parentNode.removeChild(old);
    var view = document.createElement("div");
    view.className = "photo-view";
    view.setAttribute("role", "dialog");
    view.setAttribute("aria-modal", "true");
    view.setAttribute("aria-label", "Photo");
    view.hidden = true;
    view.innerHTML =
      '<button class="photo-view-btn photo-view-close" type="button" aria-label="Close">×</button>' +
      '<button class="photo-view-btn photo-view-prev" type="button" aria-label="Previous photo">‹</button>' +
      '<figure><img alt="" /><figcaption><span class="photo-view-name"></span>' +
      '<span class="photo-view-count"></span></figcaption></figure>' +
      '<button class="photo-view-btn photo-view-next" type="button" aria-label="Next photo">›</button>';
    document.body.appendChild(view);
    var img = view.querySelector("img");
    var nameEl = view.querySelector(".photo-view-name");
    var countEl = view.querySelector(".photo-view-count");
    var closeBtn = view.querySelector(".photo-view-close");
    var cur = 0;
    var opener = null;
    function show(i) {
      cur = (i + items.length) % items.length;
      var it = items[cur];
      img.src = it.src;
      img.alt = it.alt || "";
      nameEl.textContent = it.name || "";
      countEl.textContent = String(g.countLabel || "{n} of {total}")
        .replace("{n}", cur + 1)
        .replace("{total}", items.length);
    }
    function open(i, from) {
      opener = from || null;
      show(i);
      view.hidden = false;
      document.body.classList.add("photo-open");
      closeBtn.focus();
    }
    function close() {
      view.hidden = true;
      document.body.classList.remove("photo-open");
      if (opener && opener.focus) opener.focus();
    }
    root.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest("[data-photo]");
      if (t) open(parseInt(t.getAttribute("data-photo"), 10), t);
    });
    view.addEventListener("click", function (e) {
      var t = e.target;
      if (t === view || (t.closest && t.closest(".photo-view-close"))) close();
      else if (t.closest && t.closest(".photo-view-prev")) show(cur - 1);
      else if (t.closest && t.closest(".photo-view-next")) show(cur + 1);
    });
    document.addEventListener("keydown", function (e) {
      if (view.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(cur - 1);
      else if (e.key === "ArrowRight") show(cur + 1);
      else if (e.key === "Tab") {
        // keep the keyboard inside the large view while it is open
        var btns = [].slice.call(view.querySelectorAll("button"));
        var at = btns.indexOf(document.activeElement);
        e.preventDefault();
        btns[(at + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
      }
    });
    // swipe left or right on a phone
    var x0 = null;
    view.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    view.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 45) show(cur + (dx < 0 ? 1 : -1));
    });
  }

  function certCard(c, idx) {
    var meta = [];
    if (c.completed)
      meta.push(
        '<li><span>Completed</span><strong>' + esc(c.completed) + "</strong></li>"
      );
    if (c.expires)
      meta.push(
        '<li><span>Valid through</span><strong>' + esc(c.expires) + "</strong></li>"
      );
    if (c.verifyId)
      meta.push(
        '<li><span>Certificate ID</span><strong>' + esc(c.verifyId) + "</strong></li>"
      );
    var actions =
      '<button class="btn btn-primary cert-open" type="button" data-cert="' +
      idx +
      '">View certificate</button>';
    if (c.pdf)
      actions +=
        '<a class="btn btn-secondary" href="' +
        esc(c.pdf) +
        '" target="_blank" rel="noopener noreferrer">Download PDF</a>';
    if (c.verifyUrl)
      actions +=
        '<a class="btn btn-secondary" href="' +
        esc(c.verifyUrl) +
        '" target="_blank" rel="noopener noreferrer">Verify online</a>';
    return (
      '<article class="cert-card">' +
      '<button class="cert-preview cert-open" type="button" data-cert="' +
      idx +
      '" aria-label="View ' +
      esc(c.title) +
      ' certificate full size">' +
      '<img src="' +
      esc(c.image) +
      '" alt="' +
      esc(c.alt || c.title) +
      '" loading="lazy" />' +
      '<span class="cert-zoom" aria-hidden="true">🔍 Click to enlarge</span>' +
      "</button>" +
      '<div class="cert-body">' +
      '<span class="cert-type">' +
      esc(c.type || "Certificate") +
      "</span>" +
      "<h3>" +
      esc(c.title) +
      "</h3>" +
      '<p class="cert-issuer">' +
      (c.logo
        ? '<img class="cert-logo" src="' + esc(c.logo) + '" alt="" />'
        : "") +
      "<span>" +
      esc(c.issuer) +
      "</span></p>" +
      "<p>" +
      esc(c.description) +
      "</p>" +
      (meta.length ? '<ul class="cert-meta">' + meta.join("") + "</ul>" : "") +
      '<div class="btn-row cert-actions">' +
      actions +
      "</div></div></article>"
    );
  }

  function wireCertLightbox(certs) {
    var box = document.getElementById("cert-lightbox");
    if (!box) return;
    var img = box.querySelector(".cert-lightbox-img");
    var cap = box.querySelector(".cert-lightbox-cap");
    var closeBtn = box.querySelector(".cert-lightbox-close");
    var lastFocus = null;

    function open(i) {
      var c = certs[i];
      if (!c) return;
      lastFocus = document.activeElement;
      img.src = c.image;
      img.alt = c.alt || c.title;
      cap.textContent = c.title + " — " + c.issuer;
      box.classList.add("open");
      box.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      closeBtn.focus();
    }

    function close() {
      box.classList.remove("open");
      box.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      img.removeAttribute("src");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    document.querySelectorAll(".cert-open").forEach(function (btn) {
      btn.addEventListener("click", function () {
        open(parseInt(btn.getAttribute("data-cert"), 10));
      });
    });
    box.addEventListener("click", function (e) {
      if (e.target === box || e.target === closeBtn) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && box.classList.contains("open")) close();
    });
  }

  var BG_SHIELD =
    '<svg viewBox="0 0 48 56" aria-hidden="true"><path fill="currentColor" d="M24 2 4 9v17c0 13 8.500 23.500 20 28 11.500-4.500 20-15 20-28V9L24 2z"/>' +
    '<path fill="none" stroke="#fff" stroke-width="4.600" stroke-linecap="round" stroke-linejoin="round" d="M15 28l7 7 12-14"/></svg>';

  function bgCheckView(b) {
    if (!b || !b.image) return [];
    return [{ image: b.image, alt: b.alt, title: b.reportTitle || b.sealTitle, issuer: b.issuer }];
  }

  function bgCheckPanel(b, idx) {
    if (!b) return "";
    var facts = "";
    if (b.result) facts += "<li><span>Result</span>" + esc(b.result) + "</li>";
    if (b.completed) facts += "<li><span>Completed</span>" + esc(b.completed) + "</li>";
    if (b.issuer) facts += "<li><span>Screened by</span>" + esc(b.issuer) + "</li>";
    var report = b.image
      ? '<button class="bgc-thumb cert-open" type="button" data-cert="' +
        idx +
        '" aria-label="View the background check report full size">' +
        '<img src="' +
        esc(b.image) +
        '" alt="' +
        esc(b.alt || b.sealTitle) +
        '" loading="lazy" />' +
        '<span class="cert-zoom" aria-hidden="true">' +
        esc(b.zoom || "Click to enlarge") +
        "</span></button>"
      : "";
    return (
      '<article class="bgc-feature' +
      (b.image ? " has-report" : "") +
      '">' +
      '<div class="bgc-seal"><div class="bgc-ring">' +
      BG_SHIELD +
      "</div><b>" +
      esc(b.sealTitle) +
      "</b>" +
      (b.completed ? "<span>Completed " + esc(b.completed) + "</span>" : "") +
      "</div>" +
      '<div class="bgc-body"><span class="cert-type">' +
      esc(b.badge) +
      "</span><h3>" +
      esc(b.title) +
      "</h3><p>" +
      esc(b.text) +
      "</p>" +
      (facts ? '<ul class="bgc-facts">' + facts + "</ul>" : "") +
      (b.image
        ? '<div class="btn-row bgc-actions"><button class="btn btn-primary cert-open" type="button" data-cert="' +
          idx +
          '">' +
          esc(b.button || "View report") +
          "</button>" +
          (b.note ? '<span class="bgc-note">' + esc(b.note) + "</span>" : "") +
          "</div>"
        : "") +
      "</div>" +
      report +
      "</article>"
    );
  }

  function fillTraining(data) {
    var t = data.trainingPage || {};
    var biz = data.business;
    var book = bookAttrs(biz);
    var root = document.getElementById("page-root");
    var certs = data.certificates || [];
    var cards = certs
      .map(function (c, i) {
        return certCard(c, i);
      })
      .join("");

    root.innerHTML =
      '<section class="page-hero"><div class="container">' +
      '<span class="section-label">' +
      esc(t.label) +
      "</span><h1>" +
      esc(t.title) +
      '</h1><p class="lead">' +
      esc(t.lead) +
      "</p></div></section>" +
      '<section class="section section-tight"><div class="container text-center">' +
      '<span class="section-label">' +
      esc(t.certsLabel) +
      "</span><h2>" +
      esc(t.certsTitle) +
      '</h2><p class="lead">' +
      esc(t.certsLead) +
      '</p><div class="cert-grid">' +
      cards +
      "</div>" +
      bgCheckPanel(data.backgroundCheck, certs.length) +
      "</div></section>" +
      '<section class="section section-tight"><div class="container"><div class="area-banner">' +
      '<span class="section-label">' +
      esc(t.learningLabel) +
      "</span><h2>" +
      esc(t.learningTitle) +
      '</h2><p class="lead" style="margin:0.75rem auto 0">' +
      esc(t.learningText) +
      "</p></div></div></section>" +
      '<section class="section section-tight"><div class="container">' +
      ctaBandOpen(data) +
      "<h2>" +
      esc(t.ctaTitle) +
      "</h2><p>" +
      esc(t.ctaLead) +
      '</p><div class="btn-row">' +
      '<a class="btn btn-primary" href="' +
      esc(book.href) +
      '"' +
      book.target +
      ">Book a free meet &amp; greet</a>" +
      '<a class="btn btn-secondary" href="contact.html">Contact Amber</a>' +
      "</div></div></div></section>" +
      '<div id="cert-lightbox" class="cert-lightbox" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Certificate viewer">' +
      '<button class="cert-lightbox-close" type="button" aria-label="Close">×</button>' +
      '<figure><img class="cert-lightbox-img" alt="" />' +
      '<figcaption class="cert-lightbox-cap"></figcaption></figure></div>';

    wireCertLightbox(certs.concat(bgCheckView(data.backgroundCheck)));
  }

  function boot(data) {
    var biz = data.business;
    document.title =
      (PAGE === "home"
        ? (data.home && data.home.pageTitle) ||
          biz.name + " | Dog Walking & Pet Sitting"
        : PAGE === "services" ? document.title
        : PAGE === "training"
          ? "Training & Certificates | " + biz.name
          : PAGE.charAt(0).toUpperCase() + PAGE.slice(1) + " | " + biz.name);

    var headerMount = document.getElementById("site-header");
    var footerMount = document.getElementById("site-footer");
    if (headerMount) headerMount.outerHTML = renderHeader(PAGE, biz);
    if (footerMount) footerMount.outerHTML = renderFooter(biz);

    if (PAGE === "home") fillHome(data);
    else if (PAGE === "about") fillAbout(data);
    else if (PAGE === "services") fillServices(data);
    else if (PAGE === "contact") fillContact(data);
    else if (PAGE === "gallery") fillGallery(data);
    else if (PAGE === "training") fillTraining(data);

    wireNav();
    wireContactForm(biz, data.contactPage);
    addMobileBar(biz, data.contactPage);
  }

  function load() {
    // 1) Prefer embedded SITE_DATA (works when double-clicking index.html)
    // 2) If running on a real server, try content.json for fresher edits
    function fail() {
      var root = document.getElementById("page-root");
      if (root) {
        root.innerHTML =
          '<div class="container" style="padding:3rem 1rem;text-align:center;background:#fff;border-radius:16px;margin:2rem auto;max-width:640px">' +
          "<h1>Content file missing</h1>" +
          "<p>Make sure <strong>js/site-data.js</strong> is in the folder next to the other site files.</p>" +
          "<p>Or double-click <strong>Start Site.bat</strong>, then open the site from the browser link it opens.</p></div>";
      }
    }

    var isHttp = /^https?:$/i.test(window.location.protocol);

    if (isHttp) {
      fetch("data/content.json", { cache: "no-store" })
        .then(function (r) {
          if (!r.ok) throw new Error("bad status");
          return r.json();
        })
        .then(boot)
        .catch(function () {
          if (window.SITE_DATA) boot(window.SITE_DATA);
          else fail();
        });
      return;
    }

    // file:// — browsers block fetch; use embedded data only
    if (window.SITE_DATA) boot(window.SITE_DATA);
    else fail();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", load);
  } else {
    load();
  }
})();
