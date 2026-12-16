"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  const closeNavigation = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeNavigation();
    } else {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Close navigation");
      navigation.classList.add("is-open");
    }
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) closeNavigation();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeNavigation();
      menuToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      event.target instanceof Node &&
      !navigation.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeNavigation();
    }
  });
}

const siteHeader = document.querySelector(".site-header");
const backToTop = document.createElement("a");
backToTop.className = "back-to-top";
backToTop.href = "#main";
backToTop.setAttribute("aria-label", "Back to top");
backToTop.textContent = "↑";
backToTop.hidden = true;
document.body.append(backToTop);

const syncScrollState = () => {
  const isScrolled = window.scrollY > 24;
  siteHeader?.classList.toggle("is-scrolled", isScrolled);
  backToTop.hidden = window.scrollY < 420;
};

window.addEventListener("scroll", syncScrollState, { passive: true });
syncScrollState();

if (navigation && "IntersectionObserver" in window) {
  const sectionLinks = Array.from(navigation.querySelectorAll('a[href^="#"]'))
    .map((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      return target instanceof HTMLElement ? { link, target } : null;
    })
    .filter((entry) => entry !== null);
  const visibleSections = new Set();

  if (sectionLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleSections.add(entry.target);
        else visibleSections.delete(entry.target);
      });

      const activeSection = sectionLinks
        .map(({ link, target }) => ({ link, target, distance: Math.abs(target.getBoundingClientRect().top) }))
        .filter(({ target }) => visibleSections.has(target))
        .sort((first, second) => first.distance - second.distance)[0];

      sectionLinks.forEach(({ link }) => link.removeAttribute("aria-current"));
      activeSection?.link.setAttribute("aria-current", "location");
    }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });

    sectionLinks.forEach(({ target }) => sectionObserver.observe(target));
  }
}

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const typingTarget = document.querySelector(".hero-typing[data-typing-words]");
const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
if (typingTarget instanceof HTMLElement && !reducedMotionPreference.matches) {
  const words = (typingTarget.dataset.typingWords || "").split("|").filter(Boolean);

  if (words.length > 1) {
    let wordIndex = 0;
    let characterIndex = words[0].length;
    let isDeleting = true;

    const typeNextCharacter = () => {
      const currentWord = words[wordIndex];
      if (isDeleting) {
        characterIndex -= 1;
        typingTarget.textContent = currentWord.slice(0, characterIndex);
      } else {
        characterIndex += 1;
        typingTarget.textContent = currentWord.slice(0, characterIndex);
      }

      if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        window.setTimeout(typeNextCharacter, 260);
      } else if (!isDeleting && characterIndex === currentWord.length) {
        isDeleting = true;
        window.setTimeout(typeNextCharacter, 1500);
      } else {
        window.setTimeout(typeNextCharacter, isDeleting ? 48 : 92);
      }
    };

    window.setTimeout(typeNextCharacter, 1500);
  }
}

const whatsappNumber = document.querySelector('meta[name="clinic-whatsapp"]')?.getAttribute("content")?.trim();
const whatsappLink = document.querySelector('[data-social="whatsapp"]');
if (whatsappNumber && /^\d{8,15}$/.test(whatsappNumber) && whatsappLink instanceof HTMLAnchorElement) {
  const greeting = encodeURIComponent("Hello, I’d like to ask about your speech therapy services. Please let me know how to get started.");
  whatsappLink.href = `https://wa.me/${whatsappNumber}?text=${greeting}`;
  whatsappLink.hidden = false;
}

if (whatsappNumber && /^\d{8,15}$/.test(whatsappNumber)) {
  const quickContact = document.createElement("div");
  quickContact.className = "quick-contact";
  quickContact.setAttribute("aria-label", "Quick clinic contact");

  const quickWhatsapp = document.createElement("a");
  quickWhatsapp.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello, I’d like to ask about your services.")}`;
  quickWhatsapp.target = "_blank";
  quickWhatsapp.rel = "noopener noreferrer";
  quickWhatsapp.setAttribute("aria-label", "Start a WhatsApp conversation");
  const whatsappIcon = document.createElement("span");
  whatsappIcon.className = "quick-contact-icon";
  whatsappIcon.setAttribute("aria-hidden", "true");
  whatsappIcon.textContent = "↗";
  const whatsappLabel = document.createElement("span");
  whatsappLabel.textContent = "WhatsApp";
  quickWhatsapp.append(whatsappIcon, whatsappLabel);

  const quickCall = document.createElement("a");
  quickCall.href = `tel:+${whatsappNumber}`;
  quickCall.setAttribute("aria-label", "Call the clinic");
  const callIcon = document.createElement("span");
  callIcon.className = "quick-contact-icon";
  callIcon.setAttribute("aria-hidden", "true");
  callIcon.textContent = "☎";
  const callLabel = document.createElement("span");
  callLabel.textContent = "Call";
  quickCall.append(callIcon, callLabel);

  quickContact.append(quickWhatsapp, quickCall);
  document.body.append(quickContact);
}

const instagramProfile = document.querySelector('meta[name="clinic-instagram"]')?.getAttribute("content")?.trim();
const instagramLink = document.querySelector('[data-social="instagram"]');
const instagramMatch = instagramProfile?.match(/^https:\/\/(?:www\.)?instagram\.com\/([A-Za-z0-9._]{1,30})\/?(?:\?.*)?$/i);
if (instagramMatch && instagramLink instanceof HTMLAnchorElement) {
  instagramLink.href = `https://www.instagram.com/${instagramMatch[1]}/`;
  instagramLink.hidden = false;
}

const topicTabs = Array.from(document.querySelectorAll('[role="tab"]')).filter((tab) => tab instanceof HTMLButtonElement);

function activateTopicTab(tab, moveFocus) {
  topicTabs.forEach((currentTab) => {
    const isActive = currentTab === tab;
    currentTab.setAttribute("aria-selected", String(isActive));
    currentTab.tabIndex = isActive ? 0 : -1;
    currentTab.classList.toggle("is-active", isActive);

    const panel = document.getElementById(currentTab.getAttribute("aria-controls"));
    if (panel) panel.hidden = !isActive;
  });

  if (moveFocus) tab.focus();
}

topicTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTopicTab(tab, false));
  tab.addEventListener("keydown", (event) => {
    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % topicTabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + topicTabs.length) % topicTabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = topicTabs.length - 1;
    else return;

    event.preventDefault();
    activateTopicTab(topicTabs[nextIndex], true);
  });
});

const photoLightbox = document.querySelector("#photo-lightbox");
if (photoLightbox instanceof HTMLDialogElement) {
  const lightboxImage = photoLightbox.querySelector(".photo-lightbox-image");
  const lightboxCaption = photoLightbox.querySelector(".photo-lightbox-caption");
  const lightboxClose = photoLightbox.querySelector(".lightbox-close");
  let lastGalleryTrigger = null;

  if (lightboxImage instanceof HTMLImageElement && lightboxCaption instanceof HTMLElement && lightboxClose instanceof HTMLButtonElement) {
    document.querySelectorAll("[data-gallery-open]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const sourceImage = trigger.querySelector("img");
        if (!(sourceImage instanceof HTMLImageElement)) return;

        lastGalleryTrigger = trigger instanceof HTMLElement ? trigger : null;
        lightboxImage.src = sourceImage.currentSrc || sourceImage.src;
        lightboxImage.alt = sourceImage.alt;
        lightboxCaption.textContent = trigger.closest("figure")?.querySelector("figcaption")?.textContent?.trim() || sourceImage.alt;
        photoLightbox.showModal();
        lightboxClose.focus();
      });
    });

    lightboxClose.addEventListener("click", () => photoLightbox.close());
    photoLightbox.addEventListener("click", (event) => {
      if (event.target === photoLightbox) photoLightbox.close();
    });
    photoLightbox.addEventListener("close", () => {
      lastGalleryTrigger?.focus();
      lastGalleryTrigger = null;
    });
  }
}

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector("[data-carousel-track]");
  const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
  const controls = carousel.querySelector("[data-carousel-controls]");
  const pagination = carousel.querySelector("[data-carousel-pagination]");

  if (
    !(track instanceof HTMLElement) ||
    slides.length < 2
  ) return;

  const hasControls = controls instanceof HTMLElement && pagination instanceof HTMLElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const requestedInterval = Number(carousel.getAttribute("data-autoplay-interval"));
  const interval = Number.isFinite(requestedInterval) && requestedInterval >= 3000
    ? Math.min(requestedInterval, 30000)
    : 6500;
  let currentIndex = 0;
  let autoplayTimer = 0;
  let scrollFrame = 0;

  carousel.classList.add("is-enhanced");
  if (hasControls) controls.hidden = false;

  const getStride = () => {
    if (slides.length > 1) {
      return slides[1].getBoundingClientRect().left - slides[0].getBoundingClientRect().left;
    }

    return slides[0].getBoundingClientRect().width;
  };

  const getMaxIndex = () => {
    const stride = Math.max(1, getStride());
    return Math.max(0, Math.round((track.scrollWidth - track.clientWidth) / stride));
  };

  const getSlideOffset = (index) => {
    const trackBounds = track.getBoundingClientRect();
    const slideBounds = slides[index].getBoundingClientRect();
    return track.scrollLeft + slideBounds.left - trackBounds.left - track.clientLeft;
  };

  const updateControls = () => {
    const maxIndex = getMaxIndex();
    const stride = Math.max(1, getStride());
    currentIndex = Math.min(maxIndex, Math.max(0, Math.round(track.scrollLeft / stride)));

    if (!(pagination instanceof HTMLElement)) return;

    Array.from(pagination.children).forEach((dot, index) => {
      dot.setAttribute("aria-current", String(index === currentIndex));
    });
  };

  const renderPagination = () => {
    if (!(pagination instanceof HTMLElement)) return;

    const maxIndex = getMaxIndex();
    const visibleCount = Math.max(1, Math.round(track.clientWidth / Math.max(1, getStride())));
    pagination.replaceChildren();

    for (let index = 0; index <= maxIndex; index += 1) {
      const dot = document.createElement("button");
      dot.className = "carousel-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Show services ${index + 1} through ${Math.min(slides.length, index + visibleCount)}`);
      dot.setAttribute("aria-current", String(index === currentIndex));
      dot.addEventListener("click", () => goToIndex(index));
      pagination.append(dot);
    }

    updateControls();
  };

  const stopAutoplay = () => {
    window.clearInterval(autoplayTimer);
    autoplayTimer = 0;
  };

  const isInteracting = () => carousel.matches(":hover") || carousel.contains(document.activeElement);

  const startAutoplay = () => {
    stopAutoplay();
    if (isInteracting() || reducedMotion.matches || document.hidden) return;

    autoplayTimer = window.setInterval(() => {
      const maxIndex = getMaxIndex();
      goToIndex(currentIndex >= maxIndex ? 0 : currentIndex + 1);
    }, interval);
  };

  function goToIndex(index) {
    const targetIndex = Math.min(getMaxIndex(), Math.max(0, index));
    track.scrollTo({
      left: getSlideOffset(targetIndex),
      behavior: reducedMotion.matches ? "auto" : "smooth"
    });
    updateControls();
  }

  track.addEventListener("keydown", (event) => {
    if (event.target !== track) return;
    if (event.key === "ArrowRight") goToIndex(currentIndex + 1);
    else if (event.key === "ArrowLeft") goToIndex(currentIndex - 1);
    else if (event.key === "Home") goToIndex(0);
    else if (event.key === "End") goToIndex(getMaxIndex());
    else return;

    event.preventDefault();
  });

  track.addEventListener("scroll", () => {
    window.cancelAnimationFrame(scrollFrame);
    scrollFrame = window.requestAnimationFrame(updateControls);
  }, { passive: true });

  carousel.addEventListener("pointerenter", stopAutoplay);
  carousel.addEventListener("pointerleave", startAutoplay);
  carousel.addEventListener("focusin", stopAutoplay);
  carousel.addEventListener("focusout", () => {
    window.setTimeout(startAutoplay, 0);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });

  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) stopAutoplay();
    else startAutoplay();
  });

  const refreshCarousel = () => {
    const previousIndex = currentIndex;
    renderPagination();
    goToIndex(Math.min(previousIndex, getMaxIndex()), false);
  };

  if ("ResizeObserver" in window) {
    const carouselResizeObserver = new ResizeObserver(refreshCarousel);
    carouselResizeObserver.observe(track);
  } else {
    window.addEventListener("resize", refreshCarousel, { passive: true });
  }

  renderPagination();
  startAutoplay();
});

const revealTargets = document.querySelectorAll(".section-heading, .service-card, .journey-card, .approach-quote, .contact-panel, .development-card, .gallery-card, .topic-explorer");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((target) => {
    target.classList.add("will-reveal");
    revealObserver.observe(target);
  });
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm instanceof HTMLFormElement && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!whatsappNumber || !/^\d{8,15}$/.test(whatsappNumber)) {
      formStatus.textContent = "WhatsApp contact is not configured yet. Please call the clinic directly.";
      return;
    }

    const body = [`Hello, my name is ${name}. I’d like to ask about your speech therapy services.`, message].filter(Boolean).join("\n\n");
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(body)}`;
    const whatsappWindow = window.open(whatsappUrl, "_blank");

    if (whatsappWindow) {
      whatsappWindow.opener = null;
      formStatus.textContent = "A WhatsApp draft opened in a new tab. Review and send it there.";
      return;
    }

    formStatus.textContent = "Your browser blocked the WhatsApp tab. You can open the draft using this link: ";
    const fallbackLink = document.createElement("a");
    fallbackLink.href = whatsappUrl;
    fallbackLink.target = "_blank";
    fallbackLink.rel = "noopener noreferrer";
    fallbackLink.textContent = "Open WhatsApp draft";
    formStatus.append(fallbackLink);
  });
}
