document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. HINDI SPEECH HELPER FOR UPPER KIDS SECTION & SHORTS TOPIC GUIDE
     ======================================================================== */
  function speakHindi(text) {
    if (!("speechSynthesis" in window)) {
      alert("आपके ब्राउज़र में हिंदी आवाज़ (Text-to-Speech) उपलब्ध नहीं है।");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "hi-IN";
    const voices = window.speechSynthesis.getVoices();
    const hiVoice =
      voices.find((v) => v.lang === "hi-IN" && v.name.toLowerCase().includes("google")) ||
      voices.find((v) => v.lang === "hi-IN") ||
      voices.find((v) => v.lang.toLowerCase().startsWith("hi"));
    if (hiVoice) utter.voice = hiVoice;
    utter.rate = 0.96;
    window.speechSynthesis.speak(utter);
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
  }

  const introSpeakBtn = document.getElementById("intro-speak-btn");
  if (introSpeakBtn) {
    introSpeakBtn.addEventListener("click", () => {
      speakHindi(
        "नमस्ते छोटे वैज्ञानिकों! प्रकाश की जादुई दुनिया में आपका स्वागत है। सूरज और टॉर्च से हमें रोशनी मिलती है, जिससे हम आसपास की चीजों को देख पाते हैं।"
      );
    });
  }

  /* ========================================================================
     2. CONCEPT CARDS RENDERING & HINDI TTS BUTTONS
     ======================================================================== */
  const conceptCards = [
    {
      icon: "☀️",
      title: "रोशनी क्या है? (What is Light?)",
      badge: "Light Source",
      text: "प्रकाश ऊर्जा का एक रूप है जो हमें चीजों को देखने में मदद करता है। सूरज, मोमबत्ती और टॉर्च प्रकाश के स्रोत हैं।",
      englishHint: "Sun, candle, and torch are sources of light."
    },
    {
      icon: "🪞",
      title: "परावर्तन (Reflection)",
      badge: "Bouncing Light",
      text: "जब प्रकाश की किरणें किसी चमकदार सतह या आईने से टकराकर वापस लौटती हैं, तो इसे परावर्तन कहते हैं।",
      englishHint: "Light bouncing back from a mirror or shiny surface."
    },
    {
      icon: "🌑",
      title: "परछाईं कैसे बनती है? (Shadow)",
      badge: "Opaque Objects",
      text: "जब कोई ठोस चीज प्रकाश के रास्ते को रोकती है, तो दूसरी तरफ अंधेरे जैसा आकार बनता है जिसे परछाईं कहते हैं।",
      englishHint: "Shadows form when light is blocked."
    },
    {
      icon: "🌈",
      title: "इंद्रधनुष के 7 रंग (Rainbow)",
      badge: "VIBGYOR",
      text: "बारिश के बाद धूप निकलने पर आकाश में 7 रंगों का सुंदर इंद्रधनुष दिखता है — बैंगनी, जामुनी, नीला, हरा, पीला, नारंगी और लाल।",
      englishHint: "7 colors appear in the sky after rain."
    }
  ];

  const conceptsContainer = document.getElementById("concept-cards-container");
  if (conceptsContainer) {
    conceptsContainer.innerHTML = "";
    conceptCards.forEach((item, idx) => {
      const col = document.createElement("div");
      col.className = "col-md-6 col-lg-3";
      col.innerHTML = `
        <div class="playground-box h-100 d-flex flex-column justify-content-between">
          <div>
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="fs-2">${item.icon}</span>
              <span class="badge bg-primary-subtle text-primary-emphasis rounded-pill px-3 py-1 fw-bold">${item.badge}</span>
            </div>
            <h3 class="h6 fw-bold text-dark mb-2">${item.title}</h3>
            <p class="text-dark small mb-2" style="line-height: 1.6;">${item.text}</p>
            <p class="text-secondary small fst-italic mb-3">${item.englishHint}</p>
          </div>
          <button type="button" class="tts-btn justify-content-center py-2 w-100" data-concept-idx="${idx}">
            🔊 हिंदी में सुनें
          </button>
        </div>
      `;
      conceptsContainer.appendChild(col);
    });

    conceptsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-concept-idx]");
      if (!btn) return;
      const idx = parseInt(btn.getAttribute("data-concept-idx"), 10);
      const card = conceptCards[idx];
      if (card) speakHindi(`${card.title}। ${card.text}`);
    });
  }

  /* ========================================================================
     3. LIGHT & SHADOW SIMULATOR + 7-COLOR RAINBOW INSPECTOR
     ======================================================================== */
  const modeConfig = {
    sunlight: {
      stageClass: "stage-sunlight",
      pill: "☀️ दिन की रोशनी — चारों ओर उजाला!",
      source: "☀️",
      shadowTransform: "scale(1.15, 0.55) translateX(18px)",
      shadowOpacity: "0.75",
      caption:
        "दिन में सूरज की रोशनी से चारों ओर उजाला रहता है और जब प्रकाश किसी चीज या बच्चे के रास्ते में आता है, तो जमीन पर <strong>परछाई (Shadow)</strong> बनती है!",
      speech:
        "दिन की रोशनी में सूरज चारों ओर उजाला फैलाता है और बच्चे के पीछे जमीन पर परछाई बनती है।"
    },
    torch: {
      stageClass: "stage-torch",
      pill: "🔦 टॉर्च की रोशनी — सीधी किरण!",
      source: "🔦",
      shadowTransform: "scale(1.35, 0.65) translateX(26px)",
      shadowOpacity: "0.88",
      caption:
        "टॉर्च ऑन करने पर प्रकाश की सीधी किरण बच्चे पर पड़ती है और एक साफ <strong>परछाई (Shadow)</strong> दिखाई देती है!",
      speech:
        "टॉर्च की रोशनी पड़ने पर बच्चे की साफ परछाई दिखाई देती है।"
    },
    dark: {
      stageClass: "stage-dark",
      pill: "🌑 अंधेरा — रोशनी नहीं है!",
      source: "🌑",
      shadowTransform: "scale(0.4, 0.2)",
      shadowOpacity: "0",
      caption:
        "अंधेरे में जब कोई रोशनी नहीं होती, तो न तो चीजें साफ दिखती हैं और न ही <strong>परछाई (Shadow)</strong> बनती है!",
      speech:
        "अंधेरे में जब रोशनी नहीं होती, तो परछाई नहीं बनती और चीजें साफ नहीं दिखतीं।"
    }
  };

  let currentLightMode = "sunlight";
  const lightStage = document.getElementById("light-stage");
  const stageStatusPill = document.getElementById("stage-status-pill");
  const stageSource = document.getElementById("stage-source");
  const stageShadow = document.getElementById("stage-shadow");
  const stageCaption = document.getElementById("stage-caption");
  const stageSpeakBtn = document.getElementById("stage-speak-btn");
  const modeButtons = Array.from(document.querySelectorAll(".mode-btn"));

  function applyLightMode(mode) {
    const cfg = modeConfig[mode];
    if (!cfg || !lightStage) return;
    currentLightMode = mode;

    lightStage.classList.remove("stage-sunlight", "stage-torch", "stage-dark");
    lightStage.classList.add(cfg.stageClass);

    modeButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-mode") === mode);
    });

    if (stageStatusPill) stageStatusPill.textContent = cfg.pill;
    if (stageSource) stageSource.textContent = cfg.source;
    if (stageCaption) stageCaption.innerHTML = cfg.caption;
    if (stageShadow) {
      stageShadow.style.transform = cfg.shadowTransform;
      stageShadow.style.opacity = cfg.shadowOpacity;
    }
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = btn.getAttribute("data-mode");
      applyLightMode(m);
    });
  });

  if (stageSpeakBtn) {
    stageSpeakBtn.addEventListener("click", () => {
      const cfg = modeConfig[currentLightMode];
      if (cfg) speakHindi(cfg.speech);
    });
  }

  const rainbowColors = [
    {
      hindi: "लाल",
      english: "Red",
      hex: "#ef4444",
      fact: "लाल रंग इंद्रधनुष के सबसे ऊपर दिखता है। यह बहुत चमकीला होता है और खतरे या रुकने के संकेत में भी दिखता है!"
    },
    {
      hindi: "नारंगी",
      english: "Orange",
      hex: "#f97316",
      fact: "नारंगी रंग संतरे और उगते सूरज जैसा प्यारा होता है। यह लाल और पीले रंग के बीच में आता है।"
    },
    {
      hindi: "पीला",
      english: "Yellow",
      hex: "#eab308",
      fact: "पीला रंग सूरजमुखी और चमकती धूप जैसा खुशहाल होता है।"
    },
    {
      hindi: "हरा",
      english: "Green",
      hex: "#22c55e",
      fact: "हरा रंग पेड़-पौधों और घास का रंग है। यह हमारी आँखों को बहुत ठंडक और सुकून देता है।"
    },
    {
      hindi: "नीला",
      english: "Blue",
      hex: "#3b82f6",
      fact: "नीला रंग साफ आसमान और गहरे पानी की याद दिलाता है।"
    },
    {
      hindi: "जामुनी",
      english: "Indigo",
      hex: "#4f46e5",
      fact: "जामुनी रंग गहरा नीला-बैंगनी होता है और इंद्रधनुष में नीले व बैंगनी के बीच दिखता है।"
    },
    {
      hindi: "बैंगनी",
      english: "Violet",
      hex: "#9333ea",
      fact: "बैंगनी रंग इंद्रधनुष के सबसे अंदरूनी किनारे पर दिखता है।"
    }
  ];

  let selectedRainbowIdx = 0;
  const swatchesContainer = document.getElementById("rainbow-swatches");
  const rbBadge = document.getElementById("rb-badge");
  const rbTitle = document.getElementById("rb-title");
  const rbFact = document.getElementById("rb-fact");
  const rbSpeakBtn = document.getElementById("rb-speak-btn");

  function selectRainbowColor(idx) {
    const item = rainbowColors[idx];
    if (!item) return;
    selectedRainbowIdx = idx;

    if (swatchesContainer) {
      Array.from(swatchesContainer.children).forEach((el, i) => {
        el.classList.toggle("active", i === idx);
        el.style.outline = i === idx ? `3px solid ${item.hex}` : "none";
        el.style.transform = i === idx ? "scale(1.08)" : "scale(1)";
      });
    }

    if (rbBadge) {
      rbBadge.textContent = `रंग #${idx + 1} of 7`;
      rbBadge.style.background = item.hex;
    }
    if (rbTitle) rbTitle.textContent = `${item.hindi} — ${item.english}`;
    if (rbFact) rbFact.textContent = item.fact;
  }

  if (swatchesContainer) {
    swatchesContainer.innerHTML = "";
    rainbowColors.forEach((c, idx) => {
      const swatch = document.createElement("button");
      swatch.type = "button";
      swatch.className = "rainbow-swatch";
      swatch.title = `${c.hindi} (${c.english})`;
      swatch.style.backgroundColor = c.hex;
      swatch.textContent = c.hindi[0];
      swatch.addEventListener("click", () => selectRainbowColor(idx));
      swatchesContainer.appendChild(swatch);
    });
    selectRainbowColor(0);
  }

  if (rbSpeakBtn) {
    rbSpeakBtn.addEventListener("click", () => {
      const item = rainbowColors[selectedRainbowIdx];
      if (item) speakHindi(`${item.hindi}, यानी ${item.english}। ${item.fact}`);
    });
  }

  /* ========================================================================
     4. INTERACTIVE KIDS QUIZ (#quiz-section)
     ======================================================================== */
  const kidsQuiz = [
    {
      q: "1. दिन में हमें चारों ओर चीजें किसकी मदद से दिखाई देती हैं?",
      options: ["अंधेरे से", "सूरज की रोशनी से", "पत्थर से", "हवा से"],
      ans: 1,
      tip: "सही जवाब! सूरज की रोशनी से हमें चारों ओर की चीजें साफ दिखती हैं।"
    },
    {
      q: "2. इंद्रधनुष (Rainbow) में कुल कितने रंग होते हैं?",
      options: ["3 रंग", "5 रंग", "7 रंग", "9 रंग"],
      ans: 2,
      tip: "बिल्कुल सही! इंद्रधनुष में 7 रंग होते हैं।"
    },
    {
      q: "3. परछाईं (Shadow) कब बनती है?",
      options: [
        "जब रोशनी के रास्ते में कोई चीज आए",
        "जब घना अंधेरा हो",
        "जब पानी उबल रहा हो",
        "जब हवा चलती हो"
      ],
      ans: 0,
      tip: "शाबाश! जब प्रकाश किसी चीज से रुकता है, तो परछाईं बनती है।"
    },
    {
      q: "4. इनमें से कौन-सा प्रकाश का स्रोत (Light Source) है?",
      options: ["टॉर्च (Torch)", "रबड़", "किताब", "जुराब"],
      ans: 0,
      tip: "बहुत बढ़िया! टॉर्च से रोशनी निकलती है।"
    }
  ];

  let kIndex = 0;
  let kScore = 0;
  let kAnswered = false;

  const qTextEl = document.getElementById("quiz-question-text");
  const qOptionsEl = document.getElementById("quiz-options-list");
  const qFeedbackEl = document.getElementById("quiz-feedback");
  const qScoreEl = document.getElementById("quiz-score-display");
  const qProgressEl = document.getElementById("quiz-progress-bar");
  const qStepEl = document.getElementById("quiz-step-label");
  const qNextBtn = document.getElementById("quiz-next-btn");
  const qRestartBtn = document.getElementById("quiz-restart-btn");
  const qReadBtn = document.getElementById("quiz-read-btn");

  function renderKidsQuiz() {
    if (!qTextEl || !qOptionsEl) return;
    const item = kidsQuiz[kIndex];
    kAnswered = false;

    qTextEl.textContent = item.q;
    if (qScoreEl) qScoreEl.textContent = `⭐ स्कोर: ${kScore} / ${kidsQuiz.length}`;
    if (qStepEl) qStepEl.textContent = `प्रश्न ${kIndex + 1} of ${kidsQuiz.length}`;
    if (qProgressEl) qProgressEl.style.width = `${((kIndex + 1) / kidsQuiz.length) * 100}%`;

    if (qFeedbackEl) {
      qFeedbackEl.className = "p-3 rounded-4 d-none fw-bold mb-3";
      qFeedbackEl.textContent = "";
    }
    if (qNextBtn) qNextBtn.classList.add("d-none");
    if (qRestartBtn) qRestartBtn.classList.add("d-none");

    qOptionsEl.innerHTML = "";
    item.options.forEach((opt, idx) => {
      const col = document.createElement("div");
      col.className = "col-md-6";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-outline-primary w-100 text-start fw-bold py-2 px-3 rounded-3";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleKidsAnswer(idx, btn));
      col.appendChild(btn);
      qOptionsEl.appendChild(col);
    });
  }

  function handleKidsAnswer(selectedIdx, btnEl) {
    if (kAnswered) return;
    kAnswered = true;
    const item = kidsQuiz[kIndex];
    const allBtns = Array.from(qOptionsEl.querySelectorAll("button"));

    allBtns.forEach((b, i) => {
      b.disabled = true;
      b.classList.remove("btn-outline-primary");
      if (i === item.ans) {
        b.classList.add("btn-success", "text-white");
      } else if (i === selectedIdx) {
        b.classList.add("btn-danger", "text-white");
      } else {
        b.classList.add("btn-light", "text-secondary");
      }
    });

    const isCorrect = selectedIdx === item.ans;
    if (isCorrect) kScore++;
    if (qScoreEl) qScoreEl.textContent = `⭐ स्कोर: ${kScore} / ${kidsQuiz.length}`;

    if (qFeedbackEl) {
      qFeedbackEl.classList.remove("d-none");
      qFeedbackEl.classList.add(isCorrect ? "bg-success-subtle" : "bg-warning-subtle", "text-dark");
      qFeedbackEl.textContent = isCorrect ? item.tip : `कोशिश अच्छी थी! ${item.tip}`;
    }

    if (kIndex < kidsQuiz.length - 1) {
      if (qNextBtn) qNextBtn.classList.remove("d-none");
    } else {
      if (qRestartBtn) qRestartBtn.classList.remove("d-none");
    }
  }

  if (qNextBtn) {
    qNextBtn.addEventListener("click", () => {
      if (kIndex < kidsQuiz.length - 1) {
        kIndex++;
        renderKidsQuiz();
      }
    });
  }

  if (qRestartBtn) {
    qRestartBtn.addEventListener("click", () => {
      kIndex = 0;
      kScore = 0;
      renderKidsQuiz();
    });
  }

  if (qReadBtn) {
    qReadBtn.addEventListener("click", () => {
      const item = kidsQuiz[kIndex];
      if (item) speakHindi(`${item.q} विकल्प हैं: ${item.options.join(", ")}`);
    });
  }

  renderKidsQuiz();

  /* ========================================================================
     5. ENHANCED SHORTS SECTION (#kids-optics-rhyme-section)
     ======================================================================== */
  const shortsTopics = {
    reflection: {
      tag: "Topic 1 of 4 • Reflection",
      heading: "🪞 परावर्तन (Reflection of Light)",
      desc: "जब रोशनी किसी चमकदार सतह या आईने (Mirror) से टकराकर वापस लौटती है, तो उसे परावर्तन कहते हैं। इसी वजह से हमें आईने में अपना चेहरा दिखता है।",
      example: "💡 उदाहरण: सुबह तैयार होते समय आईने में खुद को देखना या टॉर्च की रोशनी का दीवार से टकराना।",
      speech:
        "परावर्तन: जब रोशनी चमकदार सतह या आईने से टकराकर वापस लौटती है, तो उसे परावर्तन कहते हैं।"
    },
    refraction: {
      tag: "Topic 2 of 4 • Refraction",
      heading: "✏️ अपवर्तन (Refraction of Light)",
      desc: "जब रोशनी एक माध्यम से दूसरे माध्यम में जाती है—जैसे हवा से पानी या काँच में—तो उसकी गति बदलती है और वह थोड़ी मुड़ जाती है। इसे अपवर्तन कहते हैं।",
      example: "💡 उदाहरण: पानी से भरे गिलास में रखी पेंसिल का मुड़ी हुई दिखना।",
      speech:
        "अपवर्तन: जब रोशनी हवा से पानी या काँच में जाती है, तो वह मुड़ जाती है। इसी वजह से पानी में रखी पेंसिल मुड़ी दिखती है।"
    },
    rainbow: {
      tag: "Topic 3 of 4 • Rainbow",
      heading: "🌈 इंद्रधनुष (Rainbow)",
      desc: "बारिश के बाद हवा में मौजूद पानी की छोटी बूंदों से सूर्य की रोशनी गुजरती है, तो वह 7 रंगों (VIBGYOR) में बँट जाती है और सुंदर इंद्रधनुष बनता है।",
      example: "💡 उदाहरण: बारिश रुकने के बाद आसमान में दिखने वाला 7 रंगों का धनुष।",
      speech:
        "इंद्रधनुष: बारिश की बूंदों से सूर्य की रोशनी गुजरने पर 7 रंगों का सुंदर इंद्रधनुष बनता है।"
    },
    shadow: {
      tag: "Topic 4 of 4 • Shadow",
      heading: "🌑 परछाईं (Shadow)",
      desc: "जब कोई वस्तु रोशनी को अपने अंदर से नहीं जाने देती, तो दूसरी तरफ रोशनी नहीं पहुँच पाती और वहाँ परछाईं बनती है।",
      example: "💡 उदाहरण: धूप में चलते समय जमीन पर अपनी परछाईं दिखना।",
      speech:
        "परछाईं: जब कोई वस्तु रोशनी के रास्ते को रोकती है, तो दूसरी तरफ परछाईं बनती है।"
    }
  };

  let activeTopicKey = "reflection";
  const topicBtns = Array.from(document.querySelectorAll(".optics-topic-btn"));
  const topicTagEl = document.getElementById("opticsTopicTag");
  const topicHeadingEl = document.getElementById("opticsTopicHeading");
  const topicDescEl = document.getElementById("opticsTopicDesc");
  const topicExampleEl = document.getElementById("opticsTopicExample");
  const topicSpeakBtn = document.getElementById("opticsTopicSpeakBtn");
  const toggleLayoutBtn = document.getElementById("toggleLayoutBtn");
  const playerGridEl = document.getElementById("opticsPlayerGrid");
  const videoStatusEl = document.getElementById("opticsVideoStatus");

  function setActiveShortsTopic(key) {
    const t = shortsTopics[key];
    if (!t) return;
    activeTopicKey = key;

    topicBtns.forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-topic") === key);
    });

    if (topicTagEl) topicTagEl.textContent = t.tag;
    if (topicHeadingEl) topicHeadingEl.textContent = t.heading;
    if (topicDescEl) topicDescEl.textContent = t.desc;
    if (topicExampleEl) topicExampleEl.textContent = t.example;
    if (videoStatusEl) videoStatusEl.textContent = `Exploring: ${t.heading} • Shorts _XpvMeq2koo`;
  }

  topicBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveShortsTopic(btn.getAttribute("data-topic"));
    });
  });

  if (topicSpeakBtn) {
    topicSpeakBtn.addEventListener("click", () => {
      const t = shortsTopics[activeTopicKey];
      if (t) speakHindi(t.speech);
    });
  }

  if (toggleLayoutBtn && playerGridEl) {
    toggleLayoutBtn.addEventListener("click", () => {
      const isWide = playerGridEl.classList.toggle("wide-layout");
      toggleLayoutBtn.setAttribute("aria-pressed", String(isWide));
      toggleLayoutBtn.classList.toggle("active", isWide);
      toggleLayoutBtn.textContent = isWide ? "Wide View: On" : "Wide View: Off";
    });
  }
});