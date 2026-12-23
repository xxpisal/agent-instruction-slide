(function () {
  "use strict";

  var STORAGE_KEY = "agent_instruction_checks_v1";
  var memoryOnly = false;
  var resetTimer = 0;
  var jumpLock = 0;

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
  var copyStatus = document.getElementById("copy-status");

  function prefersReduced() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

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

  function setActive(index) {
    slides.forEach(function (slide, i) {
      var on = i === index;
      var id = slide.id;
      navLinks.forEach(function (link) {
        if (link.getAttribute("href") === "#" + id) {
          if (on) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        }
      });
    });
    var current = slides[index];
    if (current) {
      var title = current.getAttribute("data-slide-title") || current.id;
      if (slideNum) slideNum.textContent = String(index + 1).padStart(2, "0");
      if (slideName) slideName.textContent = title;
    }
    var prev = document.getElementById("prev-slide");
    var next = document.getElementById("next-slide");
    if (prev) prev.disabled = index <= 0;
    if (next) next.disabled = index >= slides.length - 1;
  }

  function activeIndex() {
    var marker = window.scrollY + Math.min(window.innerHeight * 0.35, 220);
    var index = 0;
    slides.forEach(function (slide, i) {
      if (slide.offsetTop <= marker) index = i;
    });
    return index;
  }

  function goTo(index) {
    var next = Math.max(0, Math.min(slides.length - 1, index));
    jumpLock = Date.now() + (prefersReduced() ? 50 : 700);
    slides[next].scrollIntoView({
      behavior: prefersReduced() ? "auto" : "smooth",
      block: "start"
    });
    setActive(next);
    if (history.replaceState) {
      history.replaceState(null, "", "#" + slides[next].id);
    }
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

  document.getElementById("prev-slide").addEventListener("click", function () {
    goTo(activeIndex() - 1);
  });
  document.getElementById("next-slide").addEventListener("click", function () {
    goTo(activeIndex() + 1);
  });

  document.addEventListener("keydown", function (event) {
    var tag = event.target && event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }
    if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "PageDown") {
      event.preventDefault();
      goTo(activeIndex() + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "PageUp") {
      event.preventDefault();
      goTo(activeIndex() - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(slides.length - 1);
    }
  });

  window.addEventListener("scroll", function () {
    if (Date.now() < jumpLock) return;
    setActive(activeIndex());
  }, { passive: true });

  restoreChecks();
  applyFilter("all");
  var hash = window.location.hash.replace("#", "");
  var start = 0;
  slides.forEach(function (slide, i) {
    if (slide.id === hash) start = i;
  });
  setActive(start);
})();
