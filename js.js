 // Editable default timing (in milliseconds)
 const NOTICE_CONFIG = {
    typingDurationMs: 1200, // Total time to type out the message
    autoCloseMs: 0         // Set > 0 (e.g. 3000) to auto-dismiss after typing finishes; 0 = manual OK click
  };

  let activeNoticeTimer = null;
  let activeAutoCloseTimer = null;

  function ensureNoticeDom() {
    let backdrop = document.getElementById("ecNoticeBackdrop");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "ecNoticeBackdrop";
    backdrop.className = "ec-notice-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");

    backdrop.innerHTML = `
      <div class="ec-notice-box">
        <div class="ec-notice-header">
          <i class="fa-solid fa-circle-info"></i>
          <span id="ecNoticeTitle">Notice</span>
        </div>
        <div class="ec-notice-text"><span id="ecNoticeTyped"></span><span class="ec-notice-cursor" id="ecNoticeCursor"></span></div>
        <div class="ec-notice-actions">
          <button type="button" class="ec-notice-btn" id="ecNoticeOkBtn">OK</button>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    document.getElementById("ecNoticeOkBtn").addEventListener("click", closeNotice);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeNotice();
    });

    return backdrop;
  }

  function closeNotice() {
    clearTimeout(activeNoticeTimer);
    clearTimeout(activeAutoCloseTimer);
    const backdrop = document.getElementById("ecNoticeBackdrop");
    if (backdrop) {
      backdrop.classList.remove("active");
    }
  }

  /**
   * Displays a styled typing notice overlay.
   * @param {string} message - Text to type out
   * @param {object} [options] - Optional overrides
   * @param {number} [options.typingDurationMs] - Duration of typing animation in ms
   * @param {number} [options.autoCloseMs] - Auto-close delay in ms after typing completes (0 = stays open)
   * @param {string} [options.title] - Header title (defaults to "Notice")
   */
  function showNotice(message, options = {}) {
    const backdrop = ensureNoticeDom();
    const titleEl = document.getElementById("ecNoticeTitle");
    const typedEl = document.getElementById("ecNoticeTyped");
    const cursorEl = document.getElementById("ecNoticeCursor");

    clearTimeout(activeNoticeTimer);
    clearTimeout(activeAutoCloseTimer);

    const text = String(message ?? "");
    const duration = options.typingDurationMs ?? NOTICE_CONFIG.typingDurationMs;
    const autoClose = options.autoCloseMs ?? NOTICE_CONFIG.autoCloseMs;

    titleEl.textContent = options.title || "Notice";
    typedEl.textContent = "";
    cursorEl.style.display = "inline-block";
    backdrop.classList.add("active");

    if (text.length === 0 || duration <= 0) {
      typedEl.textContent = text;
      cursorEl.style.display = "none";
      if (autoClose > 0) {
        activeAutoCloseTimer = setTimeout(closeNotice, autoClose);
      }
      return;
    }

    const stepDelay = Math.max(10, Math.floor(duration / text.length));
    let index = 0;

    function typeNextChar() {
      index += 1;
      typedEl.textContent = text.slice(0, index);

      if (index < text.length) {
        activeNoticeTimer = setTimeout(typeNextChar, stepDelay);
      } else {
        cursorEl.style.display = "none";
        if (autoClose > 0) {
          activeAutoCloseTimer = setTimeout(closeNotice, autoClose);
        }
      }
    }

    typeNextChar();
  }














    // Keep exact original redirect function
    const addTerminalButton = document.getElementById("addTerminalButton");
    addTerminalButton.addEventListener("click", function() {
        window.location.href = 'Upload.html';
        return;
    });
    
    // Mobile touch ripple effect on buttons
    document.querySelectorAll('.semester-btn').forEach(button => {
        button.addEventListener('pointerdown', function(e) {
            const rect = this.getBoundingClientRect();
            const ripple = document.createElement('span');
            const diameter = Math.max(rect.width, rect.height);
            const radius = diameter / 2;
    
            ripple.style.width = ripple.style.height = `${diameter}px`;
            ripple.style.left = `${e.clientX - rect.left - radius}px`;
            ripple.style.top = `${e.clientY - rect.top - radius}px`;
            ripple.classList.add('ripple');
    
            const existingRipple = this.querySelector('.ripple');
            if (existingRipple) {
                existingRipple.remove();
            }
    
            this.appendChild(ripple);
        });
    });
  


    




