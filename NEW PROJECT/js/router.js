class Router {
  constructor() {
    this.routes = {
      learn: 'learn-view',
      leaderboard: 'leaderboard-view',
      achievements: 'achievements-view',
      shop: 'shop-view'
    };
    
    this.currentHash = 'learn';
    
    // Bind hash change listener
    window.addEventListener('hashchange', () => this.handleHashChange());
  }

  init() {
    // Navigate to initial hash or default to learn
    const hash = window.location.hash.replace('#', '');
    if (this.routes[hash]) {
      this.navigate(hash);
    } else {
      this.navigate('learn');
    }
  }

  navigate(routeName) {
    if (!this.routes[routeName]) return;

    this.currentHash = routeName;
    window.location.hash = `#${routeName}`;

    // Update active views
    Object.keys(this.routes).forEach(key => {
      const viewId = this.routes[key];
      const viewEl = document.getElementById(viewId);
      if (viewEl) {
        if (key === routeName) {
          viewEl.classList.add('active');
        } else {
          viewEl.classList.remove('active');
        }
      }
    });

    // Update active nav items
    document.querySelectorAll('.nav-item').forEach(item => {
      const link = item.querySelector('a');
      if (link) {
        const linkRoute = link.getAttribute('data-route');
        if (linkRoute === routeName) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      }
    });

    // Fire view changed event for lazy loading or updates
    const event = new CustomEvent('viewChanged', { detail: routeName });
    window.dispatchEvent(event);
  }

  handleHashChange() {
    const hash = window.location.hash.replace('#', '');
    if (this.routes[hash] && hash !== this.currentHash) {
      this.navigate(hash);
    }
  }
}

export const router = new Router();
window.router = router;
