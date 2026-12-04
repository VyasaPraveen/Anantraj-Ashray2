/* ================================================================
   COOKIE CONSENT + CONSENT-GATED ANALYTICS (Meta Pixel)
   ----------------------------------------------------------------
   The Meta Pixel is loaded ONLY after the visitor accepts cookies,
   to comply with privacy expectations (incl. India's DPDP Act).
   Choice is remembered in localStorage so the banner shows once.
   ================================================================ */
(function () {
    'use strict';

    var PIXEL_ID = '1395390115132981';
    var STORAGE_KEY = 'ara_cookie_consent'; // 'granted' | 'denied'

    function getConsent() {
        try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
    }

    function setConsent(value) {
        try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* private mode */ }
    }

    function loadPixel() {
        if (window.fbq) return;
        /* Official Meta Pixel bootstrap */
        !function (f, b, e, v, n, t, s) {
            if (f.fbq) return; n = f.fbq = function () {
                n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
            n.queue = []; t = b.createElement(e); t.async = !0;
            t.src = v; s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s);
        }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
        window.fbq('init', PIXEL_ID);
        window.fbq('track', 'PageView');
    }

    function removeBanner() {
        var el = document.getElementById('cookie-consent');
        if (el && el.parentNode) el.parentNode.removeChild(el);
    }

    function showBanner() {
        if (document.getElementById('cookie-consent')) return;

        var bar = document.createElement('div');
        bar.id = 'cookie-consent';
        bar.className = 'cookie-consent';
        bar.setAttribute('role', 'dialog');
        bar.setAttribute('aria-live', 'polite');
        bar.setAttribute('aria-label', 'Cookie consent');
        bar.innerHTML =
            '<p class="cc-text">We use cookies and the Meta Pixel to measure traffic and improve your ' +
            'experience. Read our <a href="privacy-policy.html">Privacy Policy</a>.</p>' +
            '<div class="cc-actions">' +
            '<button type="button" class="cc-btn cc-decline">Decline</button>' +
            '<button type="button" class="cc-btn cc-accept">Accept</button>' +
            '</div>';

        document.body.appendChild(bar);

        bar.querySelector('.cc-accept').addEventListener('click', function () {
            setConsent('granted');
            removeBanner();
            loadPixel();
        });
        bar.querySelector('.cc-decline').addEventListener('click', function () {
            setConsent('denied');
            removeBanner();
        });
    }

    function init() {
        var consent = getConsent();
        if (consent === 'granted') {
            loadPixel();
        } else if (consent === 'denied') {
            /* Respect the visitor's choice — load nothing. */
        } else {
            showBanner();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
