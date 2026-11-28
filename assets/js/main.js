(function(){
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* restore a saved theme (also set inline in <head> to avoid a flash) */
  try{
    var saved = localStorage.getItem("sk-theme");
    if(saved) root.setAttribute("data-theme", saved);
  }catch(e){}

  /* ---------- theme ---------- */
  function theme(){
    return root.getAttribute("data-theme") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  var themeBtn = document.getElementById("themeBtn");
  if(themeBtn) themeBtn.addEventListener("click", function(){
    root.setAttribute("data-theme", theme()==="dark" ? "light" : "dark");
    try{ localStorage.setItem("sk-theme", theme()); }catch(e){}
    readMesh();
  });

  /* ---------- mobile menu ---------- */
  var menu = document.getElementById("menu") || document.createElement("div");
  var burger = document.getElementById("burger");
  if(burger) burger.addEventListener("click", function(){
    menu.classList.toggle("open");
    burger.textContent = menu.classList.contains("open") ? "✕" : "☰";
  });

  /* ---------- scroll reveal ---------- */
  function observeIn(scope){
    var items = scope.querySelectorAll(".reveal");
    if(!("IntersectionObserver" in window) || reduce){
      items.forEach(function(el){ el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e,i){
        if(e.isIntersecting){
          e.target.style.transitionDelay = Math.min(i*65,260)+"ms";
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },{threshold:0.1,rootMargin:"0px 0px -50px 0px"});
    items.forEach(function(el){ io.observe(el); });
  }
  observeIn(document);

  /* ---------- submenus ---------- */
  /* On desktop CSS :hover opens the panel. On narrow screens the parent
     button toggles its own submenu instead of following its link. */
  document.querySelectorAll(".mi.has-sub > button, .mi.has-sub > a.top").forEach(function(trigger){
    trigger.addEventListener("click", function(ev){
      if(window.innerWidth > 1100) return;      /* desktop: let the link work */
      ev.preventDefault();
      var mi = trigger.parentElement;
      var wasOpen = mi.classList.contains("open");
      document.querySelectorAll(".mi.open").forEach(function(m){ m.classList.remove("open"); });
      if(!wasOpen) mi.classList.add("open");
    });
  });

  document.addEventListener("keydown", function(ev){
    if(ev.key === "Escape"){
      document.querySelectorAll(".mi.open").forEach(function(m){ m.classList.remove("open"); });
      menu.classList.remove("open");
    }
  });

  /* ---------- land on a section (#hash, same page or arriving) ---------- */
  function flash(el){
    if(reduce || !el) return;
    el.classList.remove("landed");
    void el.offsetWidth;
    el.classList.add("landed");
    setTimeout(function(){ el.classList.remove("landed"); }, 1500);
  }

  function scrollToSection(el, smooth){
    if(!el) return;
    el.querySelectorAll(".reveal").forEach(function(r){ r.classList.add("in"); });
    var navH = document.querySelector(".nav") ? document.querySelector(".nav").offsetHeight : 0;
    var y = el.getBoundingClientRect().top + window.pageYOffset - navH - 14;
    window.scrollTo({top: Math.max(y, 0), behavior: (smooth && !reduce) ? "smooth" : "auto"});
    flash(el);
  }

  /* intercept in-page anchor links so the sticky nav never covers the heading */
  document.addEventListener("click", function(ev){
    var a = ev.target.closest('a[href*="#"]');
    if(!a) return;
    var href = a.getAttribute("href");
    var hash = href.slice(href.indexOf("#") + 1);
    if(!hash) return;
    var samePage = href.indexOf("#") === 0 ||
      href.split("#")[0] === location.pathname.split("/").pop() ||
      href.split("#")[0] === "";
    if(!samePage) return;                       /* let the browser navigate */
    if(!resolveHash(hash)) return;
    ev.preventDefault();
    menu.classList.remove("open");
    document.querySelectorAll(".mi.open").forEach(function(m){ m.classList.remove("open"); });
    history.replaceState(null, "", "#" + hash);
    requestAnimationFrame(function(){ scrollToSection(resolveHash(hash), true); });
  });

  /* A hash may point at content inside a closed tab. Open the right tab first,
     then hand back the element we should actually scroll to. */
  function resolveHash(hash){
    if(!hash) return null;

    /* experience roles: #role-winjit / #role-iitg */
    if(hash.indexOf("role-") === 0){
      var key = hash.slice(5);
      var expBtn = document.querySelector('.exp-tab[data-exp="' + key + '"]');
      if(!expBtn) return null;
      if(!expBtn.classList.contains("on")) expBtn.click();
      return document.getElementById("s-roles") || expBtn;
    }

    var el = document.getElementById(hash);
    if(!el) return null;

    /* project groups: the anchor sits on a group that may be filtered out */
    if(el.dataset.grp){
      var tabBtn = document.querySelector('.tabs button[data-filter="' + el.dataset.grp + '"]');
      if(tabBtn && !tabBtn.classList.contains("on")) tabBtn.click();
    }
    return el;
  }

  /* arriving with a #hash from another page */
  function applyHash(){
    var el = resolveHash(location.hash.slice(1));
    if(!el) return;
    setTimeout(function(){ scrollToSection(el, false); }, 70);
  }
  applyHash();
  window.addEventListener("hashchange", applyHash);


  /* ---------- contact form -> a prefilled email ---------- */
  (function(){
    var form = document.getElementById("mailForm");
    if(!form) return;

    var TO    = "sunnykushwaha189@gmail.com",
        note  = document.getElementById("formNote"),
        DRAFT = "sk-contact-draft";

    var fields = {
      name:    document.getElementById("f-n"),
      email:   document.getElementById("f-e"),
      subject: document.getElementById("f-s"),
      message: document.getElementById("f-m")
    };

    /* keep a draft so a half-typed message survives a reload */
    try{
      var saved = JSON.parse(localStorage.getItem(DRAFT) || "{}");
      Object.keys(fields).forEach(function(k){
        if(saved[k]) fields[k].value = saved[k];
      });
    }catch(e){}

    function saveDraft(){
      try{
        var d = {};
        Object.keys(fields).forEach(function(k){ d[k] = fields[k].value; });
        localStorage.setItem(DRAFT, JSON.stringify(d));
      }catch(e){}
    }
    Object.keys(fields).forEach(function(k){
      fields[k].addEventListener("input", saveDraft);
    });

    function setErr(el, msg){
      var box = form.querySelector('.field-err[data-for="' + el.id + '"]');
      if(box) box.textContent = msg || "";
      el.classList.toggle("invalid", !!msg);
      return !msg;
    }

    function validate(){
      var ok = true;
      ok = setErr(fields.name,  fields.name.value.trim()  ? "" : "Tell me who you are.") && ok;
      var mail = fields.email.value.trim();
      ok = setErr(fields.email,
            !mail ? "I need an address to reply to."
                  : (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail) ? "" : "That address looks incomplete.")) && ok;
      ok = setErr(fields.subject, fields.subject.value.trim() ? "" : "A short subject helps.") && ok;
      ok = setErr(fields.message, fields.message.value.trim().length >= 10
            ? "" : "A line or two more, please.") && ok;
      if(!ok){
        var bad = form.querySelector(".invalid");
        if(bad) bad.focus();
        say("Check the highlighted fields.", true);
      }
      return ok;
    }

    function say(msg, bad){
      note.textContent = msg;
      note.classList.toggle("bad", !!bad);
      note.classList.toggle("good", !bad && !!msg);
    }

    /* where this page actually lives, so the signature is never a guess */
    function siteUrl(){
      return location.origin + location.pathname.replace(/\/[^/]*$/, "/");
    }

    function body(){
      var rule = new Array(45).join("\u2500");
      return fields.message.value.trim()
        + "\n\n" + rule + "\n"
        + "Sent by   " + fields.name.value.trim() + "\n"
        + "Reply to  " + fields.email.value.trim() + "\n\n"
        + "Sunny Kushwaha \u2014 Personal Portfolio\n"
        + "Full Stack Java & AI Engineer \u00b7 Nashik, India\n"
        + siteUrl() + "\n"
        + rule;
    }

    function subject(){
      /* the prefix makes these easy to filter or label in a mailbox */
      return "[Portfolio] " + fields.subject.value.trim()
        + " \u2014 " + fields.name.value.trim();
    }

    /* Gmail's web compose, which works wherever someone is signed into Gmail */
    function gmailUrl(){
      return "https://mail.google.com/mail/?view=cm&fs=1"
        + "&to=" + encodeURIComponent(TO)
        + "&su=" + encodeURIComponent(subject())
        + "&body=" + encodeURIComponent(body());
    }

    /* mailto, which hands off to whatever mail app the device has */
    function mailtoUrl(){
      return "mailto:" + TO
        + "?subject=" + encodeURIComponent(subject())
        + "&body=" + encodeURIComponent(body());
    }

    form.addEventListener("submit", function(ev){
      ev.preventDefault();
      if(!validate()) return;
      var w = window.open(gmailUrl(), "_blank", "noopener");
      if(!w){
        /* popup blocked - fall back to the mail app rather than failing silently */
        location.href = mailtoUrl();
        say("Opening your mail app instead — your browser blocked the new tab.");
        return;
      }
      say("Gmail is open in a new tab with your message ready to send.");
      try{ localStorage.removeItem(DRAFT); }catch(e){}
    });

    document.getElementById("sendMailto").addEventListener("click", function(){
      if(!validate()) return;
      location.href = mailtoUrl();
      say("Handing over to your mail app…");
    });

    document.getElementById("copyMsg").addEventListener("click", function(){
      if(!validate()) return;
      var text = "To: " + TO + "\nSubject: " + subject() + "\n\n" + body();
      function done(){ say("Copied — paste it wherever you like."); }
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
      function fallback(){
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        try{ document.execCommand("copy"); done(); }
        catch(e){ say("Could not copy — select the text manually.", true); }
        document.body.removeChild(ta);
      }
    });

    /* clear an error as soon as the field is corrected */
    Object.keys(fields).forEach(function(k){
      fields[k].addEventListener("input", function(){
        if(fields[k].classList.contains("invalid")) setErr(fields[k], "");
      });
    });
  })();

  /* ---------- gallery: filter + lightbox ---------- */
  (function(){
    var gal = document.getElementById("gal");
    if(!gal) return;
    var tiles = [].slice.call(gal.querySelectorAll(".gi"));

    /* --- category filter --- */
    document.querySelectorAll(".galbar button").forEach(function(b){
      b.addEventListener("click", function(){
        document.querySelectorAll(".galbar button").forEach(function(x){ x.classList.remove("on"); });
        b.classList.add("on");
        var f = b.dataset.gal;
        tiles.forEach(function(g, i){
          var on = f === "all" || g.dataset.gal === f;
          g.style.display = on ? "" : "none";
          g.hidden = !on;
          if(on){
            g.classList.add("in");
            if(!reduce){
              g.style.animation = "none"; void g.offsetWidth;
              g.style.animation = "pgIn .42s cubic-bezier(.2,.8,.3,1) " + Math.min(i * 28, 220) + "ms both";
            }
          }
        });
      });
    });

    /* --- lightbox --- */
    var lb = document.getElementById("lb");
    if(!lb) return;
    var lbImg   = document.getElementById("lbImg"),
        lbTag   = document.getElementById("lbTag"),
        lbTitle = document.getElementById("lbTitle"),
        lbDesc  = document.getElementById("lbDesc"),
        lbCount = document.getElementById("lbCount"),
        lastFocus = null,
        cur = 0;

    function visible(){
      return tiles.filter(function(t){ return t.style.display !== "none"; });
    }

    function open(tile){
      var list = visible();
      cur = list.indexOf(tile);
      if(cur < 0) cur = 0;
      lastFocus = document.activeElement;
      paint(list);
      lb.hidden = false;
      document.body.classList.add("lb-open");
      document.getElementById("lbClose").focus();
    }

    function paint(list){
      list = list || visible();
      var t = list[cur];
      if(!t) return;
      var img = t.querySelector("img");
      lbImg.src = img.getAttribute("src");
      lbImg.alt = img.getAttribute("alt") || "";
      lbTag.textContent   = (t.querySelector(".gi-tag") || {}).textContent || "";
      lbTitle.textContent = (t.querySelector("h4") || {}).textContent || "";
      lbDesc.textContent  = (t.querySelector(".gi-cap p") || {}).textContent || "";
      lbCount.textContent = (cur + 1) + " / " + list.length;
      /* re-run the entrance animation on the figure */
      var fig = lb.querySelector(".lb-fig");
      if(!reduce){ fig.style.animation = "none"; void fig.offsetWidth; fig.style.animation = ""; }
    }

    function step(d){
      var list = visible();
      if(!list.length) return;
      cur = (cur + d + list.length) % list.length;
      paint(list);
    }

    function close(){
      lb.hidden = true;
      document.body.classList.remove("lb-open");
      lbImg.src = "";
      if(lastFocus) lastFocus.focus();
    }

    tiles.forEach(function(t){
      t.addEventListener("click", function(){ open(t); });
      t.addEventListener("keydown", function(ev){
        if(ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); open(t); }
      });
    });

    document.getElementById("lbClose").addEventListener("click", close);
    document.getElementById("lbPrev").addEventListener("click", function(){ step(-1); });
    document.getElementById("lbNext").addEventListener("click", function(){ step(1); });
    lb.addEventListener("click", function(ev){ if(ev.target === lb) close(); });

    document.addEventListener("keydown", function(ev){
      if(lb.hidden) return;
      if(ev.key === "Escape")     { close(); }
      else if(ev.key === "ArrowRight") { step(1); }
      else if(ev.key === "ArrowLeft")  { step(-1); }
    });

    /* swipe on touch */
    var x0 = null;
    lb.addEventListener("touchstart", function(ev){ x0 = ev.touches[0].clientX; }, {passive:true});
    lb.addEventListener("touchend", function(ev){
      if(x0 === null) return;
      var dx = ev.changedTouches[0].clientX - x0;
      if(Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      x0 = null;
    }, {passive:true});
  })();

  /* ---------- recommendation carousel ---------- */
  (function(){
    var spot = document.getElementById("spot");
    if(!spot) return;
    var quotes = spot.querySelectorAll(".quote"),
        dotWrap = document.getElementById("dots"),
        counter = document.getElementById("spotCount"),
        cur = 0, timer = null;

    quotes.forEach(function(_, i){
      var d = document.createElement("button");
      d.className = "dot" + (i === 0 ? " on" : "");
      d.setAttribute("aria-label", "Recommendation " + (i+1));
      d.addEventListener("click", function(){ show(i); rearm(); });
      dotWrap.appendChild(d);
    });
    var dots = dotWrap.querySelectorAll(".dot");

    function pad(n){ return (n < 10 ? "0" : "") + n; }

    function show(i){
      cur = (i + quotes.length) % quotes.length;
      quotes.forEach(function(q, n){ q.classList.toggle("on", n === cur); });
      dots.forEach(function(d, n){ d.classList.toggle("on", n === cur); });
      counter.textContent = pad(cur+1) + " / " + pad(quotes.length);
    }

    function rearm(){
      if(reduce) return;
      clearInterval(timer);
      timer = setInterval(function(){ show(cur + 1); }, 7000);
    }

    document.getElementById("next").addEventListener("click", function(){ show(cur+1); rearm(); });
    document.getElementById("prev").addEventListener("click", function(){ show(cur-1); rearm(); });
    spot.addEventListener("pointerenter", function(){ clearInterval(timer); });
    spot.addEventListener("pointerleave", rearm);

    show(0);
    rearm();
  })();

  /* ---------- recommendation grid pagination ---------- */
  (function(){
    var grid = document.getElementById("recGrid");
    if(!grid) return;
    var cards = [].slice.call(grid.querySelectorAll(".rec")),
        prev = document.getElementById("recPrev"),
        next = document.getElementById("recNext"),
        dotWrap = document.getElementById("recDots"),
        counter = document.getElementById("recCount"),
        page = 0, perPage = 3, pages = 1, dots = [];

    function perPageFor(){
      var w = window.innerWidth;
      return w <= 640 ? 1 : w <= 980 ? 2 : 3;
    }

    function buildDots(){
      dotWrap.innerHTML = "";
      dots = [];
      for(var i = 0; i < pages; i++){
        (function(i){
          var d = document.createElement("button");
          d.className = "dot" + (i === page ? " on" : "");
          d.setAttribute("aria-label", "Recommendations page " + (i+1));
          d.addEventListener("click", function(){ go(i); });
          dotWrap.appendChild(d);
          dots.push(d);
        })(i);
      }
    }

    function pad(n){ return (n < 10 ? "0" : "") + n; }

    function paint(){
      var start = page * perPage;
      cards.forEach(function(c, i){
        var on = i >= start && i < start + perPage;
        c.style.display = on ? "" : "none";
        if(on){
          c.classList.add("in");
          c.style.animation = "none"; void c.offsetWidth;
          c.style.animation = reduce ? "" : "pgIn .42s cubic-bezier(.2,.8,.3,1)";
        }
      });
      dots.forEach(function(d, i){ d.classList.toggle("on", i === page); });
      counter.textContent = pad(page+1) + " / " + pad(pages);
      prev.disabled = page === 0;
      next.disabled = page === pages - 1;
    }

    function go(i){
      page = Math.max(0, Math.min(i, pages - 1));
      paint();
    }

    function layout(){
      var pp = perPageFor();
      if(pp !== perPage || !dots.length){
        var firstCard = page * perPage;
        perPage = pp;
        pages = Math.max(1, Math.ceil(cards.length / perPage));
        page = Math.min(Math.floor(firstCard / perPage), pages - 1);
        buildDots();
      }
      paint();
    }

    next.addEventListener("click", function(){ go(page + 1); });
    prev.addEventListener("click", function(){ go(page - 1); });

    var rt;
    addEventListener("resize", function(){
      clearTimeout(rt); rt = setTimeout(layout, 180);
    });

    layout();
  })();

  /* ---------- experience role tabs ---------- */
  document.querySelectorAll(".exp-tab").forEach(function(t){
    t.addEventListener("click", function(){
      var id = t.dataset.exp;
      document.querySelectorAll(".exp-tab").forEach(function(x){ x.classList.toggle("on", x === t); });
      document.querySelectorAll(".exp-panel").forEach(function(p){
        var on = p.dataset.panel === id;
        p.classList.toggle("on", on);
        if(on) countUp(p);
      });
    });
  });

  /* ---------- role typewriter ---------- */
  (function(){
    var el = document.getElementById("roleText");
    if(!el) return;
    var ROLES = [
      "Java Full Stack Developer",
      "Spring Boot & Microservices Engineer",
      "React / React Native on the front",
      "AI & Agentic Automation Engineer",
      "Security-Aware Backend (VAPT)",
      "SDE @ Winjit Technologies, Nashik"
    ];
    if(reduce){ el.textContent = ROLES[0]; return; }
    var i = 0, c = 0, erasing = false;
    (function tick(){
      var word = ROLES[i];
      c += erasing ? -1 : 1;
      el.textContent = word.slice(0, c);
      var wait = erasing ? 32 : 62;
      if(!erasing && c === word.length){ erasing = true; wait = 1700; }
      else if(erasing && c === 0){ erasing = false; i = (i+1) % ROLES.length; wait = 320; }
      setTimeout(tick, wait);
    })();
  })();

  /* ---------- back to top ---------- */
  var toTop = document.getElementById("toTop");
  addEventListener("scroll", function(){
    toTop.classList.toggle("show", scrollY > 420);
  }, {passive:true});
  toTop.addEventListener("click", function(){
    scrollTo({top:0, behavior: reduce ? "auto" : "smooth"});
  });

  /* ---------- project tabs ---------- */
  document.querySelectorAll(".tabs button").forEach(function(b){
    b.addEventListener("click", function(){
      document.querySelectorAll(".tabs button").forEach(function(x){ x.classList.remove("on"); });
      b.classList.add("on");
      var f = b.dataset.filter;
      document.querySelectorAll(".grp").forEach(function(g){
        var show = f === "all" || g.dataset.grp === f;
        g.style.display = show ? "" : "none";
        if(show){
          g.style.animation = "none";
          void g.offsetWidth;
          g.style.animation = "";
          g.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in"); });
        }
      });
    });
  });

  /* ---------- card spotlight ---------- */
  document.addEventListener("pointermove", function(ev){
    var c = ev.target.closest(".card");
    if(!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty("--mx",(ev.clientX-r.left)+"px");
    c.style.setProperty("--my",(ev.clientY-r.top)+"px");
  });

  /* ---------- count up ---------- */
  function animateNumber(el){
    var target = parseFloat(el.dataset.count);
    if(isNaN(target)) return;
    var dec = (el.dataset.count.split(".")[1] || "").length;
    var t0 = 0;
    requestAnimationFrame(function step(ts){
      if(!t0) t0 = ts;
      var p = Math.min((ts-t0)/1000,1), e = 1-Math.pow(1-p,3);
      el.textContent = dec ? (target*e).toFixed(dec) : Math.round(target*e);
      if(p < 1) requestAnimationFrame(step);
    });
  }

  function countUp(scope){
    if(reduce) return;
    scope.querySelectorAll("[data-count]").forEach(function(el){
      el.dataset.done = "";
      animateNumber(el);
    });
  }

  if(!reduce){
    document.querySelectorAll("[data-count]").forEach(function(el){
      new IntersectionObserver(function(es, obs){
        if(!es[0].isIntersecting) return;
        obs.disconnect();
        animateNumber(el);
      },{threshold:0.4}).observe(el);
    });
  }

  /* ---------- hero: live service mesh ---------- */
  var cv = document.getElementById("mesh");
  var ctx = cv ? cv.getContext("2d") : null;
  var nodes = [], edges = [], pkts = [], W = 0, H = 0, M = {};

  function readMesh(){
    if(!cv) return;
    var cs = getComputedStyle(root);
    M.dot = cs.getPropertyValue("--mesh-dot").trim() || "#FFB23F";
    M.ln  = cs.getPropertyValue("--mesh-ln").trim()  || "#FFFFFF";
    M.a   = parseFloat(cs.getPropertyValue("--mesh-a")) || 0.1;
  }

  function sizeMesh(){
    if(!cv) return;
    var r = cv.parentElement.getBoundingClientRect();
    if(!r.width) return;
    var dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = W*dpr; cv.height = H*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    var n = W < 700 ? 14 : W < 1100 ? 22 : 32;
    nodes = [];
    for(var i=0;i<n;i++){
      nodes.push({
        x:Math.random()*W, y:Math.random()*H,
        vx:(Math.random()-0.5)*0.15, vy:(Math.random()-0.5)*0.15,
        r:Math.random()<0.2 ? 3 : 1.5, hub:Math.random()<0.2
      });
    }
    pkts = [];
  }

  function rgba(hex,a){
    hex = hex.replace("#","");
    if(hex.length===3) hex = hex.split("").map(function(c){return c+c;}).join("");
    var v = parseInt(hex,16);
    return "rgba("+((v>>16)&255)+","+((v>>8)&255)+","+(v&255)+","+a+")";
  }

  function frame(){
    if(!ctx) return;
    if(W && H){
      ctx.clearRect(0,0,W,H);
      var LINK = W < 700 ? 125 : 160, i, a, b;

      for(i=0;i<nodes.length;i++){
        var n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if(n.x<0||n.x>W) n.vx *= -1;
        if(n.y<0||n.y>H) n.vy *= -1;
      }

      edges = [];
      for(a=0;a<nodes.length;a++){
        for(b=a+1;b<nodes.length;b++){
          var dx = nodes[a].x-nodes[b].x, dy = nodes[a].y-nodes[b].y;
          var d = Math.sqrt(dx*dx+dy*dy);
          if(d < LINK){
            ctx.strokeStyle = rgba(M.ln,(1-d/LINK)*M.a);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[a].x,nodes[a].y);
            ctx.lineTo(nodes[b].x,nodes[b].y);
            ctx.stroke();
            edges.push([a,b]);
          }
        }
      }

      if(pkts.length < 8 && edges.length){
        var e = edges[(Math.random()*edges.length)|0];
        pkts.push({a:e[0],b:e[1],t:0,sp:0.004+Math.random()*0.006});
      }
      for(i=pkts.length-1;i>=0;i--){
        var p = pkts[i];
        p.t += p.sp;
        if(p.t>=1 || !nodes[p.a] || !nodes[p.b]){ pkts.splice(i,1); continue; }
        var px = nodes[p.a].x+(nodes[p.b].x-nodes[p.a].x)*p.t;
        var py = nodes[p.a].y+(nodes[p.b].y-nodes[p.a].y)*p.t;
        ctx.fillStyle = rgba(M.dot, 0.85*Math.sin(p.t*Math.PI));
        ctx.beginPath(); ctx.arc(px,py,1.9,0,6.2832); ctx.fill();
      }

      for(i=0;i<nodes.length;i++){
        var nd = nodes[i];
        ctx.fillStyle = nd.hub ? rgba(M.dot,0.6) : rgba(M.ln,M.a*2.5);
        ctx.beginPath(); ctx.arc(nd.x,nd.y,nd.r,0,6.2832); ctx.fill();
      }
    }
    requestAnimationFrame(frame);
  }

  readMesh(); sizeMesh();
  if(!reduce && cv){
    frame();
    var rt; addEventListener("resize", function(){ clearTimeout(rt); rt = setTimeout(sizeMesh,180); });
  }
})();
