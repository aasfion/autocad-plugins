(() => {
  const config = window.SITE_CONFIG || {};
  function getVisibility(plugin) {
    const raw = String(plugin?.visibility ?? "show").trim().toLowerCase();
    if (raw === "hide") return "hide";
    if (raw === "coming-soon") return "coming-soon";
    return "show";
  }

  function isComingSoon(plugin) {
    return getVisibility(plugin) === "coming-soon";
  }

  const plugins = (Array.isArray(window.PLUGINS_DATA) ? window.PLUGINS_DATA : []).filter(
    (plugin) => getVisibility(plugin) !== "hide"
  );
  const contactEmail = `${config.contactUser || "aasfion"}@${config.contactDomain || "gmail.com"}`;

  const state = {
    category: "All",
    region: "both", // "both" | "global" | "india"
    search: "",
    cardSlideIndex: {} // pluginId -> current image index
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const gridEl = $("plugin-grid");
  const filterBarEl = $("filter-pills");
  const searchInputEl = $("search-input");
  const toastEl = $("toast");
  const modalBackdropEl = $("modal-backdrop");
  const modalDialogEl = $("modal-dialog");
  const modalTitleEl = $("modal-title");
  const modalBodyEl = $("modal-body");
  let activeModalPlugin = null;
  let activeModalImgIndex = 0;

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  function buildMailto(subject, body) {
    return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function renderCategories() {
    const categories = ["All", ...new Set(plugins.map((p) => p.category))];
    filterBarEl.innerHTML = categories
      .map((cat) => {
        const count = cat === "All" ? plugins.length : plugins.filter((p) => p.category === cat).length;
        const activeClass = state.category === cat ? "active" : "";
        return `<button type="button" class="pill ${activeClass}" data-category="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
      })
      .join("");
  }

  function getFilteredPlugins() {
    const q = state.search.trim().toLowerCase();
    return plugins.filter((plugin) => {
      const catMatch = state.category === "All" || plugin.category === state.category;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        plugin.name,
        plugin.category,
        plugin.shortDescription,
        plugin.command,
        ...(plugin.highlights || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderPricingMarkup(plugin) {
    if (isComingSoon(plugin)) {
      return `<span class="coming-soon-price">Coming Soon</span>`;
    }
    const usd = `<span class="price-item price-usd"><span class="price-amount">$${escapeHtml(plugin.priceUSD)}</span><span class="price-label">USD</span></span>`;
    const inr = `<span class="price-item price-inr"><span class="price-amount">&#8377;${escapeHtml(Number(plugin.priceINR).toLocaleString("en-IN"))}</span><span class="price-label">INR / UPI</span></span>`;
    if (state.region === "global") return usd;
    if (state.region === "india") return inr;
    return `${usd}<span class="price-sep">|</span>${inr}`;
  }

  function renderBuyButtons(plugin, sizeClass = "btn-sm") {
    if (isComingSoon(plugin)) {
      return `<div class="buy-buttons single"><button type="button" class="btn btn-subtle ${sizeClass} btn-disabled" data-action="coming-soon" data-id="${escapeHtml(plugin.id)}">Coming Soon</button></div>`;
    }
    const globalBtn = `<button type="button" class="btn btn-primary ${sizeClass}" data-action="buy" data-id="${escapeHtml(plugin.id)}" data-region="global">Buy Global (USD)</button>`;
    const indiaBtn = `<button type="button" class="btn btn-india ${sizeClass}" data-action="buy" data-id="${escapeHtml(plugin.id)}" data-region="india">Buy India (UPI)</button>`;
    if (state.region === "global") return `<div class="buy-buttons single">${globalBtn}</div>`;
    if (state.region === "india") return `<div class="buy-buttons single">${indiaBtn}</div>`;
    return `<div class="buy-buttons">${globalBtn}${indiaBtn}</div>`;
  }

  function renderCards() {
    if (!plugins.length) {
      gridEl.innerHTML = `<div class="empty-state"><p>No plugins are currently available.</p></div>`;
      return;
    }

    const list = getFilteredPlugins();
    if (!list.length) {
      gridEl.innerHTML = `
        <div class="empty-state">
          <p>No plugins matched your current filter.</p>
          <button type="button" class="btn btn-ghost btn-sm" id="reset-filters-btn">Show all plugins</button>
        </div>`;
      const resetBtn = $("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          state.category = "All";
          state.search = "";
          searchInputEl.value = "";
          renderCategories();
          renderCards();
        });
      }
      return;
    }

    gridEl.innerHTML = list
      .map((plugin) => {
        const idx = state.cardSlideIndex[plugin.id] || 0;
        const images = plugin.images || [];
        const currentImg = images[idx] || { src: "", alt: plugin.name };
        const hasMultiple = images.length > 1;
        const comingSoon = isComingSoon(plugin);
        const statusBadge = comingSoon
          ? `<span class="badge badge-soon">Coming Soon</span>`
          : `<span class="badge badge-paid">Paid Plugin</span>`;
        const demoBtn = plugin.youtubeUrl
          ? `<a class="btn btn-subtle btn-sm" href="${escapeHtml(plugin.youtubeUrl)}" target="_blank" rel="noopener noreferrer">Watch Demo</a>`
          : `<button type="button" class="btn btn-subtle btn-sm btn-disabled" data-action="demo-pending" data-id="${escapeHtml(plugin.id)}">Demo Soon</button>`;

        return `
          <article class="plugin-card${comingSoon ? " is-coming-soon" : ""}" data-plugin-id="${escapeHtml(plugin.id)}">
            <div class="card-media" data-action="details" data-id="${escapeHtml(plugin.id)}" role="button" tabindex="0" aria-label="View details and screenshots for ${escapeHtml(plugin.name)}">
              <img src="${escapeHtml(currentImg.src)}" alt="${escapeHtml(currentImg.alt)}" loading="lazy" />
              <div class="media-overlay-top">
                <span class="badge badge-cat">${escapeHtml(plugin.category)}</span>
                ${statusBadge}
              </div>
              <span class="zoom-hint">Click to inspect</span>
              ${
                hasMultiple
                  ? `
                <div class="gallery-nav" data-stop-card-open="true">
                  <button type="button" class="gallery-btn" data-action="prev-slide" data-id="${escapeHtml(plugin.id)}" aria-label="Previous screenshot">&#8249;</button>
                  <span class="gallery-count">${idx + 1}/${images.length}</span>
                  <button type="button" class="gallery-btn" data-action="next-slide" data-id="${escapeHtml(plugin.id)}" aria-label="Next screenshot">&#8250;</button>
                </div>`
                  : ""
              }
            </div>
            <div class="card-body">
              <div class="card-title-row">
                <h3 class="card-title">${escapeHtml(plugin.name)}</h3>
                <span class="version-tag">${escapeHtml(plugin.version)}</span>
              </div>
              <p class="card-desc">${escapeHtml(plugin.shortDescription)}</p>
              <ul class="card-points">
                ${(plugin.highlights || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
              <div class="card-meta-row">
                <span class="meta-chip">CMD: ${escapeHtml(plugin.command)}</span>
                <span class="meta-chip">${escapeHtml(plugin.compatibility)}</span>
              </div>
              <div class="card-pricing">${renderPricingMarkup(plugin)}</div>
              <div class="card-actions">
                ${renderBuyButtons(plugin)}
                <div class="secondary-actions">
                  <button type="button" class="btn btn-ghost btn-sm" data-action="details" data-id="${escapeHtml(plugin.id)}">Details &amp; Specs</button>
                  ${demoBtn}
                </div>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  function openModal(title, bodyHtml, isSmall = false) {
    modalTitleEl.textContent = title;
    modalBodyEl.innerHTML = bodyHtml;
    modalDialogEl.classList.toggle("modal-sm", isSmall);
    modalBackdropEl.classList.add("open");
    modalBackdropEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalBackdropEl.classList.remove("open");
    modalBackdropEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activeModalPlugin = null;
  }

  function openDetailsModal(pluginId) {
    const plugin = plugins.find((p) => p.id === pluginId);
    if (!plugin) return;
    activeModalPlugin = plugin;
    activeModalImgIndex = state.cardSlideIndex[plugin.id] || 0;
    const images = plugin.images || [];
    const current = images[activeModalImgIndex] || { src: "", alt: plugin.name, caption: "" };

    const thumbsHtml =
      images.length > 1
        ? `<div class="modal-thumbs">
            ${images
              .map(
                (img, i) => `
              <button type="button" class="modal-thumb ${i === activeModalImgIndex ? "active" : ""}" data-modal-thumb="${i}" aria-label="Show screenshot ${i + 1}">
                <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" />
              </button>`
              )
              .join("")}
          </div>`
        : "";

    const demoSection = plugin.youtubeUrl
      ? `<a class="btn btn-ghost btn-sm" href="${escapeHtml(plugin.youtubeUrl)}" target="_blank" rel="noopener noreferrer">Watch YouTube Demo</a>`
      : `<div class="callout-info">YouTube demo video for <strong>${escapeHtml(plugin.name)}</strong> will be added soon. Subscribe to <a href="${escapeHtml(config.youtubeChannelUrl)}" target="_blank" rel="noopener noreferrer">@aasfion170 on YouTube</a> for updates.</div>`;

    const comingSoon = isComingSoon(plugin);
    const statusBadge = comingSoon
      ? `<span class="badge badge-soon">Coming Soon</span>`
      : `<span class="badge badge-paid">Paid Plugin</span>`;
    const notifyHref = buildMailto(
      `Notify Me: ${plugin.name}`,
      `Hi aasfion,\n\nPlease let me know when the "${plugin.name}" (${plugin.version}) AutoCAD plugin is available for purchase.\n\nThank you!`
    );
    const checkoutBoxHtml = comingSoon
      ? `<div class="modal-checkout-box">
          <div class="modal-prices">
            <span class="coming-soon-price">Coming Soon</span>
          </div>
          <div class="modal-actions">
            <a class="btn btn-ghost btn-sm" href="${escapeHtml(notifyHref)}">Notify Me by Email</a>
          </div>
        </div>`
      : `<div class="modal-checkout-box">
          <div class="modal-prices">
            <span class="price-item price-usd"><span class="price-amount">$${escapeHtml(plugin.priceUSD)}</span><span class="price-label">USD Global</span></span>
            <span class="price-sep">|</span>
            <span class="price-item price-inr"><span class="price-amount">&#8377;${escapeHtml(Number(plugin.priceINR).toLocaleString("en-IN"))}</span><span class="price-label">INR / UPI</span></span>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary btn-sm" data-modal-buy="global" data-id="${escapeHtml(plugin.id)}">Buy Global (USD)</button>
            <button type="button" class="btn btn-india btn-sm" data-modal-buy="india" data-id="${escapeHtml(plugin.id)}">Buy India (UPI)</button>
          </div>
        </div>`;

    const html = `
      <div class="modal-gallery">
        <div class="modal-main-img-wrap">
          <img id="modal-main-img" src="${escapeHtml(current.src)}" alt="${escapeHtml(current.alt)}" />
        </div>
        <p class="modal-caption" id="modal-main-caption">${escapeHtml(current.caption || plugin.name)}</p>
        ${thumbsHtml}
      </div>

      <div class="modal-meta-bar">
        <span class="badge badge-cat">${escapeHtml(plugin.category)}</span>
        ${statusBadge}
        <span class="meta-chip">${escapeHtml(plugin.version)}</span>
        <span class="meta-chip">CMD: ${escapeHtml(plugin.command)}</span>
        <span class="meta-chip">${escapeHtml(plugin.compatibility)}</span>
        <span class="meta-chip">${escapeHtml(plugin.packageFormat)}</span>
      </div>

      <p>${escapeHtml(plugin.details)}</p>

      <h4>Key Capabilities</h4>
      <ul class="modal-features">
        ${(plugin.features || []).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
      </ul>

      ${demoSection}

      ${checkoutBoxHtml}
    `;

    openModal(plugin.name, html, false);
  }

  function updateModalImage(index) {
    if (!activeModalPlugin || !activeModalPlugin.images.length) return;
    const total = activeModalPlugin.images.length;
    activeModalImgIndex = (index + total) % total;
    const img = activeModalPlugin.images[activeModalImgIndex];
    const mainImg = $("modal-main-img");
    const caption = $("modal-main-caption");
    if (mainImg) {
      mainImg.src = img.src;
      mainImg.alt = img.alt;
    }
    if (caption) caption.textContent = img.caption || activeModalPlugin.name;
    modalBodyEl.querySelectorAll("[data-modal-thumb]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.getAttribute("data-modal-thumb")) === activeModalImgIndex);
    });
  }

  function handlePurchase(pluginId, region) {
    const plugin = plugins.find((p) => p.id === pluginId);
    if (!plugin) return;
    if (isComingSoon(plugin)) {
      showToast(`${plugin.name} is coming soon!`);
      return;
    }

    const checkoutUrl = region === "india" ? (plugin.indiaCheckoutUrl || "").trim() : (plugin.globalCheckoutUrl || "").trim();
    if (checkoutUrl) {
      window.open(checkoutUrl, "_blank", "noopener,noreferrer");
      return;
    }

    const isIndia = region === "india";
    const regionLabel = isIndia ? "India (INR / UPI)" : "Global (USD)";
    const priceLabel = isIndia
      ? `₹${Number(plugin.priceINR).toLocaleString("en-IN")} INR`
      : `$${plugin.priceUSD} USD`;
    const recommendedPlatform = isIndia ? "Dodo Payments" : "Dodo Payments / Gumroad";

    const mailHref = buildMailto(
      `Purchase Inquiry: ${plugin.name} (${regionLabel})`,
      `Hi aasfion,\n\nI would like to purchase the "${plugin.name}" (${plugin.version}) AutoCAD plugin.\nPreferred checkout: ${regionLabel} (${priceLabel})\n\nPlease share the payment and download link.\n\nThank you!`
    );

    const html = `
      <p>Online checkout for <strong>${escapeHtml(plugin.name)}</strong> (${escapeHtml(regionLabel)} — <strong>${escapeHtml(priceLabel)}</strong>) is almost ready.</p>
      <div class="callout-info">
        <strong>Store owner note:</strong> Add your live <strong>${escapeHtml(recommendedPlatform)}</strong> URL to
        <span class="code-inline">${isIndia ? "indiaCheckoutUrl" : "globalCheckoutUrl"}</span> in
        <span class="code-inline">plugins-config.js</span> to send buyers straight to secure checkout and download delivery.
      </div>
      <p style="font-size:0.9rem;color:var(--text-secondary);">Want to order directly right now? Send a quick email inquiry and you'll receive the payment and download details.</p>
      <div style="display:flex;flex-wrap:wrap;gap:0.6rem;margin-top:1rem;">
        <a class="btn btn-primary btn-sm" href="${escapeHtml(mailHref)}">Request Payment Link by Email</a>
        <button type="button" class="btn btn-ghost btn-sm" id="modal-copy-email-btn">Copy Email Address</button>
      </div>
    `;
    openModal(`Checkout — ${plugin.name}`, html, true);
    const copyBtn = $("modal-copy-email-btn");
    if (copyBtn) copyBtn.addEventListener("click", copyEmail);
  }

  function openPolicyModal(type) {
    if (type === "privacy") {
      openModal(
        "Privacy Policy",
        `
        <p><strong>Effective Date:</strong> ${escapeHtml(config.copyrightYear || new Date().getFullYear())}</p>
        <p>aasfion respects your privacy. This website is a static catalog hosted on GitHub Pages that does not require account registration, set tracking cookies, or collect payment card details directly.</p>
        <ul class="modal-features">
          <li><strong>Payments &amp; Order Data:</strong> Checkout, tax invoicing, billing details, and digital product delivery are processed by <strong>Dodo Payments</strong> (acting as Merchant of Record) under their privacy policy and security standards. We do not receive or store your card or UPI credentials.</li>
          <li><strong>Support Emails:</strong> If you email us at <strong>${escapeHtml(contactEmail)}</strong>, we use your email address and message solely to respond to your inquiry, provide technical support, or process license/refund requests.</li>
          <li><strong>Hosting Logs:</strong> As a GitHub Pages site, standard server logs (such as IP address and browser user agent) may be processed temporarily by GitHub for security and delivery.</li>
          <li><strong>Data Retention &amp; Deletion:</strong> We do not sell or share personal information with third parties for marketing. To request access, correction, or deletion of support emails or order-related correspondence, email <strong>${escapeHtml(contactEmail)}</strong>.</li>
        </ul>
        <p style="font-size:0.88rem;color:var(--text-muted);">Questions about this policy? Contact <strong>${escapeHtml(contactEmail)}</strong>.</p>`,
        true
      );
      return;
    }

    if (type === "license") {
      openModal(
        "License & Usage Terms",
        `
        <p><strong>Single-User Commercial License:</strong> Each plugin purchase grants one user a non-exclusive license to install and use the tool in personal or commercial AutoCAD projects.</p>
        <ul class="modal-features">
          <li>Redistributing, reselling, or sharing paid plugin files publicly is not permitted.</li>
          <li>For team or multi-seat licenses, contact us for volume pricing.</li>
          <li>AutoCAD compatibility is listed per plugin; confirm your AutoCAD version (Full vs. LT) before purchasing.</li>
        </ul>`,
        true
      );
      return;
    }

     openModal(
      "Refund & Cancellation Policy",
      `
      <p>We want every plugin to work smoothly in your AutoCAD workflow. Our plugins are downloadable digital
      software delivered immediately with a license key.</p>
      <ul class="modal-features">
        <li><strong>14-Day Eligible Refunds:</strong> Refunds are offered within 14 calendar days of purchase for
        unresolved technical issues on a supported system, duplicate charges, or accidental unactivated orders.</li>
        <li><strong>Troubleshooting First:</strong> If a plugin fails to load or run on a supported Windows AutoCAD
        version, contact us first so we can help troubleshoot and fix the issue.</li>
        <li><strong>Non-Refundable Cases:</strong> Refunds are generally not issued after download/activation for
        change of mind, feature requests not advertised on the product page, or unsupported platforms/versions listed
        in requirements.</li>
        <li><strong>License Revocation:</strong> Approved refunds permanently disable the associated license key, and
        plugin files must be uninstalled.</li>
        <li><strong>Subscriptions &amp; Trials (If Applicable):</strong> Cancel anytime before your next billing date
        via the Dodo Payments Customer Portal link in your receipt email. Canceling stops future renewals; past
        renewed periods are non-refundable unless required by law.</li>
        <li><strong>How to Request:</strong> Email <strong>${escapeHtml(contactEmail)}</strong> with your order number,
        product name, and issue details (with screenshots if applicable). We respond within 1–2 business days.</li>
      </ul>
      <p style="font-size:0.88rem;color:var(--text-muted);">Approved refunds are processed through Dodo Payments to
      your original payment method (typically 5–10 business days to appear). Nothing here limits statutory consumer
      rights under applicable law.</p>`,
      true
    );
  }

  function copyEmail() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(contactEmail)
        .then(() => showToast(`Copied ${contactEmail}`))
        .catch(() => showToast(`Email: ${contactEmail}`));
    } else {
      showToast(`Email: ${contactEmail}`);
    }
  }

  // Event listeners
  filterBarEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.getAttribute("data-category");
    renderCategories();
    renderCards();
  });

  document.querySelectorAll(".region-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.region = btn.getAttribute("data-region");
      document.querySelectorAll(".region-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderCards();
    });
  });

  searchInputEl.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCards();
  });

  gridEl.addEventListener("click", (e) => {
    const slideBtn = e.target.closest("[data-action='prev-slide'], [data-action='next-slide']");
    if (slideBtn) {
      e.stopPropagation();
      const id = slideBtn.getAttribute("data-id");
      const plugin = plugins.find((p) => p.id === id);
      if (!plugin || !plugin.images.length) return;
      const delta = slideBtn.getAttribute("data-action") === "next-slide" ? 1 : -1;
      const total = plugin.images.length;
      state.cardSlideIndex[id] = ((state.cardSlideIndex[id] || 0) + delta + total) % total;
      renderCards();
      return;
    }

    if (e.target.closest("[data-stop-card-open]")) return;

    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.getAttribute("data-action");
    const id = actionEl.getAttribute("data-id");

    if (action === "details") {
      openDetailsModal(id);
    } else if (action === "buy") {
      handlePurchase(id, actionEl.getAttribute("data-region"));
    } else if (action === "coming-soon") {
      const plugin = plugins.find((p) => p.id === id);
      showToast(`${plugin ? plugin.name : "This plugin"} is coming soon! Open Details to get notified.`);
    } else if (action === "demo-pending") {
      const plugin = plugins.find((p) => p.id === id);
      showToast(`YouTube demo for ${plugin ? plugin.name : "this plugin"} coming soon!`);
    }
  });

  gridEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const media = e.target.closest(".card-media[data-action='details']");
    if (!media) return;
    e.preventDefault();
    openDetailsModal(media.getAttribute("data-id"));
  });

  modalBodyEl.addEventListener("click", (e) => {
    const thumbBtn = e.target.closest("[data-modal-thumb]");
    if (thumbBtn) {
      updateModalImage(Number(thumbBtn.getAttribute("data-modal-thumb")));
      return;
    }
    const buyBtn = e.target.closest("[data-modal-buy]");
    if (buyBtn) {
      handlePurchase(buyBtn.getAttribute("data-id"), buyBtn.getAttribute("data-modal-buy"));
    }
  });

  $("modal-close").addEventListener("click", closeModal);
  modalBackdropEl.addEventListener("click", (e) => {
    if (e.target === modalBackdropEl) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!modalBackdropEl.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (activeModalPlugin && activeModalPlugin.images.length > 1) {
      if (e.key === "ArrowRight") updateModalImage(activeModalImgIndex + 1);
      if (e.key === "ArrowLeft") updateModalImage(activeModalImgIndex - 1);
    }
  });

  // Policy buttons
  document.querySelectorAll("[data-policy]").forEach((btn) => {
    btn.addEventListener("click", () => openPolicyModal(btn.getAttribute("data-policy")));
  });

  // Copy/mail contact buttons
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", copyEmail);
  });

  const emailLinkEl = $("contact-mailto");
  if (emailLinkEl) {
    emailLinkEl.href = buildMailto("AutoCAD Plugin Inquiry", "Hi aasfion,\n\nI have a question about your AutoCAD plugins.\n");
  }

  // Mobile nav toggle
  const navToggle = $("nav-toggle");
  const mainNav = $("main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    mainNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Dynamic footer year & count
  const yearEl = $("footer-year");
  if (yearEl) yearEl.textContent = String(config.copyrightYear || new Date().getFullYear());
  const pluginCountEl = $("hero-plugin-count");
  if (pluginCountEl) {
    const soonCount = plugins.filter(isComingSoon).length;
    const readyCount = plugins.length - soonCount;
    const readyLabel = `${readyCount} Paid ${readyCount === 1 ? "Tool" : "Tools"} Ready`;
    if (soonCount === 0) {
      pluginCountEl.textContent = readyLabel;
    } else if (readyCount === 0) {
      pluginCountEl.textContent = `${soonCount} ${soonCount === 1 ? "Tool" : "Tools"} Coming Soon`;
    } else {
      pluginCountEl.textContent = `${readyLabel} • ${soonCount} Coming Soon`;
    }
  }

  renderCategories();
  renderCards();
})();
