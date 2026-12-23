(function () {
  "use strict";

  var STORAGE_KEY = "agent_instruction_checks_v1";
  var memoryOnly = false;
  var resetTimer = 0;
  var currentIndex = 0;

  var deck = document.getElementById("main");
  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".slide-nav a, .rail a"));
  var boxes = Array.prototype.slice.call(document.querySelectorAll("[data-check]"));
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var notes = Array.prototype.slice.call(document.querySelectorAll(".note"));
  var filterEmpty = document.getElementById("filter-empty");
  var filterLive = document.getElementById("filter-live");
  var meter = document.getElementById("check-meter");
  var meterFill = document.getElementById("meter-fill");
  var meterText = document.getElementById("meter-text");
  var navProgress = document.getElementById("nav-progress");
  var navMeterFill = document.getElementById("nav-meter-fill");
  var emptyState = document.getElementById("checks-empty");
  var doneState = document.getElementById("checks-done");
  var storageError = document.getElementById("storage-error");
  var saveStatus = document.getElementById("save-status");
  var resetButton = document.getElementById("reset-checks");
  var slideNum = document.getElementById("slide-num");
  var slideName = document.getElementById("slide-name");
  var slideTotal = document.getElementById("slide-total");
  var copyStatus = document.getElementById("copy-status");
  var themeButton = document.getElementById("theme-toggle");
  var gridButton = document.getElementById("grid-toggle");
  var menu = document.getElementById("slide-menu");
  var menuButton = document.getElementById("slide-menu-btn");
  var track = document.getElementById("dock-track");
  var THEME_KEY = "agent_instruction_theme";

  function applyTheme(theme) {
    var isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isDark ? "#161311" : "#fcfbf9");
    if (!themeButton) return;
    themeButton.setAttribute("aria-pressed", isDark ? "true" : "false");
    themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    var label = themeButton.querySelector(".theme-label");
    if (label) label.textContent = isDark ? "Light" : "Dark";
  }

  function setGrid(on) {
    document.body.classList.toggle("is-plain", !on);
    if (!gridButton) return;
    gridButton.setAttribute("aria-pressed", on ? "true" : "false");
    gridButton.setAttribute("aria-label", on ? "Hide dot grid" : "Show dot grid");
  }

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (err) {
        memoryOnly = true;
        if (storageError) storageError.hidden = false;
      }
    });
  }
  applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");

  function readStore() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      return parsed;
    } catch (err) {
      memoryOnly = true;
      if (storageError) storageError.hidden = false;
      return {};
    }
  }

  function writeStore(state) {
    if (memoryOnly) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      memoryOnly = true;
      if (storageError) storageError.hidden = false;
    }
  }

  function collectState() {
    var state = {};
    boxes.forEach(function (box) {
      if (box.checked) state[box.getAttribute("data-check")] = true;
    });
    return state;
  }

  function setStatus(message) {
    if (saveStatus) saveStatus.textContent = message;
  }

  function updateProgress() {
    var groups = {};
    var done = 0;
    boxes.forEach(function (box) {
      var group = box.getAttribute("data-group") || "all";
      if (!groups[group]) groups[group] = { done: 0, total: 0 };
      groups[group].total += 1;
      if (box.checked) {
        groups[group].done += 1;
        done += 1;
      }
    });

    var total = boxes.length;
    var pct = total === 0 ? 0 : Math.round((done / total) * 100);
    if (navProgress) navProgress.textContent = done + "/" + total;
    if (navMeterFill) navMeterFill.style.width = pct + "%";
    if (meterFill) meterFill.style.width = pct + "%";
    if (meterText) meterText.textContent = done + " / " + total;
    if (meter) {
      meter.setAttribute("aria-valuemax", String(total));
      meter.setAttribute("aria-valuenow", String(done));
      meter.setAttribute("aria-valuetext", done + " of " + total + " checks");
    }
    if (emptyState) emptyState.hidden = done !== 0;
    if (doneState) doneState.hidden = total === 0 || done !== total;

    Object.keys(groups).forEach(function (group) {
      var el = document.querySelector('[data-group-count="' + group + '"]');
      if (el) el.textContent = groups[group].done + "/" + groups[group].total;
    });
  }

  function restoreChecks() {
    var saved = readStore();
    boxes.forEach(function (box) {
      var id = box.getAttribute("data-check");
      box.checked = saved[id] === true;
    });
    updateProgress();
  }

  function disarmReset() {
    window.clearTimeout(resetTimer);
    if (!resetButton) return;
    resetButton.classList.remove("armed");
    resetButton.textContent = "Reset checks";
    resetButton.setAttribute("aria-describedby", "save-status");
  }

  function resetChecks() {
    boxes.forEach(function (box) {
      box.checked = false;
    });
    writeStore({});
    updateProgress();
    disarmReset();
    setStatus("Checklist cleared.");
  }

  function applyFilter(name) {
    var visible = 0;
    notes.forEach(function (note) {
      var match = name === "all" || note.getAttribute("data-category") === name;
      note.classList.toggle("is-dim", !match);
      if (match) visible += 1;
    });
    filterButtons.forEach(function (button) {
      var on = button.getAttribute("data-filter") === name;
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (filterEmpty) filterEmpty.hidden = visible !== 0;
    if (filterLive) {
      filterLive.textContent = visible === 0
        ? "No files in this category."
        : "Showing " + visible + (visible === 1 ? " file." : " files.");
    }
  }

  function slideLinks() {
    return Array.prototype.slice.call(document.querySelectorAll(".slide-menu a, .rail a"));
  }

  function setActive(index) {
    slides.forEach(function (slide, i) {
      var on = i === index;
      var id = slide.id;
      slideLinks().forEach(function (link) {
        if (link.getAttribute("href") === "#" + id) {
          if (on) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        }
      });
      if (track && track.children[i]) {
        track.children[i].classList.toggle("is-current", on);
        track.children[i].classList.toggle("is-done", i < index);
      }
    });
    var current = slides[index];
    if (current) {
      var title = current.getAttribute("data-slide-title") || current.id;
      if (slideNum) slideNum.textContent = String(index + 1).padStart(2, "0");
      if (slideName) slideName.textContent = title;
    }
    var atStart = index <= 0;
    var atEnd = index >= slides.length - 1;
    Array.prototype.forEach.call(document.querySelectorAll(".js-prev"), function (button) {
      button.disabled = atStart;
    });
    Array.prototype.forEach.call(document.querySelectorAll(".js-next"), function (button) {
      button.disabled = atEnd;
    });
    if (slideTotal) slideTotal.textContent = String(slides.length).padStart(2, "0");
  }

  function goTo(index, direction) {
    var next = Math.max(0, Math.min(slides.length - 1, index));
    if (next === currentIndex && slides[next] && slides[next].classList.contains("is-current")) {
      setActive(next);
      return;
    }
    var step = direction || (next > currentIndex ? 1 : -1);
    currentIndex = next;
    slides.forEach(function (slide, i) {
      var on = i === next;
      slide.classList.toggle("is-current", on);
      slide.hidden = !on;
      if (on) {
        slide.removeAttribute("inert");
        slide.scrollTop = 0;
      } else {
        slide.setAttribute("inert", "");
      }
    });
    if (deck) {
      deck.classList.remove("is-forward", "is-back");
      if (step !== 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        void deck.offsetWidth;
        deck.classList.add(step > 0 ? "is-forward" : "is-back");
      }
    }
    setActive(next);
    if (history.replaceState) {
      history.replaceState(null, "", "#" + slides[next].id);
    }
  }

  function indexFromHash() {
    var hash = window.location.hash.replace("#", "");
    var found = 0;
    slides.forEach(function (slide, i) {
      if (slide.id === hash) found = i;
    });
    return found;
  }

  boxes.forEach(function (box) {
    box.addEventListener("change", function () {
      disarmReset();
      writeStore(collectState());
      updateProgress();
      setStatus(memoryOnly ? "Kept for this visit only." : "Saved in this browser.");
    });
  });

  if (resetButton) {
    resetButton.addEventListener("click", function () {
      if (!resetButton.classList.contains("armed")) {
        resetButton.classList.add("armed");
        resetButton.textContent = "Click again to clear";
        setStatus("Reset is armed. Click again to clear every check.");
        resetTimer = window.setTimeout(disarmReset, 4000);
        return;
      }
      resetChecks();
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.getAttribute("data-filter") || "all");
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll(".note-toggle"), function (button) {
    button.addEventListener("click", function () {
      var panel = document.getElementById(button.getAttribute("aria-controls"));
      var open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", open ? "false" : "true");
      if (panel) panel.hidden = open;
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (button) {
    button.addEventListener("click", function () {
      var source = document.getElementById(button.getAttribute("data-copy"));
      var text = source ? source.textContent || "" : "";
      function fail() {
        if (copyStatus) copyStatus.textContent = "Copy failed. Select the note and copy it manually.";
      }
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        fail();
        return;
      }
      navigator.clipboard.writeText(text).then(function () {
        if (copyStatus) copyStatus.textContent = "Copied " + (button.getAttribute("data-copy-label") || "prompt") + ".";
      }).catch(fail);
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll(".js-prev"), function (button) {
    button.addEventListener("click", function () {
      goTo(currentIndex - 1, -1);
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll(".js-next"), function (button) {
    button.addEventListener("click", function () {
      goTo(currentIndex + 1, 1);
    });
  });

  document.addEventListener("click", function (event) {
    var link = event.target.closest("a[href^='#']");
    if (!link) return;
    var id = link.getAttribute("href").slice(1);
    var index = -1;
    slides.forEach(function (slide, i) {
      if (slide.id === id) index = i;
    });
    if (index < 0) return;
    event.preventDefault();
    if (menu) {
      menu.hidden = true;
      if (menuButton) menuButton.setAttribute("aria-expanded", "false");
    }
    goTo(index, index >= currentIndex ? 1 : -1);
  });

  if (menu && menuButton) {
    slides.forEach(function (slide, i) {
      var link = document.createElement("a");
      var title = slide.getAttribute("data-slide-title") || slide.id;
      link.href = "#" + slide.id;
      link.textContent = String(i + 1).padStart(2, "0") + "  " + title;
      menu.appendChild(link);
    });
    menuButton.addEventListener("click", function () {
      var open = menu.hidden;
      menu.hidden = !open;
      menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (event) {
      if (menu.hidden) return;
      if (menuButton.contains(event.target) || menu.contains(event.target)) return;
      menu.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
    });
  }

  if (track) {
    slides.forEach(function () {
      track.appendChild(document.createElement("span")).className = "dash";
    });
  }

  if (gridButton) {
    gridButton.addEventListener("click", function () {
      setGrid(gridButton.getAttribute("aria-pressed") !== "true");
    });
  }

  document.addEventListener("keydown", function (event) {
    var tag = event.target && event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON" || event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }
    if (event.key === "d" || event.key === "D") {
      event.preventDefault();
      if (themeButton) themeButton.click();
      return;
    }
    if (event.key === "g" || event.key === "G") {
      event.preventDefault();
      if (gridButton) gridButton.click();
      return;
    }
    var slide = slides[currentIndex];
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (slide && slide.scrollHeight > slide.clientHeight + 4) {
        return;
      }
    }
    if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ") {
      event.preventDefault();
      goTo(currentIndex + 1, 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "PageUp") {
      event.preventDefault();
      goTo(currentIndex - 1, -1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0, -1);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(slides.length - 1, 1);
    }
  });

  window.addEventListener("hashchange", function () {
    goTo(indexFromHash());
  });

  restoreChecks();
  applyFilter("all");
  document.documentElement.classList.remove("deck-boot");
  currentIndex = -1;
  goTo(indexFromHash(), 0);
})();
