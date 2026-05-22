// ==========================================
// ISLAM SLIMANI PORTFOLIO MASTER SCRIPT (app.js)
// ==========================================
(function () {
  // ==================== STATE MANAGEMENT ====================
  const state = {
    theme: 'matrix-green',
    audioActive: false,
    crtActive: true,
    matrixGlyphs: 'matrix',
    matrixSpeed: 25,
    typingIndex: 0,
    typingText: [
      "> جاري تحميل وحدات السايبربانك التقنية... [مكتمل]",
      "> تأسيس قنوات اتصال مشفرة وآمنة... [متصل]",
      "> جلب مهارات مطور الويب والأمن السيبراني...",
      "> تهيئة خوادم التداول الافتراضية وحساب مؤشر السوق...",
      "> مرحباً بك في واجهة التحكم التقنية الخاصة بالمهندس إسلام سليماني."
    ],
    // Paper Trading
    walletCash: 10000.0,
    walletTokens: 0.0,
    tokenPrice: 150.25,
    tokenHistory: [], // Past candlestick values
    txLog: [],
    // Quiz Game
    quizIndex: 0,
    animeQuotes: [
      { quote: "الناس يعيشون حياتهم مقيدين بما يعتقدون أنه حقيقي وصحيح.", speaker: "إيتاشي أوتشيها", options: ["إيتاشي أوتشيها", "مادارا أوتشيها", "روكس دي زيبيك", "لوفي"] },
      { quote: "في هذا العالم الشاسع، أينما وجد الضوء، يوجد دائماً الظل.", speaker: "مادارا أوتشيها", options: ["إيتاشي أوتشيها", "مادارا أوتشيها", "بين", "كاكاشي"] },
      { quote: "الطموح الحقيقي لا يتراجع أمام القوى الحاكمة، بل يدمرها ليسود.", speaker: "روكس دي زيبيك", options: ["شانكس", "روكس دي زيبيك", "غول دي روجر", "اللحية البيضاء"] },
      { quote: "من لا يعرف الألم الحقيقي، لن يعرف أبداً السلام الحقيقي.", speaker: "بين (ناغاتو)", options: ["بين (ناغاتو)", "إيتاشي أوتشيها", "ناروتو", "مادارا أوتشيها"] },
      { quote: "إذا كنت لا تشارك شخصاً ما ألمه، فلن تفهمه أبداً.", speaker: "ناروتو أوزوماكي", options: ["ساسكي", "ناروتو أوزوماكي", "جيرايا", "كاكاشي"] }
    ],
    // Anime character profiles
    animeChars: [
      { name: "إيتاشي أوتشيها", title: "رمز التضحية والعقل المدبر", img: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=400&q=80" },
      { name: "مادارا أوتشيها", title: "القوة المطلقة والسلام المطلق", img: "https://images.unsplash.com/photo-1560942485-b2a11cc13456?auto=format&fit=crop&w=400&q=80" },
      { name: "روكس دي زيبيك", title: "الطموح الثوري والسيادة الكاملة", img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=400&q=80" },
      { name: "لوفي (قبعة القش)", title: "الحرية اللانهائية والإرادة المطلقة", img: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=400&q=80" }
    ],
    activeCharIdx: 0,
    // Database for Articles
    articles: [
      {
        id: "art1",
        category: "برمجة",
        catClass: "code",
        title: "كيف تبني API احترافي بـ Python و Flask في 30 دقيقة",
        desc: "دليل شامل لبناء واجهة برمجية RESTful قوية مع أفضل الممارسات والأمان والتوثيق الكامل باستخدام بايثون وفلاسك وقواعد البيانات.",
        date: "مارس 2024",
        readTime: "8 دقائق",
        img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
        content: `<h3>المقدمة</h3>
<p>تعتبر واجهات البرمجة التطبيقية (APIs) العمود الفقري لتطبيقات الويب الحديثة. في هذا الدليل، سنتعلم معاً كيفية بناء واجهة RESTful API متطورة باستخدام بايثون وإطار Flask المتميز.</p>
<h3>الخطوة الأولى: تهيئة بيئة العمل</h3>
<p>أولاً، سنقوم بتثبيت الحزم المطلوبة عبر منفذ الأوامر:</p>
<pre><code>pip install flask flask-sqlalchemy flask-bcrypt</code></pre>
<h3>كتابة الكود البرمجي الأساسي</h3>
<p>إليك الهيكل العام لخادم الويب المطور:</p>
<pre><code>from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///cyber.db'
db = SQLAlchemy(app)
class CyberUser(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
@app.route('/api/v1/users', methods=['GET'])
def get_users():
    users = CyberUser.query.all()
    return jsonify([{"id": u.id, "username": u.username} for u in users])
if __name__ == '__main__':
    app.run(debug=True)</code></pre>
<h3>الخاتمة</h3>
<p>بذلك قمت بإنشاء خادم API قوي ومرن. يمكنك الآن توسيعه بإضافة التشفير والتخزين السحابي لحماية طلبات المستخدمين بأمان تام.</p>`
      },
      {
        id: "art2",
        category: "أمن سيبراني",
        catClass: "cyber",
        title: "أكثر 10 ثغرات شيوعاً في مواقع الويب وكيف تحمي نفسك",
        desc: "من حقن SQL إلى ثغرات الحقن النصي XSS والـ CSRF، تعرف على أخطر الثغرات التي يستغلها الهاكرز وكيف تؤمن خوادمك بكفاءة.",
        date: "فبراير 2024",
        readTime: "12 دقيقة",
        img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
        content: `<h3>ما هي ثغرات OWASP Top 10؟</h3>
<p>تمثل قائمة OWASP المرجعية المعيار العالمي لأمن تطبيقات الويب. كمتخصصين في الأمن السيبراني، نركز على أهم 3 ثغرات يستغلها الهاكرز للوصول غير المصرح به للبيانات.</p>
<h3>1. حقن قواعد البيانات (SQL Injection)</h3>
<p>تحدث عندما يقوم المهاجم بإدخال أوامر SQL خبيثة داخل حقول الإدخال، مما يتيح له قراءة البيانات الحساسة أو تعديلها. مثال:</p>
<code>SELECT * FROM users WHERE username = 'admin' OR '1'='1';</code>
<p><strong>الحل البرمجي للتأمين:</strong> استخدام الاستعلامات المجهزة (Parameterized Queries) والابتعاد الكلي عن تركيب الاستعلامات نصياً.</p>
<h3>2. ثغرة الحقن النصي (Cross-Site Scripting - XSS)</h3>
<p>تمكن المخترق من حقن سكريبتات خبيثة (عادة JavaScript) داخل صفحات يتصفحها مستخدمون آخرون.</p>
<p><strong>الحل البرمجي للتأمين:</strong> تنقية مدخلات ومخرجات النصوص وتعقيمها (Sanitization) واستخدام ترويسات حماية مثل <code>Content-Security-Policy</code>.</p>
<h3>3. ثغرة تزوير الطلبات عبر المواقع (CSRF)</h3>
<p>تجبر الضحية على تنفيذ إجراءات غير مقصودة على موقع ويب يمتلك فيه جلسة نشطة.</p>
<p><strong>الحل:</strong> استخدام مفاتيح الحماية المتفردة (Anti-CSRF Tokens) في كل استمارات الإدخال والتحقق منها فورياً على الخادم.</p>`
      },
      {
        id: "art3",
        category: "تداول وأسواق",
        catClass: "trade",
        title: "تحليل مخططات الشموع اليابانية للمبتدئين: دليل كامل",
        desc: "تعلم قراءة مخططات الشموع اليابانية وأهم الأنماط الفنية التي تنبئ بحركة السوق القادمة ونقاط الدخول الفعالة.",
        date: "يناير 2024",
        readTime: "15 دقيقة",
        img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80",
        content: `<h3>مقدمة في الشموع اليابانية</h3>
<p>تعتبر الشمعة اليابانية أداة التحليل الفني الأكثر شهرة لتتبع حركة السعر. الشمعة الواحدة تروي قصة التوازن بين البائعين (Bearish) والمشترين (Bullish) خلال وحدة زمنية معينة.</p>
<h3>مكونات الشمعة الأساسية</h3>
<ul>
  <li><strong>جسم الشمعة (Body):</strong> يمثل المسافة بين سعري الافتتاح والإغلاق.</li>
  <li><strong>الظلال أو الفتيل (Shadows/Wicks):</strong> تمثل أعلى وأدنى نقطة سعرية وصل إليها الأصل خلال هذه المدة.</li>
</ul>
<h3>أهم الأنماط الانعكاسية للتداول</h3>
<p>1. <strong>شمعة المطرقة (Hammer):</strong> جسم صغير في الأعلى مع فتيل طويل ممتد للأسفل. تشير إلى انعكاس صاعد قادم بعد حركة هبوط قوية.</p>
<p>2. <strong>نمط الابتلاع الصاعد (Bullish Engulfing):</strong> شمعة خضراء تبتلع بالكامل الشمعة الحمراء السابقة لها. تشير لسيطرة تامة للمشترين وزخم صاعد عنيف.</p>
<h3>الخلاصة للتحليل المالي</h3>
<p>لا تتداول مطلقاً بناءً على نموذج شمعة واحدة. ابحث دائماً عن تأكيد تقني (مستويات دعم، خطوط اتجاه، أو مؤشرات مثل RSI) لضمان نجاح الصفقات وحماية رأس المال.</p>`
      },
      {
        id: "art4",
        category: "تصميم",
        catClass: "design",
        title: "أسرار تصميم مواقع الويب الجاذبة: CSS مثل المحترفين",
        desc: "تقنيات CSS متقدمة مع تأثيرات glassmorphism وneumorphism وتوهج النيون والتحريكات البصرية لإبهار زوار موقعك.",
        date: "ديسمبر 2023",
        readTime: "10 دقائق",
        img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80",
        content: `<h3>الجمال البصري الحديث (Glassmorphism)</h3>
<p>الجمال الزجاجي هو الصيحة الأرقى في عالم واجهات المستخدم الحديثة. يعتمد على خلفيات شبه شفافة ممزوجة بتأثير الضباب الخلفي (Blur).</p>
<p>إليك كود CSS لتطبيقه باحترافية:</p>
<pre><code>.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}</code></pre>
<h3>تأثير التوهج النيوني (Neon Glow Effect)</h3>
<p>لإضفاء مظهر سايبربانك مستقبلي على موقعك، استخدم توهجات النيون على الحدود والنصوص:</p>
<pre><code>.neon-glow {
  color: #00ff66;
  text-shadow: 0 0 10px rgba(0, 255, 102, 0.8),
               0 0 20px rgba(0, 255, 102, 0.4);
  box-shadow: 0 0 15px rgba(0, 255, 102, 0.3);
}</code></pre>
<h3>التجاوب والتفاعل</h3>
<p>التحريكات الدقيقة (Micro-animations) على التحويم (Hover) تزيد التفاعل بنسبة 40%، وتجعل الموقع ينبض بالحياة والتكامل البصري.</p>`
      },
      {
        id: "art5",
        category: "برمجة",
        catClass: "code",
        title: "الذكاء الاصطناعي في خدمة الأمن السيبراني: الحاضر والمستقبل",
        desc: "كيف يساهم تعلم الآلة والذكاء الاصطناعي اليوم في اكتشاف الهجمات المعقدة والتصدي للمخترقين بشكل تلقائي وفوري.",
        date: "نوفمبر 2023",
        readTime: "11 دقيقة",
        img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
        content: `<h3>مقدمة</h3>
<p>مع تطور وتنوع أساليب الاختراق، أصبحت الطرق التقليدية القائمة على التوقيعات البرمجية عاجزة عن صد الهجمات الحديثة. هنا يتدخل الذكاء الاصطناعي كدرع سيبراني متطور.</p>
<h3>التعرف على الأنماط الشاذة (Anomaly Detection)</h3>
<p>تقوم خوارزميات تعلم الآلة بتحليل سلوك المستخدمين الطبيعي على الشبكة. فور ظهور أي تصرف شاذ (مثل قراءة بيانات ضخمة في وقت قصير جداً)، يتم حظر المستخدم والتحذير الأمني فورياً.</p>
<h3>أتمتة الاستجابة للثغرات</h3>
<p>تستخدم الأنظمة الأمنية الحديثة نماذج لغة متقدمة لكتابة ترقيعات برمجية فورية (Auto-Patching) للثغرات بمجرد اكتشافها، مما يغلق نافذة الاستغلال أمام الهاكرز.</p>`
      },
      {
        id: "art6",
        category: "تداول وأسواق",
        catClass: "trade",
        title: "إدارة رأس المال في التداول: لماذا يخسر 90% من المتداولين؟",
        desc: "الأخطاء الشائعة في إدارة رأس المال للأسواق وكيف تبني استراتيجية لحماية محفظتك من الانهيار وتضمن الاستمرارية المربحة.",
        date: "أكتوبر 2023",
        readTime: "13 دقيقة",
        img: "https://images.unsplash.com/photo-1642790551116-18e150f248e3?auto=format&fit=crop&w=600&q=80",
        content: `<h3>القاعدة الذهبية للتداول المالي</h3>
<p>"حافظ على رأس مالك أولاً، ثم ابحث عن الأرباح ثانياً." هذه الكلمات البسيطة هي الفارق الحقيقي بين المتداول المحترف والهاوي الذي يخسر محفظته سريعاً.</p>
<h3>لماذا يخسر الأغلبية؟</h3>
<ul>
  <li><strong>المخاطرة المفرطة (Over-leveraging):</strong> الدخول في صفقات بأحجام ضخمة لا تتناسب مع رصيد المحفظة.</li>
  <li><strong>إهمال أمر وقف الخسارة (Stop Loss):</strong> الأمل غير المبرر في ارتداد السعر، مما يؤدي لتفاقم الخسائر حتى تصفير الحساب.</li>
  <li><strong>عاطفة الطمع والخوف:</strong> اتخاذ قرارات متسرعة بدافع الانتقام من السوق أو الخوف من فوات الفرص (FOMO).</li>
</ul>
<h3>الاستراتيجية الاحترافية للسلامة</h3>
<p>1. لا تخاطر أبداً بأكثر من <strong>1% إلى 2%</strong> من إجمالي محفظتك في الصفقة الواحدة.</p>
<p>2. احسب دائماً نسبة العائد إلى المخاطرة (Risk to Reward Ratio) بحيث لا تقل عن 1:2 (أي أن الربح المستهدف ضعف الخسارة المحتملة).</p>`
      }
    ]
  };
  // ==================== WEB AUDIO SYNTH ENGINE ====================
  let audioCtx = null;
  function initAudio() {
    if (audioCtx) return;
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      state.audioActive = true;
      updateAudioButtonUI();
      showNotification("<i class='fas fa-volume-up'></i> تم تنشيط محرك الصوت السنثسيزر السيبراني!");
      playSuccessSound();
    } catch (e) {
      console.warn("Web Audio API context failed to initialize: ", e);
    }
  }
  function playSynthOsc(freq, duration, type = 'sine', sweepFreq = null) {
    if (!state.audioActive || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      
      if (sweepFreq) {
        osc.frequency.exponentialRampToValueAtTime(sweepFreq, audioCtx.currentTime + duration);
      }
      
      gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.error("Oscillator play failure: ", e);
    }
  }
  function playClickSound() {
    playSynthOsc(1200, 0.08, 'sine');
  }
  function playSuccessSound() {
    playSynthOsc(600, 0.1, 'triangle');
    setTimeout(() => playSynthOsc(900, 0.15, 'triangle'), 100);
  }
  function playErrorSound() {
    playSynthOsc(150, 0.25, 'sawtooth');
  }
  function playHackSound() {
    let now = 0;
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        const f = 1000 + Math.random() * 800;
        playSynthOsc(f, 0.05, 'square');
      }, now);
      now += 60;
    }
  }
  function playRadarSound() {
    playSynthOsc(2000, 0.4, 'sine', 100);
  }
  function playLevelUpSound() {
    let now = 0;
    const notes = [440, 554, 659, 880];
    notes.forEach((note, i) => {
      setTimeout(() => {
        playSynthOsc(note, 0.2, 'triangle');
      }, now);
      now += 120;
    });
  }
  function updateAudioButtonUI() {
    const btn = document.getElementById('audioToggleBtn');
    const txt = document.getElementById('audio-status-text');
    if (state.audioActive) {
      btn.classList.add('active');
      btn.innerHTML = `<i class="fas fa-volume-up"></i> إيقاف الأصوات`;
      if (txt) txt.textContent = "نشط 🔊";
    } else {
      btn.classList.remove('active');
      btn.innerHTML = `<i class="fas fa-volume-mute"></i> تفعيل الأصوات`;
      if (txt) txt.textContent = "غير نشط 🔇";
    }
  }
  // ==================== MATRIX RAIN CANVAS BACKGROUND ====================
  const canvas = document.getElementById('matrix');
  const ctx = canvas.getContext('2d');
  let columns = 0;
  let drops = [];
  let intervalId = null;
  function initMatrixCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const fontSize = 16;
    columns = Math.floor(canvas.width / fontSize) + 1;
    drops = [];
    for (let x = 0; x < columns; x++) {
      drops[x] = Math.random() * -100;
    }
  }
  function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Choose font color based on state.theme
    if (state.theme === 'matrix-green') {
      ctx.fillStyle = '#0f6';
    } else if (state.theme === 'synth-purple') {
      ctx.fillStyle = '#d946ef';
    } else if (state.theme === 'hack-red') {
      ctx.fillStyle = '#f33';
    } else if (state.theme === 'neon-blue') {
      ctx.fillStyle = '#0cf';
    }
    ctx.font = '16px monospace';
    // Char sets
    const katakana = "アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズヅブプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const binary = "01";
    const hex = "0123456789ABCDEF<>!@#$%^&*()_+{}[]";
    let chars = katakana;
    if (state.matrixGlyphs === 'binary') chars = binary;
    if (state.matrixGlyphs === 'hex') chars = hex;
    for (let i = 0; i < drops.length; i++) {
      const text = chars.charAt(Math.floor(Math.random() * chars.length));
      ctx.fillText(text, i * 16, drops[i] * 16);
      if (drops[i] * 16 > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }
  function runMatrix() {
    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(drawMatrix, state.matrixSpeed);
  }
  window.addEventListener('resize', () => {
    initMatrixCanvas();
  });
  // ==================== SYSTEM CONTROLS & LOCAL STORAGE ====================
  function loadPreferences() {
    const savedTheme = localStorage.getItem('slimani_theme');
    const savedCrt = localStorage.getItem('slimani_crt');
    const savedAudio = localStorage.getItem('slimani_audio');
    const savedGlyphs = localStorage.getItem('slimani_glyphs');
    const savedSpeed = localStorage.getItem('slimani_speed');
    if (savedTheme) {
      state.theme = savedTheme;
      document.body.className = `${savedTheme} theme-transition`;
      updateActiveThemeButton();
    }
    if (savedCrt !== null) {
      state.crtActive = savedCrt === 'true';
      toggleCRTOverlay(false);
    }
    if (savedAudio === 'true') {
      // Respect user audio triggers
      state.audioActive = false; // Trigger via interaction
    }
    if (savedGlyphs) {
      state.matrixGlyphs = savedGlyphs;
      document.getElementById('matrixGlyphSelect').value = savedGlyphs;
    }
    if (savedSpeed) {
      state.matrixSpeed = parseInt(savedSpeed);
      document.getElementById('matrixSpeedRange').value = savedSpeed;
      document.getElementById('matrixSpeedVal').textContent = `${savedSpeed}ms`;
    }
  }
  function updateActiveThemeButton() {
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-theme') === state.theme);
    });
  }
  function toggleCRTOverlay(userInitiated = true) {
    const overlay = document.getElementById('crt-overlay');
    const btn = document.getElementById('crtToggleBtn');
    if (state.crtActive) {
      overlay.style.display = 'block';
      btn.classList.add('active');
      btn.innerHTML = `<i class="fas fa-tv"></i> إيقاف تأثير CRT`;
    } else {
      overlay.style.display = 'none';
      btn.classList.remove('active');
      btn.innerHTML = `<i class="fas fa-tv"></i> تشغيل تأثير CRT`;
    }
    if (userInitiated) {
      localStorage.setItem('slimani_crt', state.crtActive);
      playClickSound();
    }
  }
  // ==================== NOTIFICATIONS ====================
  function showNotification(text) {
    const notif = document.getElementById('notification');
    const txt = document.getElementById('notif-text');
    txt.innerHTML = text;
    notif.classList.add('show');
    setTimeout(() => {
      notif.classList.remove('show');
    }, 4000);
  }
  // ==================== TYPEWRITER TERMINAL BIO ====================
  function runTypewriter() {
    const el = document.getElementById('typingEl');
    if (!el) return;
    let text = state.typingText[state.typingIndex];
    let charIdx = 0;
    el.textContent = "";
    function typeChar() {
      if (charIdx < text.length) {
        el.textContent += text.charAt(charIdx);
        charIdx++;
        setTimeout(typeChar, 40);
      } else {
        setTimeout(() => {
          state.typingIndex = (state.typingIndex + 1) % state.typingText.length;
          runTypewriter();
        }, 3500);
      }
    }
    typeChar();
  }
  // ==================== SKILLS TABS CONTROLLER ====================
  window.showTab = function (tabId, btn) {
    playClickSound();
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById(tabId).classList.add('active');
    btn.classList.add('active');
  };
  // ==================== BLOG POSTS INTEGRATION ====================
  function renderArticlesGrid() {
    const grid = document.getElementById('articlesGrid');
    if (!grid) return;
    grid.innerHTML = "";
    state.articles.forEach(art => {
      const card = document.createElement('div');
      card.className = `article-card`;
      card.setAttribute('data-id', art.id);
      card.setAttribute('data-category', art.catClass);
      card.onclick = () => openArticle(art.id);
      
      card.innerHTML = `
        <div class="article-banner">
          <img src="${art.img}" alt="${art.title}" />
          <span class="article-category ${art.catClass}">${art.category}</span>
        </div>
        <div class="article-body">
          <h3>${art.title}</h3>
          <p>${art.desc}</p>
          <div class="article-meta">
            <span class="article-date"><i class="fas fa-calendar-alt"></i> ${art.date}</span>
            <span class="article-read-time"><i class="fas fa-clock"></i> ${art.readTime}</span>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }
  // Filter and Search Articles
  function filterArticles() {
    const query = document.getElementById('blogSearchInput').value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
    document.querySelectorAll('.article-card').forEach(card => {
      const id = card.getAttribute('data-id');
      const art = state.articles.find(a => a.id === id);
      const category = card.getAttribute('data-category');
      
      const matchesSearch = art.title.toLowerCase().includes(query) || art.desc.toLowerCase().includes(query);
      const matchesFilter = activeFilter === 'all' || (activeFilter === 'code' && category === 'code') || (activeFilter === 'cyber' && category === 'cyber') || (activeFilter === 'trade' && category === 'trade') || (activeFilter === 'design' && category === 'design');
      if (matchesSearch && matchesFilter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }
  // Expand Article in modal
  window.openArticle = function (artId) {
    initAudio();
    playClickSound();
    const art = state.articles.find(a => a.id === artId);
    if (!art) return;
    const modal = document.getElementById('articleModal');
    const content = document.getElementById('articleModalContent');
    content.innerHTML = `
      <h2>${art.title}</h2>
      <div style="font-size:0.85rem; color:var(--accent); margin-bottom:20px; display:flex; gap:20px;">
        <span><i class="fas fa-calendar"></i> ${art.date}</span>
        <span><i class="fas fa-clock"></i> مدة القراءة: ${art.readTime}</span>
        <span><i class="fas fa-tag"></i> التصنيف: ${art.category}</span>
      </div>
      <div class="article-content">${art.content}</div>
      <!-- Live Comments -->
      <div class="comments-section">
        <h4><i class="fas fa-comments"></i> التعليقات والمناقشات السيبرانية</h4>
        <div class="comment-input-row">
          <input type="text" id="commentAuthorInput" placeholder="اسمك المستعار..." value="زائر_مجهول" />
          <input type="text" id="commentTextInput" placeholder="اكتب تعليقاً تقنياً هنا..." />
          <button class="comment-btn" onclick="submitComment('${art.id}')">إرسال تعليق</button>
        </div>
        <div class="comments-list" id="commentsList_${art.id}">
          <div class="comment-item">
            <div class="comment-header">
              <span class="comment-author">أوتشيها_عاشق</span>
              <span class="comment-date">منذ ساعة</span>
            </div>
            <div class="comment-body">مقال مذهل يا إسلام! الشرح البرمجي سلس جداً وقابل للتطبيق المباشر. شكراً للمشاركة التقنية المتميزة.</div>
          </div>
        </div>
      </div>
    `;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  window.closeArticle = function () {
    playClickSound();
    document.getElementById('articleModal').classList.remove('open');
    document.body.style.overflow = '';
  };
  // Submit dynamic comment simulation
  window.submitComment = function (artId) {
    const authorEl = document.getElementById('commentAuthorInput');
    const textEl = document.getElementById('commentTextInput');
    const author = authorEl.value.trim() || "زائر_مجهول";
    const text = textEl.value.trim();
    if (!text) {
      playErrorSound();
      return;
    }
    playSuccessSound();
    const list = document.getElementById(`commentsList_${artId}`);
    
    const cItem = document.createElement('div');
    cItem.className = 'comment-item';
    cItem.innerHTML = `
      <div class="comment-header">
        <span class="comment-author">${author}</span>
        <span class="comment-date">الآن</span>
      </div>
      <div class="comment-body">${text}</div>
    `;
    list.insertBefore(cItem, list.firstChild);
    textEl.value = "";
    // Simulated Response from Islam Slimani after 2 seconds
    setTimeout(() => {
      playSuccessSound();
      const botResponse = document.createElement('div');
      botResponse.className = 'comment-item';
      botResponse.style.borderRightColor = 'var(--primary)';
      botResponse.innerHTML = `
        <div class="comment-header">
          <span class="comment-author" style="color:var(--primary);"><i class="fas fa-user-shield"></i> إسلام سليماني (المؤلف)</span>
          <span class="comment-date">الآن</span>
        </div>
        <div class="comment-body">شكراً لمرورك وتعليقك يا <strong>${author}</strong>! يسعدني جداً اهتمامك بالمحتوى وسأعمل على كتابة المزيد قريباً. بالتوفيق! ⚡</div>
      `;
      list.insertBefore(botResponse, list.firstChild);
    }, 2000);
  };
  // ==================== INTERACTIVE TERMINAL SIMULATOR ====================
  const termHistory = document.getElementById('terminalHistory');
  const termInput = document.getElementById('terminalInput');
  if (termInput) {
    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = termInput.value.trim();
        termInput.value = "";
        if (cmd) {
          executeCommand(cmd);
        }
      }
    });
  }
  function appendTerminalLine(text, isCmd = false, customClass = '') {
    const line = document.createElement('div');
    line.className = `terminal-line ${customClass}`;
    if (isCmd) {
      line.innerHTML = `<span class="terminal-prompt">root@slimani-sec:~#</span> <span class="cmd-highlight">${text}</span>`;
    } else {
      line.innerHTML = text;
    }
    termHistory.appendChild(line);
    const body = document.getElementById('cyberTerminalBody');
    body.scrollTop = body.scrollHeight;
  }
  function executeCommand(command) {
    initAudio();
    appendTerminalLine(command, true);
    const parts = command.toLowerCase().split(' ');
    const baseCmd = parts[0];
    switch (baseCmd) {
      case 'help':
        playClickSound();
        appendTerminalLine("الأوامر المتاحة في الطرفية الأمنية:");
        appendTerminalLine("  <span class='cmd-highlight'>help</span>       - لعرض قائمة المساعدة الحالية.");
        appendTerminalLine("  <span class='cmd-highlight'>neofetch</span>   - عرض مواصفات النظام والمعلومات الشخصية لإسلام.");
        appendTerminalLine("  <span class='cmd-highlight'>scan [site]</span>- بدء فحص أمني تفاعلي للموقع وإيجاد الثغرات.");
        appendTerminalLine("  <span class='cmd-highlight'>decrypt</span>    - فك تشفير رسالة مشفرة سرية وممتعة.");
        appendTerminalLine("  <span class='cmd-highlight'>clear</span>      - مسح سجل مخرجات الشاشة بالكامل.");
        break;
      
      case 'neofetch':
        playSuccessSound();
        appendTerminalLine(`<pre style="color:var(--primary); font-family:monospace; line-height:1.2; font-size:0.8rem;">
    ██████╗██╗   ██╗██████╗ ███████╗██████╗ 
   ██╔════╝╚██╗ ██╔╝██╔══██╗██╔════╝██╔══██╗
   ██║      ╚████╔╝ ██████╔╝█████╗  ██████╔╝
   ██║       ╚██╔╝  ██╔══██╗██╔══╝  ██╔══██╗
   ╚██████╗   ██║   ██████╔╝███████╗██║  ██║
    ╚══════╝   ╚═╝   ╚═════╝ ╚══════╝╚═╝  ╚═╝
  -----------------------------------------
  الملف الشخصي: إسلام سليماني
  النظام: Kali Linux v2026.1 (Slimani-OS)
  المعالج: Intel Core i9 Cyber-Thread (8 Cores)
  الشغف: الويب، الأمن السيبراني، تداول العملات، والأنمي
  المعرفة: JavaScript, Python, C++, SQL, Bash
  السمة النشطة: ${state.theme.toUpperCase()}
  </pre>`);
        break;
      case 'scan':
        playRadarSound();
        const target = parts[1] || "website.com";
        appendTerminalLine(`> بدء فحص النطاق الأمني للعنوان: <span style='color:#ffd700'>${target}</span>...`);
        let step = 0;
        const scanInterval = setInterval(() => {
          if (step === 0) {
            appendTerminalLine("  [+] فحص المنافذ المفتوحة (Port Scanning)...");
          } else if (step === 1) {
            appendTerminalLine("  [+] منفذ 80: مفتوح (HTTP)");
            appendTerminalLine("  [+] منفذ 443: مفتوح (HTTPS)");
            appendTerminalLine("  [+] منفذ 22: مغلق (SSH Secure)");
          } else if (step === 2) {
            playRadarSound();
            appendTerminalLine("  [+] التحقق من ثغرات OWASP 10 الحساسة...");
          } else if (step === 3) {
            appendTerminalLine("  [!] تحذير: تم اكتشاف رأس استجابة قديم على الخادم!");
            appendTerminalLine("  [✓] حماية SQL Injection: <span style='color:#0f6'>آمنة (SECURE)</span>");
            appendTerminalLine("  [✓] حماية XSS: <span style='color:#0f6'>آمنة (SECURE)</span>");
          } else if (step === 4) {
            playSuccessSound();
            appendTerminalLine("  [✓] اكتمال عملية الفحص بنجاح! التقييم العام: <strong>آمن جداً</strong>.");
            clearInterval(scanInterval);
          }
          step++;
        }, 1000);
        break;
      case 'decrypt':
        playHackSound();
        appendTerminalLine("> جاري محاولة اختراق خوارزمية التشفير وفك الألغاز...");
        let decStep = 0;
        const decInterval = setInterval(() => {
          if (decStep === 0) {
            appendTerminalLine("  [!] اعتراض حزمة البيانات المشفرة... [مكتمل]");
          } else if (decStep === 1) {
            appendTerminalLine("  [~] تشغيل محلل الرموز ثنائي الاتجاه...");
          } else if (decStep === 2) {
            playSuccessSound();
            appendTerminalLine("  [✓] تم العثور على المفتاح السري المكتمل:");
            appendTerminalLine("  <span style='color:#ff007f; font-weight:bold; font-size:1rem; text-shadow:0 0 10px rgba(255,0,127,0.4);'>FLAG: [SLIMANI_CYBER_DECK_UNLOCKED_2026]</span>");
            clearInterval(decInterval);
          }
          decStep++;
        }, 1200);
        break;
      case 'clear':
        playClickSound();
        termHistory.innerHTML = "";
        break;
      default:
        playErrorSound();
        appendTerminalLine(`الأمر <span style='color:#f44'>"${baseCmd}"</span> غير معروف. اكتب <span class='cmd-highlight'>help</span> لمعرفة الخيارات المتاحة لدخول الخادم.`);
    }
  }
  // ==================== TRADING SIMULATOR & PAPER GAME ====================
  const chartCanvas = document.getElementById('candleChartCanvas');
  const chartCtx = chartCanvas.getContext('2d');
  function resizeChartCanvas() {
    const parent = chartCanvas.parentElement;
    chartCanvas.width = parent.clientWidth;
    chartCanvas.height = parent.clientHeight;
  }
  // Initialize Price History
  function initPriceHistory() {
    let price = 150.0;
    for (let i = 0; i < 40; i++) {
      const change = (Math.random() - 0.48) * 8; // Slight upwards drift
      const open = price;
      const close = price + change;
      const high = Math.max(open, close) + Math.random() * 3;
      const low = Math.min(open, close) - Math.random() * 3;
      state.tokenHistory.push({ open, close, high, low });
      price = close;
    }
    state.tokenPrice = parseFloat(price.toFixed(2));
    updatePriceUI();
  }
  function tickLiveTrading() {
    // Generate new candlestick
    const open = state.tokenPrice;
    const change = (Math.random() - 0.48) * 6; // Drift simulation
    const close = parseFloat((open + change).toFixed(2));
    const high = parseFloat((Math.max(open, close) + Math.random() * 2.5).toFixed(2));
    const low = parseFloat((Math.min(open, close) - Math.random() * 2.5).toFixed(2));
    state.tokenHistory.shift(); // Remove oldest
    state.tokenHistory.push({ open, close, high, low });
    state.tokenPrice = close;
    updatePriceUI();
    drawCandleChart();
    updatePortfolio();
  }
  function updatePriceUI() {
    const priceEl = document.getElementById('chartLivePrice');
    const changeEl = document.getElementById('chartPriceChange');
    
    if (!priceEl || !changeEl) return;
    priceEl.textContent = `$${state.tokenPrice.toFixed(2)}`;
    // Calculate percentage change based on last 20 candles
    const pastPrice = state.tokenHistory[state.tokenHistory.length - 15].close;
    const pct = ((state.tokenPrice - pastPrice) / pastPrice) * 100;
    changeEl.textContent = `${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%`;
    if (pct >= 0) {
      changeEl.className = "price-change-pct up";
      priceEl.style.color = "#00ff88";
    } else {
      changeEl.className = "price-change-pct down";
      priceEl.style.color = "#ff4444";
    }
    // High and low daily stats
    const highs = state.tokenHistory.map(c => c.high);
    const lows = state.tokenHistory.map(c => c.low);
    document.getElementById('statTodayHigh').textContent = `$${Math.max(...highs).toFixed(2)}`;
    document.getElementById('statTodayLow').textContent = `$${Math.min(...lows).toFixed(2)}`;
  }
  function drawCandleChart() {
    if (!chartCanvas) return;
    const w = chartCanvas.width;
    const h = chartCanvas.height;
    chartCtx.clearRect(0, 0, w, h);
    // Grid lines
    chartCtx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    chartCtx.lineWidth = 1;
    for (let i = 40; i < h; i += 40) {
      chartCtx.beginPath();
      chartCtx.moveTo(0, i);
      chartCtx.lineTo(w, i);
      chartCtx.stroke();
    }
    const padding = 20;
    const chartHeight = h - padding * 2;
    const candleWidth = Math.floor((w - padding * 2) / state.tokenHistory.length);
    // Min and Max prices for scaling
    const closes = state.tokenHistory.map(c => c.close);
    const opens = state.tokenHistory.map(c => c.open);
    const highs = state.tokenHistory.map(c => c.high);
    const lows = state.tokenHistory.map(c => c.low);
    const minPrice = Math.min(...lows) - 2;
    const maxPrice = Math.max(...highs) + 2;
    const priceRange = maxPrice - minPrice;
    // Draw candles
    state.tokenHistory.forEach((candle, idx) => {
      const isBull = candle.close >= candle.open;
      const x = padding + idx * candleWidth;
      
      // Scale prices to canvas Y
      const openY = h - padding - ((candle.open - minPrice) / priceRange) * chartHeight;
      const closeY = h - padding - ((candle.close - minPrice) / priceRange) * chartHeight;
      const highY = h - padding - ((candle.high - minPrice) / priceRange) * chartHeight;
      const lowY = h - padding - ((candle.low - minPrice) / priceRange) * chartHeight;
      chartCtx.strokeStyle = isBull ? '#00ff88' : '#ff4444';
      chartCtx.fillStyle = isBull ? '#00ff88' : '#ff4444';
      chartCtx.lineWidth = 2;
      // Draw shadow lines (high/low)
      chartCtx.beginPath();
      chartCtx.moveTo(x + candleWidth / 2, highY);
      chartCtx.lineTo(x + candleWidth / 2, lowY);
      chartCtx.stroke();
      // Draw candle body
      const rectH = Math.abs(closeY - openY) || 2;
      const rectY = Math.min(openY, closeY);
      chartCtx.fillRect(x + 2, rectY, candleWidth - 4, rectH);
    });
  }
  // Paper Trading Mechanics
  function updatePortfolio() {
    const totalVal = state.walletCash + state.walletTokens * state.tokenPrice;
    const cashEl = document.getElementById('walletCash');
    const tokenEl = document.getElementById('walletTokens');
    const totalEl = document.getElementById('walletTotalValue');
    if (cashEl) cashEl.textContent = `$${state.walletCash.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (tokenEl) tokenEl.textContent = `${state.walletTokens.toFixed(2)} SLIMANI`;
    if (totalEl) totalEl.textContent = `$${totalVal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  window.executeBuy = function () {
    initAudio();
    const qtyInput = document.getElementById('tradeQuantity');
    const qty = parseFloat(qtyInput.value);
    if (isNaN(qty) || qty <= 0) {
      playErrorSound();
      return;
    }
    const cost = qty * state.tokenPrice;
    if (cost > state.walletCash) {
      playErrorSound();
      showNotification("<i class='fas fa-times-circle'></i> الرصيد النقدي لا يكفي لإتمام عملية الشراء!");
      return;
    }
    state.walletCash -= cost;
    state.walletTokens += qty;
    playSuccessSound();
    addTxLog('BUY', qty, state.tokenPrice);
    updatePortfolio();
    showNotification(`<i class='fas fa-check-circle'></i> شراء ناجح لـ ${qty} SLIMANI بسعر $${state.tokenPrice}`);
  };
  window.executeSell = function () {
    initAudio();
    const qtyInput = document.getElementById('tradeQuantity');
    const qty = parseFloat(qtyInput.value);
    if (isNaN(qty) || qty <= 0) {
      playErrorSound();
      return;
    }
    if (qty > state.walletTokens) {
      playErrorSound();
      showNotification("<i class='fas fa-times-circle'></i> الكمية المملوكة لا تكفي لإتمام عملية البيع!");
      return;
    }
    const revenue = qty * state.tokenPrice;
    state.walletCash += revenue;
    state.walletTokens -= qty;
    playSuccessSound();
    addTxLog('SELL', qty, state.tokenPrice);
    updatePortfolio();
    showNotification(`<i class='fas fa-check-circle'></i> بيع ناجح لـ ${qty} SLIMANI بسعر $${state.tokenPrice}`);
  };
  function addTxLog(type, qty, price) {
    const list = document.getElementById('transactionList');
    if (!list) return;
    // Clear empty state
    const empty = list.querySelector('.tx-empty-state');
    if (empty) empty.remove();
    const row = document.createElement('div');
    row.className = 'tx-row animate__animated animate__fadeIn';
    row.innerHTML = `
      <span class="tx-type ${type.toLowerCase()}">${type === 'BUY' ? 'شراء' : 'بيع'}</span>
      <span class="tx-info">${qty} SLIMANI @ $${price.toFixed(2)}</span>
      <span style="color:var(--light-dim)">الآن</span>
    `;
    list.insertBefore(row, list.firstChild);
  }
  // ==================== ANIME WORLD AND PUZZLES ====================
  function renderAnimeQuote() {
    const quoteEl = document.getElementById('animeQuoteText');
    const speakerEl = document.getElementById('animeQuoteSpeaker');
    
    const quoteData = state.animeQuotes[Math.floor(Math.random() * state.animeQuotes.length)];
    
    quoteEl.textContent = `"${quoteData.quote}"`;
    speakerEl.textContent = quoteData.speaker;
  }
  function initAnimeQuiz() {
    const qBox = document.getElementById('quizQuestionText');
    const optContainer = document.getElementById('quizOptionsContainer');
    const feedback = document.getElementById('quizFeedback');
    if (!qBox || !optContainer) return;
    const data = state.animeQuotes[state.quizIndex];
    qBox.textContent = `"${data.quote}"`;
    optContainer.innerHTML = "";
    feedback.classList.add('hidden');
    data.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.textContent = opt;
      btn.onclick = () => checkQuizAnswer(opt, btn);
      optContainer.appendChild(btn);
    });
  }
  function checkQuizAnswer(answer, btn) {
    initAudio();
    const data = state.animeQuotes[state.quizIndex];
    const feedback = document.getElementById('quizFeedback');
    if (answer === data.speaker) {
      playSuccessSound();
      feedback.textContent = "✓ إجابة صحيحة مذهلة! أنت أوتاكو حقيقي التقيت بالقوة.";
      feedback.className = "quiz-feedback";
      feedback.classList.remove('hidden');
      
      // Advance to next quiz
      setTimeout(() => {
        state.quizIndex = (state.quizIndex + 1) % state.animeQuotes.length;
        initAnimeQuiz();
      }, 2500);
    } else {
      playErrorSound();
      feedback.textContent = "✗ إجابة خاطئة. حاول مرة أخرى للتغلب على الألغاز!";
      feedback.className = "quiz-feedback error";
      feedback.classList.remove('hidden');
    }
  }
  // Avatar character cycling
  window.cycleAnimeChar = function () {
    initAudio();
    playClickSound();
    state.activeCharIdx = (state.activeCharIdx + 1) % state.animeChars.length;
    const data = state.animeChars[state.activeCharIdx];
    
    const imgEl = document.getElementById('headerAnimeImg');
    const labelEl = document.getElementById('headerAnimeLabel');
    imgEl.style.opacity = 0;
    setTimeout(() => {
      imgEl.src = data.img;
      labelEl.textContent = data.name;
      imgEl.style.opacity = 1;
      showNotification(`<i class="fas fa-magic"></i> تم تحويل القائد المفضل إلى: <strong>${data.name}</strong>`);
      playLevelUpSound();
    }, 300);
  };
  // ==================== STATS COUNTER DYNAMICS ====================
  function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      counter.textContent = "0";
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.textContent;
        const speed = target / 80;
        if (count < target) {
          counter.textContent = Math.ceil(count + speed);
          setTimeout(updateCount, 20);
        } else {
          counter.textContent = target;
        }
      };
      updateCount();
    });
  }
  // ==================== CYBER CHATBOT HELPER ====================
  const botToggle = document.getElementById('chatbotToggle');
  const botBox = document.getElementById('chatbotBox');
  const botMessages = document.getElementById('chatbotMessages');
  const botOpts = document.querySelectorAll('.bot-opt-btn');
  if (botToggle) {
    botToggle.onclick = () => {
      initAudio();
      playClickSound();
      botBox.classList.toggle('hidden');
    };
  }
  document.getElementById('closeBotBtn').onclick = () => {
    playClickSound();
    botBox.classList.add('hidden');
  };
  botOpts.forEach(btn => {
    btn.onclick = () => {
      const query = btn.getAttribute('data-query');
      handleBotQuery(query, btn.textContent);
    };
  });
  function appendBotMessage(text, isUser = false) {
    const msg = document.createElement('div');
    msg.className = `msg ${isUser ? 'user' : 'bot'} animate__animated animate__fadeInUp`;
    msg.innerHTML = `<div class="msg-content">${text}</div>`;
    botMessages.appendChild(msg);
    botMessages.scrollTop = botMessages.scrollHeight;
  }
  function handleBotQuery(query, userLabel) {
    initAudio();
    playClickSound();
    appendBotMessage(userLabel, true);
    setTimeout(() => {
      playSuccessSound();
      let response = "";
      if (query === 'about') {
        response = "إسلام هو مبرمج شغوف ومخترق أخلاقي، متخصص في هندسة الويب الحديثة وحماية الخوادم وعلم البيانات التداولية الفنية. تسرنا زيارتك! ⚡";
      } else if (query === 'skills') {
        response = "يتقن لغات JavaScript (React, Node) وبايثون ولغة الاستعلامات الأمنية ولينكس. يمتلك خبرة 5 سنوات في البرمجة والتطوير.";
      } else if (query === 'cyber') {
        response = "يعمل إسلام على اختبارات الاختراق وحماية الشبكات والمواقع، وله أدوات متخصصة في كشف الثغرات وتأمين الخوادم مثل Slimani-Scanner.";
      } else if (query === 'trading') {
        response = "يمكنك التفاعل في لوحة تداول الموقع، اشترِ وبِع عملة SLIMANI$ وحقق أرباحاً افتراضية متميزة عبر مراقبة الشموع اليابانية مباشرة!";
      } else if (query === 'anime') {
        response = "الأنمي المفضل لديه هو ناروتو وون بيس، والشخصيات الملهمة هي إيتاشي ومادارا وزيبيك في القيادة والمثابرة!";
      }
      appendBotMessage(response, false);
    }, 1000);
  }
  // ==================== CONTACT FORM SUBMISSION ====================
  window.submitContactForm = function () {
    initAudio();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const msg = document.getElementById('contactMessage').value.trim();
    if (!name || !email || !subject || !msg) {
      playErrorSound();
      return;
    }
    playSuccessSound();
    showNotification("<i class='fas fa-paper-plane'></i> جاري إرسال حزمة الرسالة المؤمنة... [مكتمل]");
    
    // Simulate terminal-like feedback in notification
    setTimeout(() => {
      playLevelUpSound();
      showNotification(`<i class='fas fa-check'></i> شكراً لرسالتك يا <strong>${name}</strong>! تم استلام الطلب وتخزينه في قواعد البيانات الآمنة.`);
      document.getElementById('contactForm').reset();
    }, 1800);
  };
  // ==================== WINDOW RESIZE AND EVENT LISTENERS ====================
  // Settings listeners
  document.getElementById('settingsToggleBtn').onclick = () => {
    initAudio();
    playClickSound();
    document.getElementById('settingsSidebar').classList.toggle('open');
  };
  document.getElementById('closeSettingsBtn').onclick = () => {
    playClickSound();
    document.getElementById('settingsSidebar').classList.remove('open');
  };
  // Theme switch buttons
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.onclick = () => {
      initAudio();
      state.theme = btn.getAttribute('data-theme');
      document.body.className = `${state.theme} theme-transition`;
      updateActiveThemeButton();
      localStorage.setItem('slimani_theme', state.theme);
      playClickSound();
      showNotification(`<i class='fas fa-palette'></i> تم تحويل السمة اللونية إلى: <strong>${state.theme.replace('-', ' ').toUpperCase()}</strong>`);
    };
  });
  // Sound switch
  document.getElementById('audioToggleBtn').onclick = () => {
    if (state.audioActive) {
      state.audioActive = false;
      updateAudioButtonUI();
    } else {
      initAudio();
    }
  };
  // CRT Overlay Switch
  document.getElementById('crtToggleBtn').onclick = () => {
    state.crtActive = !state.crtActive;
    toggleCRTOverlay(true);
  };
  // Matrix Glyph Selection
  document.getElementById('matrixGlyphSelect').onchange = (e) => {
    initAudio();
    state.matrixGlyphs = e.target.value;
    localStorage.setItem('slimani_glyphs', state.matrixGlyphs);
    playClickSound();
    showNotification(`<i class='fas fa-font'></i> تم تغيير أحرف الماتريكس إلى: <strong>${state.matrixGlyphs.toUpperCase()}</strong>`);
  };
  // Matrix Speed Slider
  document.getElementById('matrixSpeedRange').oninput = (e) => {
    state.matrixSpeed = parseInt(e.target.value);
    document.getElementById('matrixSpeedVal').textContent = `${state.matrixSpeed}ms`;
    localStorage.setItem('slimani_speed', state.matrixSpeed);
    runMatrix();
  };
  // Articles Grid search and filters listeners
  const searchInput = document.getElementById('blogSearchInput');
  if (searchInput) searchInput.oninput = filterArticles;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.onclick = () => {
      initAudio();
      playClickSound();
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterArticles();
    };
  });
  // Trading game actions
  const buyBtn = document.getElementById('tradeBuyBtn');
  if (buyBtn) buyBtn.onclick = () => executeBuy();
  const sellBtn = document.getElementById('tradeSellBtn');
  if (sellBtn) sellBtn.onclick = () => executeSell();
  // Anime Quote Generator trigger
  const quoteBtn = document.getElementById('generateQuoteBtn');
  if (quoteBtn) {
    quoteBtn.onclick = () => {
      initAudio();
      playClickSound();
      renderAnimeQuote();
    };
  }
  // Back to top button listener
  const backToTop = document.getElementById('backToTopBtn');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('active');
    } else {
      backToTop.classList.remove('active');
    }
  });
  backToTop.onclick = () => {
    initAudio();
    playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  // ==================== INITIALIZATION ====================
  function init() {
    loadPreferences();
    initMatrixCanvas();
    runMatrix();
    runTypewriter();
    renderArticlesGrid();
    initPriceHistory();
    resizeChartCanvas();
    drawCandleChart();
    initAnimeQuiz();
    initCounters();
    // FPS loop
    let lastFps = performance.now();
    let frames = 0;
    function updateFPS() {
      frames++;
      const now = performance.now();
      if (now - lastFps >= 1000) {
        const fpsEl = document.getElementById('live-fps');
        if (fpsEl) fpsEl.textContent = `${frames} FPS`;
        frames = 0;
        lastFps = now;
      }
      requestAnimationFrame(updateFPS);
    }
    requestAnimationFrame(updateFPS);
    // Live Candlestick update intervals (every 2.5 seconds)
    setInterval(tickLiveTrading, 2500);
    // Initialize resize listeners for candlestick canvas
    window.addEventListener('resize', () => {
      resizeChartCanvas();
      drawCandleChart();
    });
  }
  window.onload = init;
})();
