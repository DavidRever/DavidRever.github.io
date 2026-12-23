(function(){
  "use strict";

  /* Last-resort failsafe: nothing stays hidden for more than 4 seconds. */
  setTimeout(function(){
    var pre = document.getElementById("preloader");
    if (pre) pre.classList.add("done");
    document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in-view"); });
  }, 4000);

  try {

    /* ---------- Preloader (only on first visit in this tab) ---------- */
    var pre = document.getElementById("preloader");
    if (pre){
      var seen = false;
      try { seen = sessionStorage.getItem("seenIntro") === "1"; } catch(e){}
      if (seen){
        pre.classList.add("done");
      } else {
        try { sessionStorage.setItem("seenIntro", "1"); } catch(e){}
        setTimeout(function(){ pre.classList.add("done"); }, 1400);
      }
    }

    /* ---------- Hide figure grids whose images are missing ---------- */
    window.addEventListener("load", function(){
      document.querySelectorAll(".figs").forEach(function(g){
        if (!g.querySelector("figure")) g.style.display = "none";
      });
    });

    /* ---------- Sticky nav state ---------- */
    var header = document.getElementById("siteHeader");
    var onScroll = function(){
      if (!header) return;
      if (window.scrollY > 40) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    document.addEventListener("scroll", onScroll, { passive:true });
    onScroll();

    /* ---------- Scroll reveal ---------- */
    var targets = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window){
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if (entry.isIntersecting){
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      targets.forEach(function(t){ io.observe(t); });
    } else {
      targets.forEach(function(t){ t.classList.add("in-view"); });
    }

    /* ---------- Custom cursor (fine pointer devices only) ---------- */
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches){
      var cursor = document.getElementById("cursor");
      if (cursor){
        cursor.classList.add("active");
        document.addEventListener("mousemove", function(e){
          cursor.style.left = e.clientX + "px";
          cursor.style.top = e.clientY + "px";
        });
        document.querySelectorAll("a, button, .work-card, .exp-card").forEach(function(el){
          el.addEventListener("mouseenter", function(){ cursor.classList.add("grow"); });
          el.addEventListener("mouseleave", function(){ cursor.classList.remove("grow"); });
        });
      }
    }

  } catch (err) {
    var p2 = document.getElementById("preloader");
    if (p2) p2.classList.add("done");
    document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in-view"); });
    console.error("Portfolio script error, showing static view:", err);
  }
})();
