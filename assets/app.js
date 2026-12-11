/* MRI Data Lab - shared app code.
   Renders every page from the data files in /data.
   Progress lives in localStorage, so it works on GitHub Pages with no backend. */

(function () {
  "use strict";

  const PKEY = "mridatalab.progress.v1";
  const CODES = [];

  /* ---------- tiny helpers ---------- */

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Inline markdown: `code` and **bold**. Text is escaped first. */
  function md(value) {
    return esc(value)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }

  function params() {
    return new URLSearchParams(window.location.search);
  }

  function getWeek(n) {
    return window["WEEK" + n] || null;
  }

  function allWeeks() {
    return [1, 2, 3, 4].map(getWeek).filter(Boolean);
  }

  function allLessons() {
    const out = [];
    allWeeks().forEach(function (w) {
      (w.lessons || []).forEach(function (l, i) {
        out.push(Object.assign({ week: w.number, index: i + 1 }, l));
      });
    });
    return out;
  }

  function allProblems() {
    const out = [];
    allWeeks().forEach(function (w) {
      (w.practice || []).forEach(function (p) {
        out.push(Object.assign({ week: w.number }, p));
      });
    });
    return out;
  }

  /* ---------- progress ---------- */

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(PKEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function isDone(id) {
    return Boolean(loadProgress()[id]);
  }

  function setDone(id, on) {
    const p = loadProgress();
    if (on) p[id] = Date.now();
    else delete p[id];
    try {
      localStorage.setItem(PKEY, JSON.stringify(p));
    } catch (e) {}
    document.dispatchEvent(new CustomEvent("progresschange"));
  }

  function countDone(items) {
    return items.filter(function (x) {
      return isDone(x.id);
    }).length;
  }

  function doneButton(id, label) {
    const on = isDone(id);
    return (
      '<button class="btn btn-sm ' +
      (on ? "btn-primary" : "btn-ghost") +
      '" data-done="' +
      esc(id) +
      '">' +
      (on ? "&#10003; Done" : esc(label || "Mark complete")) +
      "</button>"
    );
  }

  /* ---------- code blocks ---------- */

  function codeBlock(code, label) {
    if (!code) return "";
    const i = CODES.push(code) - 1;
    return (
      '<div class="code"><div class="code-head"><span>' +
      esc(label || "python") +
      '</span><button class="copy" data-copy="' +
      i +
      '">copy</button></div><pre><code>' +
      esc(code) +
      "</code></pre></div>"
    );
  }

  document.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const text = CODES[Number(btn.dataset.copy)] || "";
    const done = function () {
      btn.textContent = "copied";
      btn.classList.add("ok");
      setTimeout(function () {
        btn.textContent = "copy";
        btn.classList.remove("ok");
      }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {});
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (err) {}
      ta.remove();
    }
  });

  document.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-done]");
    if (!btn) return;
    if (btn.tagName === "BUTTON") {
      e.preventDefault();
      e.stopPropagation();
    }
    setDone(btn.dataset.done, !isDone(btn.dataset.done));
  });

  function progressBar(done, total, label) {
    const pct = total ? Math.round((done / total) * 100) : 0;
    return (
      '<div><div class="progress-label"><span>' +
      esc(label || "Progress") +
      "</span><span>" +
      done +
      " / " +
      total +
      " &middot; " +
      pct +
      '%</span></div><div class="progress"><span style="width:' +
      pct +
      '%"></span></div></div>'
    );
  }

  /* ---------- shared chrome ---------- */

  function mountChrome() {
    const page = document.body.dataset.page;
    $$(".nav a[data-nav]").forEach(function (a) {
      if (a.dataset.nav === page) a.setAttribute("aria-current", "page");
    });
    $$("[data-weeklink]").forEach(function (a) {
      const w = getWeek(Number(a.dataset.weeklink));
      if (w) a.title = w.title;
    });
  }

  function footerYear() {
    const el = $("#year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ---------- page: home ---------- */

  function renderHome() {
    mountChrome();
    footerYear();

    const weeksEl = $("#week-tiles");
    if (weeksEl) {
      weeksEl.innerHTML = allWeeks()
        .map(function (w) {
          const done = countDone(w.lessons || []);
          const total = (w.lessons || []).length;
          const pct = total ? Math.round((done / total) * 100) : 0;
          return (
            '<a class="card week-tile" href="week.html?w=' +
            w.number +
            '"><span class="num">WEEK ' +
            w.number +
            "</span><span>" +
            esc(w.title) +
            '</span><span class="small muted">' +
            esc(w.subtitle || "") +
            '</span><div class="progress"><span style="width:' +
            pct +
            '%"></span></div><span class="meta">' +
            total +
            " lessons &middot; " +
            done +
            " done</span></a>"
          );
        })
        .join("");
    }

    const lessons = allLessons();
    const problems = allProblems();
    const statLessons = $("#stat-lessons");
    const statProblems = $("#stat-problems");
    const statProjects = $("#stat-projects");
    if (statLessons) statLessons.textContent = String(lessons.length);
    if (statProblems) statProblems.textContent = String(problems.length);
    if (statProjects) statProjects.textContent = "6 + 4";

    const overall = $("#overall");
    if (overall) {
      const done = countDone(lessons);
      overall.innerHTML =
        progressBar(done, lessons.length, "Lessons complete") +
        '<div class="small muted" style="margin-top:.6rem">' +
        countDone(problems) +
        " of " +
        problems.length +
        " practice problems done. Progress saves in this browser.</div>";
    }
  }

  /* ---------- page: week ---------- */

  function renderWeek() {
    mountChrome();
    footerYear();

    const n = Number(params().get("w") || 1);
    const w = getWeek(n);
    const root = $("#week-root");
    if (!root) return;
    if (!w) {
      root.innerHTML = '<p>No week data found. Open the <a href="curriculum.html">outline</a>.</p>';
      return;
    }
    document.title = "Week " + w.number + " - " + w.title + " | MRI Data Lab";

    const lessons = w.lessons || [];
    const practice = w.practice || [];
    const done = countDone(lessons);

    const head =
      '<div class="crumbs"><a href="index.html">Home</a><span>/</span><a href="curriculum.html">Outline</a><span>/</span>Week ' +
      w.number +
      "</div>" +
      '<div class="chip-row" style="margin-bottom:.7rem"><span class="chip chip-cyan">Week ' +
      w.number +
      " of 4</span><span class=\"chip\">" +
      esc(w.hours || "") +
      '</span><span class="chip">' +
      esc(w.outline || "") +
      "</span></div>" +
      "<h1>" +
      esc(w.title) +
      "</h1>" +
      '<p class="lead">' +
      md(w.goal || w.subtitle || "") +
      "</p>" +
      '<div style="max-width:520px;margin:1.2rem 0 0">' +
      progressBar(done, lessons.length, "This week") +
      "</div>";

    /* day plan */
    const plan =
      '<h2 style="margin-top:2.4rem">The week at a glance</h2><div class="plan">' +
      (w.days || [])
        .map(function (d) {
          return (
            '<div class="day-card"><div class="day">' +
            esc(d.day) +
            "</div><h4>" +
            esc(d.title) +
            "</h4><ul>" +
            (d.blocks || [])
              .map(function (b) {
                return "<li>" + md(b) + "</li>";
              })
              .join("") +
            "</ul></div>"
          );
        })
        .join("") +
      "</div>";

    /* lessons */
    const lessonList =
      '<h2 id="lessons" style="margin-top:2.6rem">Lessons</h2>' +
      '<p class="muted small">Work in order. Each lesson has one concept you must be able to do without notes.</p>' +
      '<div class="lesson-list">' +
      lessons
        .map(function (l, i) {
          return (
            '<a class="lesson-row" href="lesson.html?w=' +
            w.number +
            "&amp;l=" +
            esc(l.id) +
            '"><span class="idx">' +
            (i + 1) +
            '</span><span><span class="t">' +
            esc(l.title) +
            '</span><br><span class="r">' +
            esc(l.outlineRef || "") +
            " &middot; " +
            esc(l.time || "") +
            '</span></span><span class="tail"><span class="chip">' +
            esc(l.time || "") +
            '</span><button class="done-dot ' +
            (isDone(l.id) ? "on" : "") +
            '" data-done="' +
            esc(l.id) +
            '" title="Mark lesson complete" aria-label="Mark lesson complete"></button></span></a>'
          );
        })
        .join("") +
      "</div>";

    /* practice */
    const practiceHtml =
      '<h2 id="practice" style="margin-top:2.6rem">Practice</h2>' +
      '<p class="muted small">Do the walkthrough problems with the solution open. Then close it and do the solo problems alone.</p>' +
      practice.map(renderProblem).join("");

    /* mini project */
    const mp = w.miniProject || {};
    const mini =
      '<h2 id="project" style="margin-top:2.6rem">Week project</h2>' +
      '<div class="card"><div class="chip-row" style="margin-bottom:.6rem"><span class="badge-level ' +
      (mp.walkthrough ? "lvl-guided" : "lvl-solo") +
      '">' +
      (mp.walkthrough ? "Guided walkthrough" : "Solo") +
      "</span></div><h3>" +
      esc(mp.title || "") +
      "</h3><p>" +
      md(mp.brief || "") +
      "</p>" +
      (mp.steps && mp.steps.length
        ? "<h4>Steps</h4><ol>" +
          mp.steps
            .map(function (s) {
              return "<li>" + md(s) + "</li>";
            })
            .join("") +
          "</ol>"
        : "") +
      (mp.deliverable ? "<p><strong>Deliverable:</strong> " + md(mp.deliverable) + "</p>" : "") +
      (mp.starter ? "<details><summary>Starter code</summary>" + codeBlock(mp.starter) + "</details>" : "") +
      (mp.solution ? "<details><summary>Full solution</summary>" + codeBlock(mp.solution) + "</details>" : "") +
      '<div class="sticky-cta">' +
      doneButton(mp.id || "w" + w.number + "proj", "Mark project complete") +
      '<a class="btn btn-sm btn-ghost" href="projects.html">See the big projects</a></div></div>';

    /* week nav */
    const prev = n > 1 ? '<a class="btn btn-ghost" href="week.html?w=' + (n - 1) + '">&larr; Week ' + (n - 1) + "</a>" : "";
    const next = n < 4 ? '<a class="btn btn-primary" href="week.html?w=' + (n + 1) + '">Week ' + (n + 1) + " &rarr;</a>" : '<a class="btn btn-primary" href="projects.html">Capstone projects &rarr;</a>';
    const nav = '<div class="sticky-cta" style="margin-top:2.6rem">' + prev + next + "</div>";

    root.innerHTML = head + plan + lessonList + practiceHtml + mini + nav;
  }

  function renderProblem(p) {
    const solo = p.level === "solo";
    return (
      '<div class="problem" id="' +
      esc(p.id) +
      '"><div class="problem-head"><h3>' +
      esc(p.title) +
      '</h3><div class="chip-row"><span class="badge-level ' +
      (solo ? "lvl-solo" : "lvl-guided") +
      '">' +
      (solo ? "Solo" : "Walkthrough") +
      '</span><span class="chip">' +
      esc(p.difficulty || "") +
      "</span></div></div><p class=\"prompt\">" +
      md(p.prompt) +
      "</p>" +
      (p.starter ? "<details><summary>Starter code</summary>" + codeBlock(p.starter) + "</details>" : "") +
      (p.hints && p.hints.length
        ? "<details><summary>Hints</summary><ul>" +
          p.hints
            .map(function (h) {
              return "<li>" + md(h) + "</li>";
            })
            .join("") +
          "</ul></details>"
        : "") +
      (p.solution ? "<details><summary>Solution</summary>" + codeBlock(p.solution) + "</details>" : "") +
      (p.explain ? '<p class="small muted" style="margin-top:.4rem"><strong>What it means:</strong> ' + md(p.explain) + "</p>" : "") +
      '<div class="sticky-cta">' +
      doneButton(p.id) +
      "</div></div>"
    );
  }

  /* ---------- page: lesson ---------- */

  function renderLesson() {
    mountChrome();
    footerYear();

    const q = params();
    const n = Number(q.get("w") || 1);
    const w = getWeek(n);
    const root = $("#lesson-root");
    if (!root) return;
    if (!w) {
      root.innerHTML = '<p>No lesson data found.</p>';
      return;
    }

    let idx = (w.lessons || []).findIndex(function (l) {
      return l.id === q.get("l");
    });
    if (idx < 0) idx = 0;
    const lesson = w.lessons[idx];
    document.title = lesson.title + " | Week " + w.number + " | MRI Data Lab";

    const head =
      '<div class="crumbs"><a href="index.html">Home</a><span>/</span><a href="week.html?w=' +
      w.number +
      '">Week ' +
      w.number +
      "</a><span>/</span>Lesson " +
      (idx + 1) +
      "</div>" +
      '<div class="chip-row" style="margin-bottom:.7rem"><span class="chip chip-cyan">' +
      esc(lesson.outlineRef || "") +
      '</span><span class="chip">' +
      esc(lesson.time || "") +
      '</span><span class="chip">Week ' +
      w.number +
      "</span></div>" +
      "<h1>" +
      esc(lesson.title) +
      "</h1>" +
      '<p class="lead">' +
      md(lesson.objective || "") +
      "</p>" +
      (lesson.mri
        ? '<div class="callout" style="margin-top:1.2rem"><span class="label">Why this matters in the MRI suite</span><p>' +
          md(lesson.mri) +
          "</p></div>"
        : "");

    const concepts = (lesson.concepts || [])
      .map(function (c, i) {
        return (
          '<div class="concept" id="c' +
          i +
          '"><h3>' +
          esc(c.heading) +
          "</h3><p>" +
          md(c.body) +
          "</p>" +
          codeBlock(c.code) +
          "</div>"
        );
      })
      .join("");

    const example = lesson.example
      ? '<h2 id="example">Worked example</h2><h3>' +
        esc(lesson.example.title || "") +
        "</h3><p>" +
        md(lesson.example.body || "") +
        "</p>" +
        codeBlock(lesson.example.code)
      : "";

    const tryIt = lesson.tryIt && lesson.tryIt.prompt
      ? '<h2 id="try">Try it</h2><div class="try-it"><p>' +
        md(lesson.tryIt.prompt) +
        "</p>" +
        (lesson.tryIt.starter ? "<details><summary>Starter code</summary>" + codeBlock(lesson.tryIt.starter) + "</details>" : "") +
        (lesson.tryIt.hints && lesson.tryIt.hints.length
          ? "<details><summary>Hints</summary><ul>" +
            lesson.tryIt.hints
              .map(function (h) {
                return "<li>" + md(h) + "</li>";
              })
              .join("") +
            "</ul></details>"
          : "") +
        (lesson.tryIt.solution ? "<details><summary>Solution</summary>" + codeBlock(lesson.tryIt.solution) + "</details>" : "") +
        "</div>"
      : "";

    const checkpoint = lesson.checkpoint
      ? '<h2 id="check">Checkpoint</h2><div class="callout callout-violet"><span class="label">You are done when</span><p>' +
        md(lesson.checkpoint) +
        '</p></div><div class="sticky-cta">' +
        doneButton(lesson.id) +
        "</div>"
      : "";

    const prev = idx > 0 ? w.lessons[idx - 1] : null;
    const next = idx < w.lessons.length - 1 ? w.lessons[idx + 1] : null;
    const nav =
      '<div class="hr-soft"></div><div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap">' +
      (prev
        ? '<a class="btn btn-ghost" href="lesson.html?w=' + w.number + "&amp;l=" + esc(prev.id) + '">&larr; ' + esc(prev.title) + "</a>"
        : "<span></span>") +
      (next
        ? '<a class="btn btn-primary" href="lesson.html?w=' + w.number + "&amp;l=" + esc(next.id) + '">' + esc(next.title) + " &rarr;</a>"
        : '<a class="btn btn-primary" href="projects.html?p=portfolio-guided">Start the portfolio project &rarr;</a>') +
      "</div>";

    const toc =
      '<div class="toc"><h4>On this page</h4><ol>' +
      (lesson.concepts || [])
        .map(function (c, i) {
          return '<li><a href="#c' + i + '">' + esc(c.heading) + "</a></li>";
        })
        .join("") +
      '</ol><a href="#example">Worked example</a><br><a href="#try">Try it</a><br><a href="#check">Checkpoint</a></div>';

    root.innerHTML =
      '<div class="lesson-layout">' +
      '<aside>' +
      toc +
      '<a class="btn btn-sm btn-ghost" href="week.html?w=' +
      w.number +
      '">All week ' +
      w.number +
      " lessons</a></aside>" +
      '<article class="lesson-body">' +
      head +
      '<h2 id="concepts" style="margin-top:2.2rem">Concepts</h2>' +
      concepts +
      example +
      tryIt +
      checkpoint +
      nav +
      "</article></div>";
  }

  /* ---------- page: curriculum ---------- */

  function renderCurriculum() {
    mountChrome();
    footerYear();

    const list = $("#outline");
    if (!list) return;
    const data = window.OUTLINE;
    if (!data) return;

    const chapterHtml = data.chapters
      .map(function (ch) {
        const rows = ch.items
          .map(function (it) {
            const w = it.week ? getWeek(it.week) : null;
            const lesson = w && it.lesson ? (w.lessons || []).find(function (l) { return l.id === it.lesson; }) : null;
            let target;
            if (lesson) {
              target =
                '<a href="lesson.html?w=' +
                it.week +
                "&amp;l=" +
                esc(lesson.id) +
                '">' +
                esc(lesson.title) +
                " &rarr;</a>";
            } else if (it.week) {
              target =
                '<a href="week.html?w=' +
                it.week +
                '#practice">Week ' +
                it.week +
                " practice set &rarr;</a>";
            } else {
              target = '<span class="muted">' + esc(it.note || "Not covered") + "</span>";
            }
            return (
              '<tr><td class="ref">' +
              esc(it.n) +
              '</td><td><span class="ref">' +
              esc(it.file) +
              "</span><br>" +
              esc(it.name) +
              '</td><td><span class="chip chip-cyan">Week ' +
              esc(it.week || "-") +
              "</span><br>" +
              target +
              "</td></tr>"
            );
          })
          .join("");
        return (
          '<div class="outline-chapter"><div class="section-head"><div><h2>' +
          esc(ch.title) +
          '</h2><p>' +
          md(ch.subtitle || "") +
          "</p></div><span class=\"chip\">" +
          esc(ch.weekLabel || "") +
          '</span></div><div class="card" style="padding:.6rem 1rem"><table class="outline-table"><thead><tr><th>#</th><th>Luke Barousse lesson</th><th>In this bootcamp</th></tr></thead><tbody>' +
          rows +
          "</tbody></table></div></div>"
        );
      })
      .join("");

    list.innerHTML =
      '<div class="callout callout-amber" style="margin-bottom:1.8rem"><span class="label">Source of the outline</span><p>This bootcamp follows the lesson order of <strong>' +
      esc(data.source.name) +
      "</strong> by " +
      esc(data.source.author) +
      '. The videos are free on YouTube. This site replaces his job-postings dataset with MRI department data and adds a 4-week schedule, walkthrough problems and capstones. <a href="' +
      esc(data.source.course) +
      '" target="_blank" rel="noopener">Course page</a> &middot; <a href="' +
      esc(data.source.repo) +
      '" target="_blank" rel="noopener">Code repo</a>.</p></div>' +
      chapterHtml +
      '<div class="callout"><span class="label">Added in this bootcamp</span><p>Luke ends with one guided project. This version adds a solo version of that project, two guided capstones and two solo capstones. See the <a href="projects.html">projects page</a>.</p></div>';
  }

  /* ---------- page: projects ---------- */

  function renderProjects() {
    mountChrome();
    footerYear();

    const root = $("#projects-root");
    if (!root) return;
    const P = window.PROJECTS;
    if (!P) return;

    const jump = [];
    function projectCard(proj, tag) {
      if (!proj) return "";
      jump.push({ id: proj.id, title: proj.title });
      const guided = proj.level !== "Solo";
      const questions = (proj.questions || [])
        .map(function (q, i) {
          return (
            '<div class="concept"><h3>Q' +
            (i + 1) +
            ". " +
            esc(q.q) +
            "</h3>" +
            (q.approach ? "<p>" + md(q.approach) + "</p>" : "") +
            codeBlock(q.code) +
            (q.insight ? '<p class="small muted"><strong>How to say it:</strong> ' + md(q.insight) + "</p>" : "") +
            "</div>"
          );
        })
        .join("");
      const parts = (proj.parts || [])
        .map(function (p) {
          return (
            '<div class="card" style="margin-bottom:.8rem"><h4>' +
            esc(p.name) +
            "</h4><p>" +
            md(p.goal) +
            "</p>" +
            (p.steps && p.steps.length
              ? "<ol>" +
                p.steps
                  .map(function (s) {
                    return "<li>" + md(s) + "</li>";
                  })
                  .join("") +
                "</ol>"
              : "") +
            (p.checkpoint ? '<p class="small muted"><strong>Gate:</strong> ' + md(p.checkpoint) + "</p>" : "") +
            "</div>"
          );
        })
        .join("");
      const rubric = (proj.rubric || [])
        .map(function (r) {
          return (
            "<tr><td>" +
            esc(r.criterion) +
            '</td><td class="ref">' +
            esc(r.weight) +
            "</td><td>" +
            esc(r.excellent) +
            "</td></tr>"
          );
        })
        .join("");
      const stretch = (proj.stretch || []).map(function (s) { return "<li>" + md(s) + "</li>"; }).join("");

      return (
        '<article class="card" id="' +
        esc(proj.id) +
        '" style="margin-bottom:1.4rem;scroll-margin-top:90px"><div class="chip-row" style="margin-bottom:.6rem"><span class="badge-level ' +
        (guided ? "lvl-guided" : "lvl-solo") +
        '">' +
        esc(proj.level || "") +
        '</span><span class="chip">' +
        esc(proj.hours || "") +
        '</span><span class="chip">' +
        esc(tag) +
        '</span></div><h2 style="margin-bottom:.5rem">' +
        esc(proj.title) +
        "</h2><p>" +
        md(proj.brief) +
        "</p>" +
        '<div class="chip-row" style="margin-bottom:1rem"><span class="chip chip-cyan">' +
        esc(proj.dataset || "") +
        "</span>" +
        (proj.stack || []).map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join("") +
        "</div>" +
        (parts ? "<h3>Build it in parts</h3>" + parts : "") +
        (questions ? "<h3 style=\"margin-top:1.4rem\">Analysis questions</h3>" + questions : "") +
        ((proj.deliverables || []).length
          ? "<h3>Deliverables</h3><ul>" +
            proj.deliverables.map(function (d) { return "<li>" + md(d) + "</li>"; }).join("") +
            "</ul>"
          : "") +
        (rubric
          ? "<h3>Grading rubric</h3><div style=\"overflow-x:auto\"><table><thead><tr><th>Criterion</th><th>Weight</th><th>What strong work looks like</th></tr></thead><tbody>" +
            rubric +
            "</tbody></table></div>"
          : "") +
        (stretch ? "<h3>Stretch</h3><ul>" + stretch + "</ul>" : "") +
        '<div class="sticky-cta">' +
        doneButton(proj.id, "Mark project complete") +
        "</div></article>"
      );
    }

    const body =
      '<p class="lead">' + md(P.intro || "") + "</p>" +
      '<div id="jump" class="card" style="margin:1.4rem 0"><h4>On this page</h4><ul style="margin-bottom:0">' +
      '<li><a href="#portfolio">Portfolio project</a></li>' +
      '<li><a href="#capstones">Capstone projects</a></li>' +
      "</ul></div>" +
      '<h2 id="portfolio" style="scroll-margin-top:90px">Portfolio project</h2>' +
      '<p class="muted">Luke\'s Ch 3 project, rebuilt on MRI job postings. Do the guided version first, then the solo version with your own angle.</p>' +
      projectCard(P.portfolio && P.portfolio.walkthrough, "Portfolio") +
      projectCard(P.portfolio && P.portfolio.solo, "Portfolio") +
      '<h2 id="capstones" style="margin-top:2.4rem;scroll-margin-top:90px">Capstone projects</h2>' +
      '<p class="muted">Two guided capstones give you the full method. The two solo capstones are the graduation test: no code, just the brief and the rubric.</p>' +
      ((P.capstones && P.capstones.walkthrough) || []).map(function (p) { return projectCard(p, "Capstone"); }).join("") +
      ((P.capstones && P.capstones.solo) || []).map(function (p) { return projectCard(p, "Capstone"); }).join("");

    root.innerHTML = body;

    const jumpEl = $("#jump ul");
    if (jumpEl) {
      jumpEl.innerHTML = jump
        .map(function (j) { return '<li><a href="#' + esc(j.id) + '">' + esc(j.title) + "</a></li>"; })
        .join("");
    }
  }

  /* ---------- route ---------- */

  function render() {
    const page = document.body.dataset.page;
    if (page === "home") renderHome();
    else if (page === "week") renderWeek();
    else if (page === "lesson") renderLesson();
    else if (page === "curriculum") renderCurriculum();
    else if (page === "projects") renderProjects();
  }

  document.addEventListener("progresschange", function () {
    render();
  });

  document.addEventListener("DOMContentLoaded", render);

  window.MRILab = {
    setDone: setDone,
    isDone: isDone,
    reset: function () {
      localStorage.removeItem(PKEY);
      render();
    }
  };
})();
