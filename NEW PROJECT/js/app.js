import { stateManager } from './state.js';
import { COURSES } from './database.js';
import { soundEffects } from './sound.js';
import { router } from './router.js';

// Competitors for leaderboard simulation
const LEADERBOARD_COMPETITORS = [
  { name: 'Duo Hunter 🦉', xp: 450, avatar: '🏹' },
  { name: 'Chef Marie 🍳', xp: 320, avatar: '👩‍🍳' },
  { name: 'Neural Learner 🤖', xp: 290, avatar: '💾' },
  { name: 'Ada Lovelace 💻', xp: 260, avatar: '⚙️' },
  { name: 'Satoshi N. 🪙', xp: 210, avatar: '💸' },
  { name: 'Alex Gourmet 🥖', xp: 180, avatar: '🧑‍🍳' },
  { name: 'Sophia AI 🧠', xp: 140, avatar: '🌐' },
  { name: 'Streak Champion 🔥', xp: 110, avatar: '🏃' },
  { name: 'Bonjour Paul 🥖', xp: 75, avatar: '☕' }
];

class AppController {
  constructor() {
    this.currentLesson = null;
    this.lessonQuestions = [];
    this.currentQuestionIdx = 0;
    this.lessonHearts = 5;
    this.selectedOptionIdx = null;
    
    // Match pairs states
    this.firstMatchSelected = null; // { value, side, index, element }
    this.matchedPairsCount = 0;

    // Fill in the blanks states
    this.blankAnswers = []; // current fill entries

    this.initEventListeners();
  }

  init() {
    router.init();
    this.updateStatsUI();
    this.renderCourseSelector();
    this.renderActiveCoursePath();
    this.renderLeaderboard();
    this.renderAchievements();
    this.renderShop();
    this.updateDashboardMascot();
  }

  initEventListeners() {
    // Listen for state changes to refresh stats headers
    window.addEventListener('xpChanged', () => this.updateStatsUI());
    window.addEventListener('gemsChanged', () => {
      this.updateStatsUI();
      this.renderShop();
      this.renderAchievements();
    });
    window.addEventListener('heartsChanged', () => this.updateStatsUI());
    window.addEventListener('streakChanged', () => {
      this.updateStatsUI();
      this.renderAchievements();
    });
    window.addEventListener('costumesChanged', () => this.renderShop());
    window.addEventListener('costumeEquipped', () => {
      this.updateDashboardMascot();
      this.renderShop();
    });
    window.addEventListener('courseChanged', () => {
      this.renderActiveCoursePath();
      this.updateDashboardMascot();
      this.renderCourseSelector();
    });

    // Theme Switch
    const themeCheckbox = document.getElementById('theme-checkbox');
    if (themeCheckbox) {
      // Sync checkbox state
      const currentTheme = stateManager.state.theme || 'light';
      document.documentElement.setAttribute('data-theme', currentTheme);
      themeCheckbox.checked = currentTheme === 'dark';

      themeCheckbox.addEventListener('change', (e) => {
        const targetTheme = e.target.checked ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', targetTheme);
        stateManager.state.theme = targetTheme;
        stateManager.save();
      });
    }

    // Sidebar navigation clicks
    document.querySelectorAll('.nav-item a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const route = link.getAttribute('data-route');
        router.navigate(route);
      });
    });

    // Reset progress button in sidebar footer
    const resetBtn = document.getElementById('reset-progress-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to reset all your progress, XP, and gems in Lumio?')) {
          stateManager.resetAll();
        }
      });
    }

    // Lesson player controls
    const closeBtn = document.getElementById('close-lesson');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to quit? You will lose this lesson’s progress.')) {
          this.quitLesson();
        }
      });
    }

    const checkBtn = document.getElementById('check-btn');
    if (checkBtn) {
      checkBtn.addEventListener('click', () => this.handleLessonAction());
    }

    // Sound toggle
    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) {
      soundToggle.addEventListener('click', () => {
        const isMuted = soundEffects.toggleMute();
        soundToggle.innerHTML = isMuted 
          ? '<i class="fa-solid fa-volume-xmark"></i>' 
          : '<i class="fa-solid fa-volume-high"></i>';
      });
    }

    // Watch navigation to update rankings
    window.addEventListener('viewChanged', (e) => {
      if (e.detail === 'leaderboard') {
        this.renderLeaderboard();
      } else if (e.detail === 'achievements') {
        this.renderAchievements();
      }
    });
  }

  /* ==========================================================================
     Dashboard & Mascot Rendering
     ========================================================================== */
  getMascotImage(emotion = 'standard') {
    const costume = stateManager.state.activeCostume;
    
    // Emotion overrides
    if (emotion === 'cheering') {
      return 'assets/lumio_cheering.png';
    }
    if (emotion === 'worried') {
      return 'assets/lumio_worried.png';
    }
    if (emotion === 'thinking') {
      return 'assets/lumio_thinking.png';
    }

    // Costume mapping
    if (costume === 'chef') {
      return 'assets/lumio_chef.png';
    }
    if (costume === 'astronaut') {
      return 'assets/lumio_astronaut.png';
    }
    
    return 'assets/lumio_standard.png';
  }

  updateDashboardMascot() {
    const imgEl = document.getElementById('dashboard-mascot');
    const bubbleEl = document.getElementById('dashboard-speech-text');
    if (!imgEl || !bubbleEl) return;

    imgEl.src = this.getMascotImage('standard');

    // Make mascot comments contextual based on selected course & costume
    const courseName = COURSES[stateManager.state.activeCourse].title;
    const costumeName = stateManager.state.activeCostume;
    
    let speech = `Hi there! I am Lumio, your golden pheasant mascot. Today, we are learning about ${courseName}!`;
    
    if (costumeName === 'chef') {
      speech = `Bon appétit! With this chef outfit, I am cooking up some delicious knowledge about ${courseName}! Let's cook!`;
    } else if (costumeName === 'astronaut') {
      speech = `To infinity and beyond! Exploring ${courseName} from orbit is absolutely mind-blowing. Start a lesson!`;
    } else {
      // Dynamic comments based on stats
      if (stateManager.state.hearts <= 1) {
        speech = "Oh no! We are low on hearts. Visit the Shop to refill them so we can keep learning!";
      } else if (stateManager.state.streak >= 3) {
        speech = `Wow! A ${stateManager.state.streak}-day streak! You are flying high like a true Golden Pheasant!`;
      }
    }
    
    bubbleEl.innerText = speech;
  }

  updateStatsUI() {
    const state = stateManager.state;
    const elements = {
      xp: document.getElementById('header-xp'),
      streak: document.getElementById('header-streak'),
      gems: document.getElementById('header-gems'),
      hearts: document.getElementById('header-hearts')
    };

    if (elements.xp) elements.xp.innerText = state.xp;
    if (elements.streak) elements.streak.innerText = state.streak;
    if (elements.gems) elements.gems.innerText = state.gems;
    
    if (elements.hearts) {
      elements.hearts.innerHTML = '';
      for (let i = 0; i < 5; i++) {
        const heartIcon = document.createElement('i');
        if (i < state.hearts) {
          heartIcon.className = 'fa-solid fa-heart';
        } else {
          heartIcon.className = 'fa-regular fa-heart';
        }
        elements.hearts.appendChild(heartIcon);
      }
    }
  }

  renderCourseSelector() {
    const container = document.getElementById('courses-list');
    if (!container) return;

    container.innerHTML = '';
    const currentCourse = stateManager.state.activeCourse;

    Object.values(COURSES).forEach(course => {
      const card = document.createElement('div');
      card.className = `course-card ${course.id === currentCourse ? 'active' : ''}`;
      card.addEventListener('click', () => {
        stateManager.changeCourse(course.id);
      });

      card.innerHTML = `
        <div class="course-icon-wrapper">
          <i class="fa-solid ${course.icon}"></i>
        </div>
        <div class="course-title">${course.title}</div>
        <div class="course-desc">${course.description}</div>
      `;
      container.appendChild(card);
    });
  }

  renderActiveCoursePath() {
    const pathContainer = document.getElementById('learning-path');
    if (!pathContainer) return;

    pathContainer.innerHTML = '';
    const courseId = stateManager.state.activeCourse;
    const course = COURSES[courseId];
    if (!course) return;

    // Connect line
    const connectLine = document.createElement('div');
    connectLine.className = 'path-connector-line';
    pathContainer.appendChild(connectLine);

    const completedList = stateManager.state.completedLessons[courseId] || [];

    // Render nodes
    course.lessons.forEach((lesson, index) => {
      const nodeWrapper = document.createElement('div');
      
      let status = 'locked';
      if (completedList.includes(lesson.id)) {
        status = 'completed';
      } else if (index === 0 || completedList.includes(course.lessons[index - 1].id)) {
        status = 'active';
      }

      nodeWrapper.className = `path-node-wrapper ${status}`;
      const isHardModeAvailable = (status === 'active' && stateManager.state.lastLessonErrors[courseId] === 0);
      if (isHardModeAvailable) {
        nodeWrapper.classList.add('hard-mode-available');
      }

      // Crown icon for completed lessons
      let crownHTML = '';
      if (status === 'completed') {
        crownHTML = `<div class="node-crown"><i class="fa-solid fa-crown"></i></div>`;
      }

      nodeWrapper.innerHTML = `
        ${crownHTML}
        <button class="path-node-btn" ${status === 'locked' ? 'disabled' : ''}>
          <i class="fa-solid ${lesson.icon}"></i>
        </button>
        <div class="path-node-info">${lesson.title}</div>
      `;

      // Hook up node click
      const btn = nodeWrapper.querySelector('.path-node-btn');
      if (btn) {
        btn.addEventListener('click', () => {
          this.startLesson(lesson);
        });
      }

      pathContainer.appendChild(nodeWrapper);
    });
  }

  /* ==========================================================================
     Leaderboard Rendering
     ========================================================================== */
  renderLeaderboard() {
    const listContainer = document.getElementById('leaderboard-list');
    if (!listContainer) return;

    listContainer.innerHTML = '';
    
    // Simulate user current ranking based on XP
    const userXP = stateManager.state.xp;
    const userRow = {
      name: 'You (Lumio Student)',
      xp: userXP,
      avatar: '🦜',
      isUser: true
    };

    // Construct full leaderboard list
    const list = [userRow, ...LEADERBOARD_COMPETITORS].map(competitor => {
      if (!competitor.isUser) {
        // Stagger competitor scores slightly according to user's leaderboard offset
        // to make the competition dynamic!
        return {
          ...competitor,
          xp: competitor.xp + Math.floor(stateManager.state.leaderboardOffset * 0.15)
        };
      }
      return competitor;
    });

    // Sort by XP
    list.sort((a, b) => b.xp - a.xp);

    list.forEach((item, index) => {
      const itemEl = document.createElement('div');
      itemEl.className = `leaderboard-item ${item.isUser ? 'current-user' : ''}`;
      
      itemEl.innerHTML = `
        <div class="rank-number">${index + 1}</div>
        <div class="user-avatar-wrapper">
          <div class="user-avatar">${item.avatar}</div>
        </div>
        <div class="user-details">
          <div class="user-name">${item.name}</div>
        </div>
        <div class="user-xp">${item.xp} XP</div>
      `;
      listContainer.appendChild(itemEl);
    });
  }

  /* ==========================================================================
     Achievements Rendering
     ========================================================================== */
  renderAchievements() {
    const container = document.getElementById('achievements-grid');
    if (!container) return;

    container.innerHTML = '';
    const state = stateManager.state;

    // Calculate dynamic stats
    const totalLessonsCompleted = Object.values(state.completedLessons)
      .reduce((sum, list) => sum + list.length, 0);

    const achievementsList = [
      {
        id: 'first_lesson',
        title: 'Lumio Scout',
        desc: 'Complete 1 lesson in any course.',
        badge: '🎖️',
        current: totalLessonsCompleted,
        target: 1
      },
      {
        id: 'scholar',
        title: 'Super Scholar',
        desc: 'Complete 5 lessons in any course.',
        badge: '📚',
        current: totalLessonsCompleted,
        target: 5
      },
      {
        id: 'streak_3',
        title: 'Streak Starter',
        desc: 'Achieve a 3-day active streak.',
        badge: '🔥',
        current: state.streak,
        target: 3
      },
      {
        id: 'costume_buyer',
        title: 'Fashion Icon',
        desc: 'Unlock at least 2 outfits for Lumio.',
        badge: '👑',
        current: state.unlockedCostumes.length,
        target: 2
      },
      {
        id: 'xp_hunter',
        title: 'Giga XP Collector',
        desc: 'Collect 100 XP overall.',
        badge: '⚡',
        current: state.xp,
        target: 100
      }
    ];

    achievementsList.forEach(ach => {
      const isUnlocked = ach.current >= ach.target;
      const progressPercent = Math.min(100, Math.floor((ach.current / ach.target) * 100));

      const card = document.createElement('div');
      card.className = `achievement-card ${isUnlocked ? 'unlocked' : 'locked'}`;

      card.innerHTML = `
        ${isUnlocked ? '<div class="unlocked-banner">UNLOCKED</div>' : ''}
        <div class="badge-wrapper">${ach.badge}</div>
        <div class="achievement-title">${ach.title}</div>
        <div class="achievement-desc">${ach.desc}</div>
        <div style="font-size:11px; font-weight:700; color:var(--color-text-muted); margin-top:8px;">
          Progress: ${ach.current} / ${ach.target}
        </div>
        <div class="achievement-progress-container">
          <div class="achievement-progress-bar" style="width: ${progressPercent}%"></div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  /* ==========================================================================
     Shop Rendering & Transactions
     ========================================================================== */
  renderShop() {
    const container = document.getElementById('shop-grid');
    if (!container) return;

    container.innerHTML = '';
    const state = stateManager.state;

    const shopItems = [
      {
        id: 'refill_hearts',
        type: 'hearts',
        title: 'Refill Hearts',
        desc: 'Instantly replenish your hearts back to 5 so you can continue learning.',
        price: 15,
        image: 'assets/lumio_standard.png', // Fallback display
        isOutfit: false
      },
      {
        id: 'chef',
        type: 'costume',
        title: 'Chef Costume',
        desc: 'Dress Lumio in a cute white chef hat and apron. Perfect for cooking courses!',
        price: 25,
        image: 'assets/lumio_chef.png',
        isOutfit: true
      },
      {
        id: 'astronaut',
        type: 'costume',
        title: 'Astronaut Costume',
        desc: 'Outfit Lumio in a futuristic glass bubble helmet and spacesuit. Ideal for AI and science!',
        price: 40,
        image: 'assets/lumio_astronaut.png',
        isOutfit: true
      }
    ];

    shopItems.forEach(item => {
      const card = document.createElement('div');
      card.className = 'shop-card';

      let buttonHTML = '';
      if (item.isOutfit) {
        const isOwned = state.unlockedCostumes.includes(item.id);
        const isEquipped = state.activeCostume === item.id;

        if (isEquipped) {
          buttonHTML = `<button class="action-btn btn-primary shop-buy-btn" disabled>EQUIPPED</button>`;
        } else if (isOwned) {
          buttonHTML = `<button class="action-btn btn-primary shop-buy-btn select-costume-btn" data-id="${item.id}">EQUIP</button>`;
        } else {
          buttonHTML = `<button class="action-btn btn-primary shop-buy-btn buy-costume-btn" data-id="${item.id}" data-price="${item.price}">BUY</button>`;
        }
      } else {
        // Refill hearts button
        const heartsFull = state.hearts >= 5;
        if (heartsFull) {
          buttonHTML = `<button class="action-btn btn-primary shop-buy-btn" disabled>HEARTS FULL</button>`;
        } else {
          buttonHTML = `<button class="action-btn btn-primary shop-buy-btn refill-hearts-btn" data-price="${item.price}">REFILL</button>`;
        }
      }

      card.innerHTML = `
        <div class="shop-item-preview">
          <img src="${item.image}" alt="${item.title}">
        </div>
        <div class="shop-item-title">${item.title}</div>
        <div class="shop-item-desc">${item.desc}</div>
        <div class="shop-item-price">
          <i class="fa-solid fa-gem"></i> ${item.price} Gems
        </div>
        ${buttonHTML}
      `;

      // Add listeners to buttons inside cards
      const refillBtn = card.querySelector('.refill-hearts-btn');
      if (refillBtn) {
        refillBtn.addEventListener('click', () => {
          const res = stateManager.refillHearts(item.price);
          if (res.success) {
            alert('Hearts refilled to 5!');
          } else {
            alert(res.message);
          }
        });
      }

      const buyCostumeBtn = card.querySelector('.buy-costume-btn');
      if (buyCostumeBtn) {
        buyCostumeBtn.addEventListener('click', () => {
          const res = stateManager.buyCostume(item.id, item.price);
          if (res.success) {
            alert(`Outfit "${item.title}" unlocked! You can now equip it.`);
          } else {
            alert(res.message);
          }
        });
      }

      const selectCostumeBtn = card.querySelector('.select-costume-btn');
      if (selectCostumeBtn) {
        selectCostumeBtn.addEventListener('click', () => {
          stateManager.equipCostume(item.id);
        });
      }

      container.appendChild(card);
    });
  }

  injectHardModeBadge(enable) {
    const header = document.querySelector('.lesson-header');
    if (!header) return;
    let badge = document.getElementById('player-hard-badge');
    if (enable) {
      if (!badge) {
        badge = document.createElement('div');
        badge.id = 'player-hard-badge';
        badge.className = 'hard-mode-badge';
        badge.innerHTML = '<i class="fa-solid fa-bolt"></i> Hard Mode (+5 XP)';
        const hearts = header.querySelector('.lesson-hearts');
        header.insertBefore(badge, hearts);
      }
    } else {
      if (badge) badge.remove();
    }
  }

  showMascotHint(hintText) {
    const speechEl = document.querySelector('.lesson-mascot-panel .speech-bubble');
    const textEl = document.querySelector('.lesson-mascot-panel .speech-text');
    if (speechEl && textEl) {
      speechEl.classList.add('hint-bubble');
      textEl.innerHTML = `<div class="hint-header"><i class="fa-solid fa-lightbulb"></i> Lumio's Hint:</div>${hintText}`;
    }
  }

  /* ==========================================================================
     Interactive Lesson Engine
     ========================================================================== */
  startLesson(lesson) {
    // Check if user has hearts
    if (stateManager.state.hearts <= 0) {
      alert('You have 0 hearts! Refill them in the Shop to start this lesson.');
      router.navigate('shop');
      return;
    }

    this.currentLesson = lesson;
    this.lessonQuestions = [...lesson.questions];
    this.currentQuestionIdx = 0;
    this.lessonHearts = stateManager.state.hearts;
    
    // Show lesson player UI
    const player = document.getElementById('lesson-player');
    if (player) player.classList.add('active');

    // Trigger audio init
    soundEffects.init();

    this.renderQuestion();
  }

  quitLesson() {
    if (this.hintTimeout) clearTimeout(this.hintTimeout);
    this.injectHardModeBadge(false);
    const player = document.getElementById('lesson-player');
    if (player) {
      player.classList.remove('active');
      player.classList.remove('hard-mode');
    }
    this.currentLesson = null;
    this.renderActiveCoursePath();
  }

  renderQuestion() {
    // Reset selections & timer
    this.selectedOptionIdx = null;
    this.firstMatchSelected = null;
    this.matchedPairsCount = 0;
    this.blankAnswers = [];
    this.questionStartTime = Date.now();
    this.checkedAnswer = false;

    if (this.hintTimeout) clearTimeout(this.hintTimeout);

    // Setup 20-second dynamic hint trigger
    this.hintTimeout = setTimeout(() => {
      const q = this.lessonQuestions[this.currentQuestionIdx];
      if (q && q.hint && !this.checkedAnswer) {
        this.showMascotHint(q.hint);
      }
    }, 20000);

    // Reset components
    const banner = document.getElementById('result-banner');
    if (banner) banner.className = 'result-banner';

    const checkBtn = document.getElementById('check-btn');
    if (checkBtn) {
      checkBtn.innerText = 'CHECK';
      checkBtn.disabled = true;
      checkBtn.className = 'action-btn btn-primary';
    }

    // Header updates
    const heartText = document.getElementById('lesson-heart-count');
    if (heartText) heartText.innerText = this.lessonHearts;

    const progressPercent = Math.floor((this.currentQuestionIdx / this.lessonQuestions.length) * 100);
    const progressBar = document.getElementById('lesson-progress-bar');
    if (progressBar) progressBar.style.width = `${progressPercent}%`;

    const q = this.lessonQuestions[this.currentQuestionIdx];
    const container = document.getElementById('quiz-box');
    if (!container) return;

    container.innerHTML = '';

    // Render Mascot tip & speech bubbles
    const mascotImg = this.getMascotImage('thinking');
    const tipBubble = `
      <div class="lesson-mascot-panel">
        <div class="mascot-image-wrapper">
          <img id="lesson-mascot-img" class="mascot-img bobbing" src="${mascotImg}" alt="Lumio">
        </div>
        <div class="speech-bubble">
          <div class="speech-text">${this.currentLesson.tip}</div>
        </div>
      </div>
    `;

    if (q.type === 'multiple-choice') {
      const optionsHTML = q.options.map((opt, i) => `
        <button class="option-btn" data-index="${i}">
          <div class="option-badge">${i + 1}</div>
          <span>${opt}</span>
        </button>
      `).join('');

      container.innerHTML = `
        ${tipBubble}
        <div class="quiz-prompt">${q.question}</div>
        <div class="options-grid">${optionsHTML}</div>
      `;

      // Listeners
      container.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          // Toggle styling
          container.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          
          this.selectedOptionIdx = parseInt(btn.getAttribute('data-index'));
          if (checkBtn) checkBtn.disabled = false;
        });
      });

    } else if (q.type === 'match-pairs') {
      // Shuffle terms and matches separately
      const terms = q.pairs.map((p, i) => ({ val: p.term, idx: i })).sort(() => Math.random() - 0.5);
      const matches = q.pairs.map((p, i) => ({ val: p.match, idx: i })).sort(() => Math.random() - 0.5);

      const termsHTML = terms.map(t => `
        <button class="option-btn match-item" data-side="left" data-index="${t.idx}">
          <span>${t.val}</span>
        </button>
      `).join('');

      const matchesHTML = matches.map(m => `
        <button class="option-btn match-item" data-side="right" data-index="${m.idx}">
          <span>${m.val}</span>
        </button>
      `).join('');

      container.innerHTML = `
        ${tipBubble}
        <div class="quiz-prompt">${q.question}</div>
        <div class="match-pairs-container">
          <div class="match-column" id="terms-column">${termsHTML}</div>
          <div class="match-column" id="matches-column">${matchesHTML}</div>
        </div>
      `;

      // Click logic
      container.querySelectorAll('.match-item').forEach(btn => {
        btn.addEventListener('click', () => this.handleMatchClick(btn, checkBtn));
      });

    } else if (q.type === 'fill-blank') {
      this.blankAnswers = new Array(q.blanks.length).fill(null);

      // Render sentence with gaps
      let sentenceHTML = q.sentence;
      q.blanks.forEach((_, i) => {
        sentenceHTML = sentenceHTML.replace('_', `<span class="sentence-blank" id="blank-${i}">____</span>`);
      });

      // Render choice buttons below
      const choicesHTML = q.options.map(opt => `
        <button class="option-btn blank-choice-btn" data-value="${opt}">
          <span>${opt}</span>
        </button>
      `).join('');

      container.innerHTML = `
        ${tipBubble}
        <div class="quiz-prompt">${q.question}</div>
        <div class="blank-sentence">${sentenceHTML}</div>
        <div class="options-grid" style="flex-direction:row; flex-wrap:wrap; gap:10px;">${choicesHTML}</div>
      `;

      // Select handler
      const choiceButtons = container.querySelectorAll('.blank-choice-btn');
      choiceButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-value');
          
          // Find first empty blank slot
          const nextEmptyIdx = this.blankAnswers.indexOf(null);
          if (nextEmptyIdx !== -1) {
            this.blankAnswers[nextEmptyIdx] = val;
            
            // Render on blank spot
            const blankEl = document.getElementById(`blank-${nextEmptyIdx}`);
            if (blankEl) {
              blankEl.innerText = val;
              blankEl.style.borderBottom = 'none';
            }

            // Disable this choice card
            btn.style.opacity = '0.3';
            btn.style.pointerEvents = 'none';

            // Check if all slots filled
            if (!this.blankAnswers.includes(null)) {
              if (checkBtn) checkBtn.disabled = false;
            }
          }
        });
      });
    }
  }

  handleMatchClick(btn, checkBtn) {
    if (btn.classList.contains('correct-match')) return;

    const side = btn.getAttribute('data-side');
    const index = parseInt(btn.getAttribute('data-index'));
    const value = btn.querySelector('span').innerText;

    // Reset previous selection on the same side
    const column = btn.parentElement;
    column.querySelectorAll('.match-item').forEach(b => b.classList.remove('selected'));

    if (this.firstMatchSelected) {
      const prev = this.firstMatchSelected;
      
      // If same side click, just swap selection
      if (prev.side === side) {
        btn.classList.add('selected');
        this.firstMatchSelected = { value, side, index, element: btn };
        return;
      }

      // Check match
      if (prev.index === index) {
        // CORRECT MATCH
        btn.classList.add('correct-match');
        prev.element.classList.add('correct-match');
        prev.element.classList.remove('selected');
        soundEffects.playCorrect();

        this.matchedPairsCount++;
        this.firstMatchSelected = null;

        // Check if all pairs matched
        const targetPairs = this.lessonQuestions[this.currentQuestionIdx].pairs.length;
        if (this.matchedPairsCount === targetPairs) {
          if (checkBtn) {
            checkBtn.disabled = false;
            checkBtn.click(); // Autoclick check for match pairs!
          }
        }
      } else {
        // INCORRECT MATCH
        btn.classList.add('incorrect-match');
        prev.element.classList.add('incorrect-match');
        prev.element.classList.remove('selected');
        soundEffects.playIncorrect();

        setTimeout(() => {
          btn.classList.remove('incorrect-match');
          prev.element.classList.remove('incorrect-match');
        }, 600);

        this.firstMatchSelected = null;
      }
    } else {
      btn.classList.add('selected');
      this.firstMatchSelected = { value, side, index, element: btn };
    }
  }

  handleLessonAction() {
    const checkBtn = document.getElementById('check-btn');
    if (!checkBtn) return;

    if (checkBtn.innerText === 'CHECK') {
      this.evaluateAnswer();
    } else if (checkBtn.innerText === 'CONTINUE') {
      this.advanceQuestion();
    }
  }

  evaluateAnswer() {
    this.checkedAnswer = true;
    if (this.hintTimeout) clearTimeout(this.hintTimeout);

    const q = this.lessonQuestions[this.currentQuestionIdx];
    const banner = document.getElementById('result-banner');
    const bannerTitle = document.getElementById('banner-title');
    const bannerDesc = document.getElementById('banner-desc');
    const checkBtn = document.getElementById('check-btn');
    const mascotImg = document.getElementById('lesson-mascot-img');
    
    let isCorrect = false;
    let correctAnswerText = '';

    if (q.type === 'multiple-choice') {
      isCorrect = this.selectedOptionIdx === q.answer;
      correctAnswerText = q.options[q.answer];
      
      // Highlight answer cards
      const optionsList = document.querySelectorAll('.option-btn');
      optionsList.forEach((btn, idx) => {
        if (idx === q.answer) {
          btn.style.borderColor = '#10b981';
          btn.style.backgroundColor = '#ecfdf5';
        } else if (idx === this.selectedOptionIdx && !isCorrect) {
          btn.style.borderColor = '#ef4444';
          btn.style.backgroundColor = '#fef2f2';
        }
        btn.style.pointerEvents = 'none'; // Lock interactions
      });

    } else if (q.type === 'match-pairs') {
      isCorrect = true; // Match pairs handles individual correctness immediately, so clicking check is always success
      correctAnswerText = '';

    } else if (q.type === 'fill-blank') {
      isCorrect = true;
      q.blanks.forEach((b, idx) => {
        if (this.blankAnswers[idx] !== b) {
          isCorrect = false;
        }
      });
      correctAnswerText = q.blanks.join(', ');
    }

    if (isCorrect) {
      soundEffects.playCorrect();
      if (banner) {
        banner.className = 'result-banner active correct';
      }
      if (bannerTitle) bannerTitle.innerText = 'Amazing Job!';
      if (bannerDesc) bannerDesc.innerText = q.explanation || 'You got it correct!';
      if (mascotImg) mascotImg.src = this.getMascotImage('cheering');

    } else {
      soundEffects.playIncorrect();
      this.lessonErrorsCount++;
      
      // Deduct heart
      this.lessonHearts--;
      const heartCountEl = document.getElementById('lesson-heart-count');
      if (heartCountEl) heartCountEl.innerText = this.lessonHearts;
      
      stateManager.deductHeart(); // sync with localStorage state

      if (banner) {
        banner.className = 'result-banner active incorrect';
      }
      if (bannerTitle) bannerTitle.innerText = 'Correct Answer:';
      if (bannerDesc) bannerDesc.innerText = correctAnswerText ? `"${correctAnswerText}"` : 'Whoops, not quite!';
      if (mascotImg) mascotImg.src = this.getMascotImage('worried');

      // Trigger Lumio's hint speech bubble immediately on error
      if (q.hint) {
        this.showMascotHint(q.hint);
      }

      // Check if user has failed the lesson
      if (this.lessonHearts <= 0) {
        setTimeout(() => {
          this.endLessonFailed();
        }, 1500);
        return;
      }
    }

    if (checkBtn) {
      checkBtn.innerText = 'CONTINUE';
    }
  }

  advanceQuestion() {
    this.currentQuestionIdx++;
    if (this.currentQuestionIdx < this.lessonQuestions.length) {
      this.renderQuestion();
    } else {
      this.endLessonSuccess();
    }
  }

  endLessonSuccess() {
    if (this.hintTimeout) clearTimeout(this.hintTimeout);
    soundEffects.playSuccess();
    
    const courseId = stateManager.state.activeCourse;
    stateManager.setLastLessonErrors(courseId, this.lessonErrorsCount);
    stateManager.adjustSkill(courseId, this.lessonErrorsCount === 0);

    // Reward XP + Gems (Hard Mode gives +5 XP bonus!)
    const xpReward = 15 + (this.isHardMode ? 5 : 0);
    stateManager.addXP(xpReward);
    stateManager.addGems(5);
    stateManager.completeLesson(courseId, this.currentLesson.id);

    // Render completion UI
    const container = document.getElementById('quiz-box');
    const banner = document.getElementById('result-banner');
    if (banner) banner.className = 'result-banner';

    const checkBtn = document.getElementById('check-btn');
    if (checkBtn) {
      checkBtn.innerText = 'FINISHED';
      checkBtn.disabled = false;
      checkBtn.onclick = () => {
        checkBtn.onclick = () => this.handleLessonAction(); // Restore
        this.quitLesson();
      };
    }

    const progressBar = document.getElementById('lesson-progress-bar');
    if (progressBar) progressBar.style.width = '100%';

    const mascotImg = this.getMascotImage('cheering');
    const hardModeCongrats = this.isHardMode 
      ? '<div style="color:#d97706; font-weight:800; font-size: 15px; margin-top:8px;"><i class="fa-solid fa-bolt"></i> Hard Mode Complete! (+5 XP Bonus Awarded)</div>'
      : '';
    
    if (container) {
      container.innerHTML = `
        <div class="lesson-mascot-panel" style="flex-direction:column; text-align:center; gap:20px;">
          <div class="mascot-image-wrapper" style="width:160px; height:160px;">
            <img class="mascot-img excited" src="${mascotImg}" alt="Lumio Cheering">
          </div>
          <div class="quiz-prompt" style="font-size:32px; color:var(--color-primary);">Lesson Completed!</div>
          <div class="speech-bubble" style="max-width:100%; border-color:var(--color-primary);">
            <div class="speech-text" style="font-size:18px;">
              Phenomenal! You earned <strong>+${xpReward} XP</strong> and <strong>+5 Gems</strong>. Lumio is super proud of you!
              ${hardModeCongrats}
            </div>
          </div>
        </div>
      `;
    }
  }

  endLessonFailed() {
    if (this.hintTimeout) clearTimeout(this.hintTimeout);
    
    const courseId = stateManager.state.activeCourse;
    stateManager.setLastLessonErrors(courseId, 5); // Fail counts as 5 errors (no Hard Mode)
    stateManager.adjustSkill(courseId, false);

    const container = document.getElementById('quiz-box');
    const banner = document.getElementById('result-banner');
    if (banner) banner.className = 'result-banner';

    const checkBtn = document.getElementById('check-btn');
    if (checkBtn) {
      checkBtn.innerText = 'CLOSE';
      checkBtn.disabled = false;
      checkBtn.onclick = () => {
        checkBtn.onclick = () => this.handleLessonAction(); // Restore
        this.quitLesson();
      };
    }

    const mascotImg = this.getMascotImage('worried');

    if (container) {
      container.innerHTML = `
        <div class="lesson-mascot-panel" style="flex-direction:column; text-align:center; gap:20px;">
          <div class="mascot-image-wrapper" style="width:160px; height:160px;">
            <img class="mascot-img crying" src="${mascotImg}" alt="Lumio Worried">
          </div>
          <div class="quiz-prompt" style="font-size:32px; color:var(--color-secondary);">Out of Hearts!</div>
          <div class="speech-bubble" style="max-width:100%; border-color:var(--color-secondary);">
            <div class="speech-text" style="font-size:18px;">
              Don't worry, mistakes help us learn! Visit the Shop to refill your hearts so we can try again.
            </div>
          </div>
        </div>
      `;
    }
  }
}

const app = new AppController();
window.app = app; // expose globally

// Initial loading
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
export default app;
