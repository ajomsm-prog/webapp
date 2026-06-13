const DEFAULT_STATE = {
  activeCourse: 'ai',
  activeCostume: 'standard',
  unlockedCostumes: ['standard'],
  xp: 0,
  gems: 50,
  hearts: 5,
  streak: 3,
  completedLessons: {}, // format: { 'course_id': ['lesson_id_1', 'lesson_id_2'] }
  lastActiveDate: null,
  leaderboardOffset: 0,
  courseSkills: {
    ai: 1.0,
    finance: 1.0,
    cooking: 1.0,
    french: 1.0,
    leadership: 1.0,
    data_science: 1.0
  },
  lastLessonErrors: {} // format: { 'course_id': errorCount }
};

class StateManager {
  constructor() {
    this.key = 'lumio_user_state';
    this.state = this.load();
    this.initStreak();
  }

  load() {
    const data = localStorage.getItem(this.key);
    if (!data) {
      const state = { ...DEFAULT_STATE, lastActiveDate: new Date().toDateString() };
      this.save(state);
      return state;
    }
    try {
      const parsed = JSON.parse(data);
      // Merge keys to ensure nested objects are populated properly
      const merged = { ...DEFAULT_STATE, ...parsed };
      merged.courseSkills = { ...DEFAULT_STATE.courseSkills, ...(parsed.courseSkills || {}) };
      merged.lastLessonErrors = { ...DEFAULT_STATE.lastLessonErrors, ...(parsed.lastLessonErrors || {}) };
      return merged;
    } catch (e) {
      console.error('Failed to parse user state', e);
      return { ...DEFAULT_STATE };
    }
  }

  save(state = this.state) {
    this.state = state;
    localStorage.setItem(this.key, JSON.stringify(state));
  }

  initStreak() {
    const today = new Date().toDateString();
    if (!this.state.lastActiveDate) {
      this.state.lastActiveDate = today;
      this.state.streak = 1;
      this.save();
      return;
    }

    const lastDate = new Date(this.state.lastActiveDate);
    const currDate = new Date(today);
    const diffTime = Math.abs(currDate - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      this.state.lastActiveDate = today;
      this.save();
    } else if (diffDays > 1) {
      this.state.streak = 0;
      this.state.lastActiveDate = today;
      this.save();
    }
  }

  addXP(amount) {
    this.state.xp += amount;
    this.state.leaderboardOffset += amount;
    this.save();
    this.dispatchEvent('xpChanged', this.state.xp);
  }

  addGems(amount) {
    this.state.gems += amount;
    this.save();
    this.dispatchEvent('gemsChanged', this.state.gems);
  }

  deductHeart() {
    if (this.state.hearts > 0) {
      this.state.hearts--;
      this.save();
      this.dispatchEvent('heartsChanged', this.state.hearts);
      return true;
    }
    return false;
  }

  refillHearts(cost = 10) {
    if (this.state.gems >= cost) {
      this.state.gems -= cost;
      this.state.hearts = 5;
      this.save();
      this.dispatchEvent('gemsChanged', this.state.gems);
      this.dispatchEvent('heartsChanged', this.state.hearts);
      return { success: true };
    }
    return { success: false, message: 'Not enough gems!' };
  }

  buyCostume(costumeId, cost) {
    if (this.state.unlockedCostumes.includes(costumeId)) {
      return { success: false, message: 'Already unlocked!' };
    }
    if (this.state.gems >= cost) {
      this.state.gems -= cost;
      this.state.unlockedCostumes.push(costumeId);
      this.save();
      this.dispatchEvent('gemsChanged', this.state.gems);
      this.dispatchEvent('costumesChanged', this.state.unlockedCostumes);
      return { success: true };
    }
    return { success: false, message: 'Not enough gems!' };
  }

  equipCostume(costumeId) {
    if (this.state.unlockedCostumes.includes(costumeId)) {
      this.state.activeCostume = costumeId;
      this.save();
      this.dispatchEvent('costumeEquipped', costumeId);
      return { success: true };
    }
    return { success: false, message: 'You do not own this costume.' };
  }

  adjustSkill(courseId, isCorrect) {
    if (!this.state.courseSkills) {
      this.state.courseSkills = { ...DEFAULT_STATE.courseSkills };
    }
    if (this.state.courseSkills[courseId] === undefined) {
      this.state.courseSkills[courseId] = 1.0;
    }
    
    if (isCorrect) {
      // Complete lesson correctly: increase skill slightly (max 3.0)
      this.state.courseSkills[courseId] = Math.min(3.0, parseFloat((this.state.courseSkills[courseId] + 0.1).toFixed(2)));
    } else {
      // Failed or struggled: decrease skill slightly (min 0.5)
      this.state.courseSkills[courseId] = Math.max(0.5, parseFloat((this.state.courseSkills[courseId] - 0.15).toFixed(2)));
    }
    this.save();
    this.dispatchEvent('skillChanged', { courseId, skill: this.state.courseSkills[courseId] });
  }

  setLastLessonErrors(courseId, errors) {
    if (!this.state.lastLessonErrors) {
      this.state.lastLessonErrors = {};
    }
    this.state.lastLessonErrors[courseId] = errors;
    this.save();
    this.dispatchEvent('lastLessonErrorsChanged', { courseId, errors });
  }

  completeLesson(courseId, lessonId) {
    if (!this.state.completedLessons[courseId]) {
      this.state.completedLessons[courseId] = [];
    }
    if (!this.state.completedLessons[courseId].includes(lessonId)) {
      this.state.completedLessons[courseId].push(lessonId);
      
      const today = new Date().toDateString();
      if (this.state.lastActiveDate !== today) {
        this.state.streak++;
        this.state.lastActiveDate = today;
      } else if (this.state.streak === 0) {
        this.state.streak = 1;
      }
      this.save();
      this.dispatchEvent('lessonCompleted', { courseId, lessonId });
      this.dispatchEvent('streakChanged', this.state.streak);
    }
  }

  changeCourse(courseId) {
    this.state.activeCourse = courseId;
    this.save();
    this.dispatchEvent('courseChanged', courseId);
  }

  resetAll() {
    this.state = { ...DEFAULT_STATE, lastActiveDate: new Date().toDateString() };
    this.save();
    window.location.reload();
  }

  dispatchEvent(name, detail) {
    const event = new CustomEvent(name, { detail });
    window.dispatchEvent(event);
  }
}

export const stateManager = new StateManager();
window.stateManager = stateManager;
