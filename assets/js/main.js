    (function () {
      var $ = function (s) { return document.querySelector(s); };
      var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

      $('#yr').textContent = new Date().getFullYear();

      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });

      $$('.reveal').forEach(function (el) { io.observe(el); });

      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          cio.unobserve(entry.target);
          var el = entry.target;
          var end = +el.dataset.c;
          var t0 = performance.now();

          function step(t) {
            var p = Math.min((t - t0) / 1400, 1);
            var v = Math.round(end * p);
            el.textContent = (el.dataset.k ? v.toLocaleString('en-IN') : v) + el.dataset.s;
            if (p < 1) requestAnimationFrame(step);
          }

          requestAnimationFrame(step);
        });
      }, { threshold: 0.6 });

      $$('[data-c]').forEach(function (el) { cio.observe(el); });

      var up = $('#up');
      window.addEventListener('scroll', function () {
        up.classList.toggle('show', window.scrollY > 600);
      }, { passive: true });

      up.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      var menuBtn = $('#menu');
      var nav = $('#nav');
      menuBtn.addEventListener('click', function () {
        var isOpen = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });

      var navLinks = $$('#nav a');
      navLinks.forEach(function (a) {
        a.addEventListener('click', function () {
          nav.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });

      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (a) {
              a.classList.toggle('act', a.getAttribute('href') === '#' + entry.target.id);
            });
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });

      navLinks.forEach(function (a) {
        var sec = $(a.getAttribute('href'));
        if (sec) spy.observe(sec);
      });

      $('#enq').addEventListener('submit', function (e) {
        e.preventDefault();
        var f = e.target;
        if (f.elements.website.value) return;
        var v = function (n) { return f.elements[n].value.trim(); };
        var btn = f.querySelector('[type="submit"]');
        var status = $('#enqStatus');
        btn.disabled = true;
        status.textContent = 'Sending...';
        window.sendLead(
          { source: 'Enquiry', name: v('name'), org: v('org'), phone: v('phone'), email: v('email'), type: v('int'), date: '', size: '', msg: v('msg') }
        ).then(function (ok) {
          if (ok) { f.reset(); status.textContent = 'Thank you. Your enquiry has been sent.'; }
          else { status.textContent = 'Could not send your enquiry. Please try again or call +91 98208 42939.'; }
          btn.disabled = false;
        });
      });
    })();
  
    // ---- motion layer ----
    (function () { var t = document.querySelector('.marquee-track'); t.innerHTML += t.innerHTML; })();
    (function () {
      var bar = document.getElementById('bar');
      var hd = document.querySelector('header');
      function onScroll() {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
        hd.classList.toggle('scrolled', window.scrollY > 10);
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          el.classList.add('in');
          io2.unobserve(el);
          setTimeout(function () { el.style.transitionDelay = ''; }, 1200);
        });
      }, { threshold: 0.12 });

      ['.metrics-grid', '.comp-grid', '.disc-grid', '.logo-strip', '.collab-grid', '.tier-grid', '.testi-grid', '.gal-grid', '.clean-list', '.contact-list', '.cred-pills'].forEach(function (sel) {
        Array.prototype.forEach.call(document.querySelectorAll(sel), function (group) {
          group.classList.remove('reveal');
          Array.prototype.forEach.call(group.children, function (child, i) {
            child.classList.add('reveal');
            child.style.transitionDelay = (i * 90) + 'ms';
            io2.observe(child);
          });
        });
      });
    })();
  
    // ---- booking dialog ----
    (function () {
      var dlg = document.getElementById('bookDlg');
      var card = document.getElementById('bookCard');
      var form = document.getElementById('bookForm');
      var root = document.documentElement;
      var dateEl = document.getElementById('bk-date');

      function today() {
        var d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      }
      function openDlg(e) {
        if (e) e.preventDefault();
        card.classList.remove('sent');
        dateEl.min = today();
        if (typeof dlg.showModal === 'function') { dlg.showModal(); root.classList.add('lock'); }
        else { location.hash = 'contact'; }
      }
      function closeDlg() { if (dlg.open) dlg.close(); }

      Array.prototype.forEach.call(document.querySelectorAll('[data-book]'), function (b) { b.addEventListener('click', openDlg); });
      document.getElementById('bookClose').addEventListener('click', closeDlg);
      document.getElementById('bookDoneClose').addEventListener('click', closeDlg);
      dlg.addEventListener('close', function () { root.classList.remove('lock'); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(); });
      var err = document.getElementById('bookErr');
      var btn = document.getElementById('bookSubmit');
      var btnTxt = document.getElementById('bookSubmitTxt');
      var MAIL_ENDPOINT = 'https://formsubmit.co/ajax/cvsalvi95@gmail.com';

      window.sendLead = function (d) {
        var date = d.date ? d.date.split('-').reverse().join('/') : '';
        var payload = {
          _subject: 'New Workshop ' + d.source + ' - ' + d.name,
          _template: 'table',
          _captcha: 'false',
          _replyto: d.email,
          _cc: 'teambattlefit@gmail.com',
          'Form': d.source,
          'Name': d.name,
          'Organisation': d.org,
          'Phone': d.phone,
          'Email': d.email,
          'Workshop': d.type,
          'Notes': d.msg || 'N/A'
        };
        if (d.source === 'Booking') {
          payload['Preferred date'] = date || 'Not decided';
          payload['Participants'] = d.size || 'Not decided';
        }

        var email = fetch(MAIL_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        })
          .then(function (r) { return r.json().then(function (j) { return r.ok && String(j.success) !== 'false'; }); })
          .catch(function () { return false; });

        // Saved for the admin dashboard. js/booking.js provides this once Firebase is configured.
        var saved = window.saveBooking
          ? window.saveBooking(d).then(function () { return true; }, function (e) { console.error(e); return false; })
          : Promise.resolve(false);

        return Promise.all([email, saved]).then(function (ok) { return ok[0] || ok[1]; });
      };

      function finish() { card.classList.add('sent'); form.reset(); err.hidden = true; }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.reportValidity() || form.elements.website.value) return;
        var v = function (n) { return form.elements[n].value.trim(); };
        btn.disabled = true;
        btnTxt.textContent = 'Sending...';
        err.hidden = true;

        window.sendLead(
          { source: 'Booking', name: v('name'), org: v('org'), phone: v('phone'), email: v('email'), type: v('type'), date: v('date'), size: v('size'), msg: v('msg') }
        ).then(function (ok) {
          if (ok) { finish(); } else { err.hidden = false; }
          btn.disabled = false;
          btnTxt.textContent = 'Submit Booking';
        });
      });
    })();
