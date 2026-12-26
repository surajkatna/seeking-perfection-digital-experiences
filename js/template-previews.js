/* V44: hide visible scrollbars in live template previews without disabling scrolling.
   The iframe keeps the complete original template page; wheel/touch scrolling still works. */
(() => {
  const hide = (frame) => {
    if (frame.dataset.spScrollbarStyleBound === '1') return;
    frame.dataset.spScrollbarStyleBound = '1';
    const apply = () => {
      try {
        const doc = frame.contentDocument;
        if (!doc) return;
        if (!doc.getElementById('sp-hidden-preview-scrollbars')) {
          const style = doc.createElement('style');
          style.id = 'sp-hidden-preview-scrollbars';
          style.textContent = `
            html { height:auto !important; min-height:100% !important; overflow-y:scroll !important; overflow-x:hidden !important; scrollbar-width:none !important; -ms-overflow-style:none !important; }
            body { height:auto !important; min-height:100vh !important; overflow:visible !important; scrollbar-width:none !important; -ms-overflow-style:none !important; }
            *::-webkit-scrollbar { width:0 !important; height:0 !important; display:none !important; }
          `;
          (doc.head || doc.documentElement).appendChild(style);
        }
        doc.documentElement.style.setProperty('height','auto','important');
        doc.documentElement.style.setProperty('overflow-y','scroll','important');
        if (doc.body) { doc.body.style.setProperty('height','auto','important'); doc.body.style.setProperty('min-height','100vh','important'); doc.body.style.setProperty('overflow','visible','important'); }
        const previewStyleId = 'sp-full-template-preview-mode';
        if (!doc.getElementById(previewStyleId)) {
          const style = doc.createElement('style');
          style.id = previewStyleId;
          style.textContent = `
            #openingScreen, .opening-screen, .intro-overlay, .welcome-overlay, .preloader-screen { display:none !important; }
            #appShell, .app-shell { filter:none !important; opacity:1 !important; visibility:visible !important; transform:none !important; }
            #appShell.blurred-behind, .app-shell.blurred-behind { filter:none !important; opacity:1 !important; }
            .page-flow, main, .page-section, main > section { visibility:visible !important; }
            /* Preview-only cleanup: remove floating controls that cover template content. */
            .glass-dock, .mooncat-widget, #scrollProgress, #skyCanvas, #lanternSkyLayer,
            .floating-hint, .toast, .toast-container, .tooltip-bubble { display:none !important; }
            html, body { width:100% !important; max-width:100% !important; overflow-x:hidden !important; }
            body { margin:0 !important; }
            #appShell, .app-shell, .page-flow, main { width:100% !important; max-width:100% !important; }
            .page-section { width:100% !important; max-width:100% !important; box-sizing:border-box !important; }
            .hero-grid { width:100% !important; max-width:100% !important; grid-template-columns:minmax(0,1fr) !important; }
            .hero-grid > *, .hero-right-col, .glass-card { min-width:0 !important; max-width:100% !important; box-sizing:border-box !important; }
            img, video, canvas, svg { max-width:100% !important; }
            .glass-card, .sec-head, .postcard-grid, .scroll-stage { overflow-wrap:anywhere !important; }
          `;
          (doc.head || doc.documentElement).appendChild(style);
        }
        const shell = doc.querySelector('#appShell, .app-shell');
        if (shell) shell.classList.remove('blurred-behind');
        try { frame.contentWindow.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (_) {}
        const opening = doc.querySelector('#openingScreen, .opening-screen');
        if (opening) opening.style.setProperty('display','none','important');
        const reveal = doc.querySelector('#openGiftBtn, #enterExperience, [data-preview-reveal]');
        if (reveal && !reveal.dataset.spPreviewTriggered) { reveal.dataset.spPreviewTriggered = '1'; reveal.click(); }
        doc.querySelectorAll('iframe').forEach(hide);
      } catch (_) {}
    };
    frame.addEventListener('load', apply);
    if (frame.contentDocument?.readyState === 'complete') apply();
  };
  const scan = () => document.querySelectorAll('.template-slide.has-real-template .template-visual iframe, .live-template-window iframe, .sp-category-feature-preview iframe, .sp-collection-preview iframe').forEach(hide);
  scan();
  new MutationObserver(scan).observe(document.documentElement, {childList:true,subtree:true});
})();
