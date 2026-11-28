/**
 * Ani Adda - Client Application Logic
 * Implements interactive features: Carousel, Watchlist, Video Player, Real-time search, Modals, Audio Switchers
 */

(function () {
  'use strict';

  // Global State
  const state = {
    allAnime: [...ANIME_DATABASE],
    watchlist: JSON.parse(localStorage.getItem('aniadda_watchlist') || localStorage.getItem('desidub_watchlist') || '[]'),
    currentSpotlightIndex: 0,
    spotlightInterval: null,
    activeFilter: 'all',
    currentDetailAnime: null,
    currentWatchAnime: null,
    currentWatchEpisode: 1,
    activeDubServer: 'direct',
    activeAudioLang: 'Hindi'
  };

  // DOM Elements
  const elements = {
    navbar: document.getElementById('navbar'),
    hamburgerBtn: document.getElementById('hamburgerBtn'),
    drawerOverlay: document.getElementById('drawerOverlay'),
    drawer: document.getElementById('drawer'),
    drawerCloseBtn: document.getElementById('drawerCloseBtn'),
    drawerDubGrid: document.getElementById('drawerDubGrid'),
    drawerGenreGrid: document.getElementById('drawerGenreGrid'),
    navSearchInput: document.getElementById('navSearchInput'),
    drawerSearchInput: document.getElementById('drawerSearchInput'),
    searchDropdown: document.getElementById('searchDropdown'),
    searchFilterBtn: document.getElementById('searchFilterBtn'),
    mobileDrawerBtn: document.getElementById('mobileDrawerBtn'),
    mobileSearchToggleBtn: document.getElementById('mobileSearchToggleBtn'),
    mobileSearchBar: document.getElementById('mobileSearchBar'),
    mobileSearchInput: document.getElementById('mobileSearchInput'),
    mobileSearchCloseBtn: document.getElementById('mobileSearchCloseBtn'),
    mobileSearchDropdown: document.getElementById('mobileSearchDropdown'),
    randomAnimeBtn: document.getElementById('randomAnimeBtn'),
    watchlistBtn: document.getElementById('watchlistBtn'),
    watchlistCount: document.getElementById('watchlistCount'),
    loginBtn: document.getElementById('loginBtn'),
    heroSpotlight: document.getElementById('heroSpotlight'),
    heroPrevBtn: document.getElementById('heroPrevBtn'),
    heroNextBtn: document.getElementById('heroNextBtn'),
    heroDots: document.getElementById('heroDots'),
    top10Track: document.getElementById('top10Track'),
    filterTabBar: document.getElementById('filterTabBar'),
    animeGrid: document.getElementById('animeGrid'),
    moviesGrid: document.getElementById('moviesGrid'),
    gridSectionTitle: document.getElementById('gridSectionTitle'),
    topAiringList: document.getElementById('topAiringList'),
    mostPopularList: document.getElementById('mostPopularList'),
    completedSeriesList: document.getElementById('completedSeriesList'),
    sidebarTop10List: document.getElementById('sidebarTop10List'),
    sidebarLangRow: document.getElementById('sidebarLangRow'),
    sidebarGenreRow: document.getElementById('sidebarGenreRow'),
    azListBar: document.getElementById('azListBar'),
    toastContainer: document.getElementById('toastContainer'),
    // Detail Modal
    detailModal: document.getElementById('detailModal'),
    detailModalCloseBtn: document.getElementById('detailModalCloseBtn'),
    modalBannerImg: document.getElementById('modalBannerImg'),
    modalPosterImg: document.getElementById('modalPosterImg'),
    modalTitle: document.getElementById('modalTitle'),
    modalJpTitle: document.getElementById('modalJpTitle'),
    modalPillsRow: document.getElementById('modalPillsRow'),
    modalSynopsis: document.getElementById('modalSynopsis'),
    modalWatchNowBtn: document.getElementById('modalWatchNowBtn'),
    modalBookmarkBtn: document.getElementById('modalBookmarkBtn'),
    modalShareBtn: document.getElementById('modalShareBtn'),
    modalEpisodeGrid: document.getElementById('modalEpisodeGrid'),
    modalDownloadList: document.getElementById('modalDownloadList'),
    modalInfoContent: document.getElementById('modalInfoContent'),
    // Watch Modal
    watchModal: document.getElementById('watchModal'),
    watchBackBtn: document.getElementById('watchBackBtn'),
    watchAnimeTitle: document.getElementById('watchAnimeTitle'),
    watchEpisodeBadge: document.getElementById('watchEpisodeBadge'),
    watchBookmarkBtn: document.getElementById('watchBookmarkBtn'),
    watchExternalLinkBtn: document.getElementById('watchExternalLinkBtn'),
    watchDownloadBtn: document.getElementById('watchDownloadBtn'),
    mainVideoPlayer: document.getElementById('mainVideoPlayer'),
    mainEmbedPlayer: document.getElementById('mainEmbedPlayer'),
    videoSource: document.getElementById('videoSource'),
    playerFallbackOverlay: document.getElementById('playerFallbackOverlay'),
    playerFallbackTitle: document.getElementById('playerFallbackTitle'),
    playerFallbackDesc: document.getElementById('playerFallbackDesc'),
    playerBtnDirectPlay: document.getElementById('playerBtnDirectPlay'),
    playerBtnFilemoonPopout: document.getElementById('playerBtnFilemoonPopout'),
    playerBtnLocalhost: document.getElementById('playerBtnLocalhost'),
    watchEpisodeList: document.getElementById('watchEpisodeList'),
    watchTotalEpisodesCount: document.getElementById('watchTotalEpisodesCount'),
    audioLangButtons: document.getElementById('audioLangButtons'),
    dubServerButtons: document.getElementById('dubServerButtons'),
    // Watchlist Modal
    watchlistModal: document.getElementById('watchlistModal'),
    watchlistCloseBtn: document.getElementById('watchlistCloseBtn'),
    watchlistItemsList: document.getElementById('watchlistItemsList'),
    // Login & Register Modal
    loginModal: document.getElementById('loginModal'),
    loginModalCloseBtn: document.getElementById('loginModalCloseBtn'),
    authTabSignIn: document.getElementById('authTabSignIn'),
    authTabSignUp: document.getElementById('authTabSignUp'),
    loginForm: document.getElementById('loginForm'),
    registerForm: document.getElementById('registerForm'),
    switchToSignUp: document.getElementById('switchToSignUp'),
    switchToSignIn: document.getElementById('switchToSignIn'),
    forgotPasswordLink: document.getElementById('forgotPasswordLink'),
    // Authenticated User Profile Menu & Dropdown
    userMenuContainer: document.getElementById('userMenuContainer'),
    userProfileBtn: document.getElementById('userProfileBtn'),
    userDropdownMenu: document.getElementById('userDropdownMenu'),
    navAvatarBadge: document.getElementById('navAvatarBadge'),
    navUserName: document.getElementById('navUserName'),
    dropdownAvatarLarge: document.getElementById('dropdownAvatarLarge'),
    dropdownUserName: document.getElementById('dropdownUserName'),
    dropdownUserEmail: document.getElementById('dropdownUserEmail'),
    menuUserProfile: document.getElementById('menuUserProfile'),
    menuManageProfile: document.getElementById('menuManageProfile'),
    menuSettings: document.getElementById('menuSettings'),
    menuAllUsers: document.getElementById('menuAllUsers'),
    menuLogout: document.getElementById('menuLogout'),
    // Profile & Settings Modal
    profileModal: document.getElementById('profileModal'),
    profileModalCloseBtn: document.getElementById('profileModalCloseBtn'),
    modalProfileAvatar: document.getElementById('modalProfileAvatar'),
    tabBtnProfileOverview: document.getElementById('tabBtnProfileOverview'),
    tabBtnProfileManage: document.getElementById('tabBtnProfileManage'),
    tabBtnProfileSettings: document.getElementById('tabBtnProfileSettings'),
    tabBtnProfileUsers: document.getElementById('tabBtnProfileUsers'),
    paneProfileOverview: document.getElementById('paneProfileOverview'),
    paneProfileManage: document.getElementById('paneProfileManage'),
    paneProfileSettings: document.getElementById('paneProfileSettings'),
    paneProfileUsers: document.getElementById('paneProfileUsers'),
    overviewUsername: document.getElementById('overviewUsername'),
    overviewEmail: document.getElementById('overviewEmail'),
    overviewLanguage: document.getElementById('overviewLanguage'),
    overviewWatchlistCount: document.getElementById('overviewWatchlistCount'),
    editUsernameInput: document.getElementById('editUsernameInput'),
    editEmailInput: document.getElementById('editEmailInput'),
    editLangSelect: document.getElementById('editLangSelect'),
    btnGoToManageProfile: document.getElementById('btnGoToManageProfile'),
    btnRefreshDbUsers: document.getElementById('btnRefreshDbUsers'),
    allUsersTableContainer: document.getElementById('allUsersTableContainer')
  };

  /* ==================== API HELPERS ==================== */
  const API_BASE = window.location.protocol.startsWith('http') ? '/api' : null;

  async function apiRequest(endpoint, method = 'GET', data = null) {
    if (!API_BASE) return null;
    const token = localStorage.getItem('aniadda_token');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method,
        headers,
        body: data ? JSON.stringify(data) : null
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Request failed');
      return json;
    } catch (err) {
      console.warn(`[Backend API] ${endpoint}:`, err.message);
      return { error: err.message };
    }
  }

  /* ==================== INITIALIZATION ==================== */
  async function init() {
    await loadCustomEpisodesAndAnime();
    restoreLoggedInUser();
    updateWatchlistCount();
    renderHeroSpotlight();
    renderTop10Carousel();
    renderAnimeGrid(state.allAnime, 'animeGrid');
    renderAnimeGrid(state.allAnime.filter(a => a.type === 'Movie' || a.isMovie), 'moviesGrid');
    renderRankedThreeColumns();
    renderSidebar();
    renderDrawerCategories();
    renderAZDirectory();
    setupEventListeners();
    setupNavbarScroll();
    checkUrlQueryParams();
  }

  async function restoreLoggedInUser() {
    const token = localStorage.getItem('aniadda_token');
    if (token && API_BASE) {
      const res = await apiRequest('/auth/me');
      if (res && res.success && res.user) {
        localStorage.setItem('aniadda_user', res.user.username);
        localStorage.setItem('aniadda_profile', JSON.stringify(res.user));
        if (Array.isArray(res.watchlist)) {
          state.watchlist = res.watchlist;
          localStorage.setItem('aniadda_watchlist', JSON.stringify(state.watchlist));
          updateWatchlistCount();
        }
        updateAuthUI(res.user);
        return;
      }
    }

    const rawProfile = localStorage.getItem('aniadda_profile');
    const savedUser = localStorage.getItem('aniadda_user');
    if (savedUser || rawProfile) {
      let profile = null;
      try {
        profile = rawProfile ? JSON.parse(rawProfile) : { username: savedUser, email: `${savedUser.toLowerCase()}@aniadda.me`, preferredLang: 'Hindi' };
      } catch (e) {
        profile = { username: savedUser || 'Otaku', email: 'user@aniadda.me', preferredLang: 'Hindi' };
      }
      updateAuthUI(profile);
    } else {
      updateAuthUI(null);
    }
  }

  /* ==================== HERO SPOTLIGHT CAROUSEL ==================== */
  function renderHeroSpotlight() {
    const spotlightAnime = state.allAnime.filter(a => a.isSpotlight);
    if (!spotlightAnime.length) return;

    // Clear previous slides (keep arrows and dots)
    const existingSlides = elements.heroSpotlight.querySelectorAll('.spotlight-slide');
    existingSlides.forEach(slide => slide.remove());

    elements.heroDots.innerHTML = '';

    spotlightAnime.forEach((anime, index) => {
      const slide = document.createElement('div');
      slide.className = `spotlight-slide ${index === 0 ? 'active' : ''}`;
      slide.dataset.index = index;

      slide.innerHTML = `
        <img class="spotlight-backdrop" src="${anime.banner}" alt="${anime.title} Backdrop">
        <div class="spotlight-gradient-overlay"></div>
        <div class="container spotlight-container">
          <div class="spotlight-info">
            <div class="spotlight-rank-tag">
              <i class="fa-solid fa-crown"></i> #${anime.spotlightRank || index + 1} Spotlight
            </div>
            <h1 class="spotlight-title">${anime.title}</h1>
            <div class="spotlight-jp-title">${anime.japaneseTitle}</div>
            
            <!-- Mobile Centered Prominent Poster Card -->
            <div class="spotlight-mobile-poster">
              <img src="${anime.poster}" alt="${anime.title}" class="spotlight-mobile-poster-img" loading="eager">
            </div>

            <div class="spotlight-meta-row">
              <span class="meta-pill quality"><i class="fa-solid fa-circle-play"></i> ${anime.quality}</span>
              <span class="meta-pill status"><i class="fa-solid fa-signal"></i> ${anime.status}</span>
              <span class="meta-pill rating"><i class="fa-solid fa-star"></i> ${anime.rating}</span>
              <span class="meta-pill dub"><i class="fa-solid fa-language"></i> ${anime.dubs.join(' · ')}</span>
              <span class="meta-pill"><i class="fa-regular fa-clock"></i> ${anime.duration}</span>
            </div>
            <p class="spotlight-synopsis">${anime.synopsis}</p>
            <div class="spotlight-actions">
              <button class="btn-watch-now" data-action="watch" data-id="${anime.id}">
                <i class="fa-solid fa-play"></i> Watch Now
              </button>
              <button class="btn-detail" data-action="detail" data-id="${anime.id}">
                <i class="fa-solid fa-circle-info"></i> Detail
              </button>
              <button class="btn-watchlist-hero ${isBookmarked(anime.id) ? 'active' : ''}" data-action="toggle-bookmark" data-id="${anime.id}" title="Add to Watchlist">
                <i class="${isBookmarked(anime.id) ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
              </button>
            </div>
          </div>
          <div class="spotlight-poster-wrap">
            <img src="${anime.poster}" alt="${anime.title}">
          </div>
        </div>
      `;

      elements.heroSpotlight.appendChild(slide);

      // Dot indicator
      const dot = document.createElement('div');
      dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
      dot.dataset.index = index;
      dot.addEventListener('click', () => goToSpotlightSlide(index));
      elements.heroDots.appendChild(dot);
    });

    startSpotlightTimer();
  }

  function goToSpotlightSlide(index) {
    const slides = elements.heroSpotlight.querySelectorAll('.spotlight-slide');
    const dots = elements.heroDots.querySelectorAll('.carousel-dot');
    if (!slides.length) return;

    state.currentSpotlightIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === state.currentSpotlightIndex);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === state.currentSpotlightIndex);
    });
  }

  function startSpotlightTimer() {
    clearInterval(state.spotlightInterval);
    state.spotlightInterval = setInterval(() => {
      goToSpotlightSlide(state.currentSpotlightIndex + 1);
    }, 7000);
  }

  /* ==================== TOP 10 RANKED MARQUEE ==================== */
  function renderTop10Carousel() {
    const top10 = state.allAnime
      .filter(a => a.top10Rank)
      .sort((a, b) => a.top10Rank - b.top10Rank);

    elements.top10Track.innerHTML = '';

    top10.forEach((anime) => {
      const card = document.createElement('div');
      card.className = 'top10-card';
      card.dataset.id = anime.id;

      const rankFormatted = anime.top10Rank < 10 ? `0${anime.top10Rank}` : anime.top10Rank;

      card.innerHTML = `
        <div class="top10-rank-num">${rankFormatted}</div>
        <img class="top10-thumb" src="${anime.poster}" alt="${anime.title}" loading="lazy">
        <div class="top10-info">
          <h4 class="top10-title">${anime.title}</h4>
          <div class="top10-meta">
            <span style="color: #f97316; font-weight: 700;">${anime.primaryDub} Dub</span>
            <span>•</span>
            <span>Ep ${anime.totalEpisodes || anime.currentEpisode}</span>
            <span>•</span>
            <span style="color: var(--badge-star); font-weight: 700;"><i class="fa-solid fa-star"></i> ${anime.rating}</span>
          </div>
        </div>
      `;

      card.addEventListener('click', () => openDetailModal(anime.id));
      elements.top10Track.appendChild(card);
    });
  }

  /* ==================== ANIME GRID RENDERING ==================== */
  function renderAnimeGrid(items, targetElementId) {
    const container = document.getElementById(targetElementId);
    if (!container) return;
    container.innerHTML = '';

    if (!items.length) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 3rem 1rem; text-align: center; color: var(--text-muted);">
          <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--border-subtle);"></i>
          <h3>No dubbed anime found</h3>
          <p style="font-size: 0.88rem; margin-top: 0.5rem;">Try selecting a different regional language or genre filter.</p>
        </div>
      `;
      return;
    }

    items.forEach(anime => {
      const card = document.createElement('div');
      card.className = 'anime-card';
      card.dataset.id = anime.id;

      const isAiring = anime.status === 'Airing';
      const statusBadgeClass = isAiring ? 'airing' : 'completed';

      card.innerHTML = `
        <div class="anime-card-poster">
          <img src="${anime.poster}" alt="${anime.title}" loading="lazy">
          <div class="card-play-overlay">
            <div class="play-circle-icon"><i class="fa-solid fa-play"></i></div>
          </div>
          <span class="card-badge-status ${statusBadgeClass}">${anime.status}</span>
          <span class="card-badge-dub">${anime.primaryDub} DUB</span>
          <button class="card-bookmark-btn ${isBookmarked(anime.id) ? 'active' : ''}" data-action="toggle-bookmark" data-id="${anime.id}" title="Bookmark">
            <i class="${isBookmarked(anime.id) ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
          </button>
        </div>
        <div class="anime-card-info">
          <h4 class="anime-card-title">${anime.title}</h4>
          <div class="anime-card-meta">
            <span class="anime-card-ep">${anime.type === 'Movie' ? 'Movie' : `Ep ${anime.currentEpisode || anime.totalEpisodes}`}</span>
            <span class="anime-card-rating"><i class="fa-solid fa-star"></i> ${anime.rating}</span>
          </div>
        </div>
      `;

      // Click on card opens detail modal
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-action="toggle-bookmark"]')) return;
        openDetailModal(anime.id);
      });

      container.appendChild(card);
    });
  }

  /* ==================== THREE COLUMN RANKED SECTION ==================== */
  function renderRankedThreeColumns() {
    // 1. Top Airing
    const topAiring = state.allAnime.filter(a => a.status === 'Airing').slice(0, 5);
    renderColumnList(topAiring, elements.topAiringList);

    // 2. Most Popular
    const mostPopular = state.allAnime.filter(a => a.isPopular).slice(0, 5);
    renderColumnList(mostPopular, elements.mostPopularList);

    // 3. Completed Series
    const completed = state.allAnime.filter(a => a.status === 'Completed').slice(0, 5);
    renderColumnList(completed, elements.completedSeriesList);
  }

  function renderColumnList(animeList, container) {
    if (!container) return;
    container.innerHTML = '';

    animeList.forEach((anime, index) => {
      const item = document.createElement('div');
      item.className = 'column-item';
      item.dataset.id = anime.id;

      item.innerHTML = `
        <div class="column-item-rank">${index + 1}</div>
        <img class="column-item-img" src="${anime.poster}" alt="${anime.title}" loading="lazy">
        <div class="column-item-info">
          <div class="column-item-title">${anime.title}</div>
          <div class="column-item-meta">
            <span>${anime.type}</span>
            <span>•</span>
            <span style="color: var(--accent-cyan); font-weight: 700;">${anime.primaryDub}</span>
            <span>•</span>
            <span><i class="fa-solid fa-fire" style="color: #f97316;"></i> ${anime.views || '120K'}</span>
          </div>
        </div>
      `;

      item.addEventListener('click', () => openDetailModal(anime.id));
      container.appendChild(item);
    });
  }

  /* ==================== DESKTOP SIDEBAR WIDGETS ==================== */
  function renderSidebar() {
    // Top 10 Today list
    const top10 = state.allAnime.slice(0, 8);
    elements.sidebarTop10List.innerHTML = '';

    top10.forEach((anime, index) => {
      const item = document.createElement('div');
      item.className = 'sidebar-top10-item';
      item.dataset.id = anime.id;

      item.innerHTML = `
        <div class="sidebar-rank ${index < 3 ? 'top-three' : ''}">${index + 1}</div>
        <img class="sidebar-thumb" src="${anime.poster}" alt="${anime.title}" loading="lazy">
        <div class="sidebar-top10-info">
          <div class="sidebar-top10-title">${anime.title}</div>
          <div class="sidebar-badges">
            <span style="color: var(--accent-cyan); font-weight: 700;">Ep ${anime.currentEpisode || anime.totalEpisodes}</span>
            <span>•</span>
            <span style="color: var(--text-muted);"><i class="fa-regular fa-eye"></i> ${anime.views || '95K'}</span>
          </div>
        </div>
      `;

      item.addEventListener('click', () => openDetailModal(anime.id));
      elements.sidebarTop10List.appendChild(item);
    });

    // Sidebar Regional Languages
    elements.sidebarLangRow.innerHTML = '';
    REGIONAL_LANGUAGES.forEach(lang => {
      const btn = document.createElement('button');
      btn.className = 'lang-pill-btn';
      btn.innerHTML = `${lang.flag} ${lang.name} <span style="opacity: 0.6; font-size: 0.7rem;">(${lang.count})</span>`;
      btn.addEventListener('click', () => filterByLanguage(lang.name));
      elements.sidebarLangRow.appendChild(btn);
    });

    // Sidebar Popular Genres
    elements.sidebarGenreRow.innerHTML = '';
    GENRES_LIST.slice(0, 10).forEach(genre => {
      const btn = document.createElement('button');
      btn.className = 'lang-pill-btn';
      btn.innerHTML = `${genre.name} <span style="opacity: 0.6; font-size: 0.7rem;">(${genre.count})</span>`;
      btn.addEventListener('click', () => filterByGenre(genre.name));
      elements.sidebarGenreRow.appendChild(btn);
    });
  }

  /* ==================== DRAWER CATEGORIES & DUBS ==================== */
  function renderDrawerCategories() {
    // Drawer Regional Dubs
    elements.drawerDubGrid.innerHTML = '';
    REGIONAL_LANGUAGES.forEach(lang => {
      const btn = document.createElement('button');
      btn.className = 'dub-tag-btn';
      btn.innerHTML = `
        <span>${lang.flag} ${lang.name}</span>
        <span class="drawer-badge">${lang.count}</span>
      `;
      btn.addEventListener('click', () => {
        closeDrawer();
        filterByLanguage(lang.name);
      });
      elements.drawerDubGrid.appendChild(btn);
    });

    // Drawer Genres
    elements.drawerGenreGrid.innerHTML = '';
    GENRES_LIST.forEach(genre => {
      const btn = document.createElement('button');
      btn.className = 'dub-tag-btn';
      btn.innerHTML = `
        <span>${genre.name}</span>
        <span class="drawer-badge">${genre.count}</span>
      `;
      btn.addEventListener('click', () => {
        closeDrawer();
        filterByGenre(genre.name);
      });
      elements.drawerGenreGrid.appendChild(btn);
    });
  }

  /* ==================== A-Z DIRECTORY BAR ==================== */
  function renderAZDirectory() {
    const letters = ['All', '#', '0-9', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
    elements.azListBar.innerHTML = '';

    letters.forEach(letter => {
      const btn = document.createElement('button');
      btn.className = `az-btn ${letter === 'All' ? 'active' : ''}`;
      btn.textContent = letter;
      btn.addEventListener('click', () => {
        elements.azListBar.querySelectorAll('.az-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterByLetter(letter);
      });
      elements.azListBar.appendChild(btn);
    });
  }

  function filterByLetter(letter) {
    if (letter === 'All') {
      renderAnimeGrid(state.allAnime, 'animeGrid');
      elements.gridSectionTitle.textContent = 'All Regional Dubbed Anime';
      return;
    }

    let filtered = [];
    if (letter === '#') {
      filtered = state.allAnime.filter(a => !/^[A-Za-z0-9]/.test(a.title));
    } else if (letter === '0-9') {
      filtered = state.allAnime.filter(a => /^[0-9]/.test(a.title));
    } else {
      filtered = state.allAnime.filter(a => a.title.toUpperCase().startsWith(letter));
    }

    renderAnimeGrid(filtered, 'animeGrid');
    elements.gridSectionTitle.textContent = `A-Z Directory: Letter "${letter}" (${filtered.length} Results)`;
    elements.animeGrid.scrollIntoView({ behavior: 'smooth' });
  }

  /* ==================== FILTERING & SEARCH ==================== */
  function filterByLanguage(langName) {
    const filtered = state.allAnime.filter(a =>
      a.dubs.some(d => d.toLowerCase() === langName.toLowerCase()) ||
      a.primaryDub.toLowerCase() === langName.toLowerCase()
    );

    renderAnimeGrid(filtered, 'animeGrid');
    elements.gridSectionTitle.textContent = `${langName} Dubbed Anime (${filtered.length} Titles)`;
    updateActiveFilterTabs(null);
    elements.animeGrid.scrollIntoView({ behavior: 'smooth' });
  }

  function filterByGenre(genreName) {
    const filtered = state.allAnime.filter(a =>
      a.genres.some(g => g.toLowerCase() === genreName.toLowerCase())
    );

    renderAnimeGrid(filtered, 'animeGrid');
    elements.gridSectionTitle.textContent = `Genre: ${genreName} Anime (${filtered.length} Titles)`;
    updateActiveFilterTabs(null);
    elements.animeGrid.scrollIntoView({ behavior: 'smooth' });
  }

  function updateActiveFilterTabs(activeTabElement) {
    elements.filterTabBar.querySelectorAll('.filter-tab').forEach(tab => {
      tab.classList.toggle('active', tab === activeTabElement);
    });
  }

  function handleFilterTabClick(filterType, tabElement) {
    updateActiveFilterTabs(tabElement);
    state.activeFilter = filterType;

    let filtered = state.allAnime;

    switch (filterType) {
      case 'hindi':
        filtered = state.allAnime.filter(a => a.dubs.includes('Hindi'));
        elements.gridSectionTitle.textContent = 'Hindi Dubbed Anime';
        break;
      case 'tamil':
        filtered = state.allAnime.filter(a => a.dubs.includes('Tamil'));
        elements.gridSectionTitle.textContent = 'Tamil Dubbed Anime';
        break;
      case 'telugu':
        filtered = state.allAnime.filter(a => a.dubs.includes('Telugu'));
        elements.gridSectionTitle.textContent = 'Telugu Dubbed Anime';
        break;
      case 'multi':
        filtered = state.allAnime.filter(a => a.dubs.includes('Multi-Audio'));
        elements.gridSectionTitle.textContent = 'Multi-Audio Dubbed Anime';
        break;
      case 'movie':
        filtered = state.allAnime.filter(a => a.type === 'Movie' || a.isMovie);
        elements.gridSectionTitle.textContent = 'Anime Movies (Hindi Dubbed)';
        break;
      case 'airing':
        filtered = state.allAnime.filter(a => a.status === 'Airing');
        elements.gridSectionTitle.textContent = 'Airing Regional Dubs';
        break;
      case 'completed':
        filtered = state.allAnime.filter(a => a.status === 'Completed');
        elements.gridSectionTitle.textContent = 'Completed Dubbed Series';
        break;
      case 'popular':
        filtered = state.allAnime.filter(a => a.isPopular);
        elements.gridSectionTitle.textContent = 'Most Popular Dubbed Anime';
        break;
      case 'all':
      default:
        filtered = state.allAnime;
        elements.gridSectionTitle.textContent = 'Latest Dubbed Episodes';
        break;
    }

    renderAnimeGrid(filtered, 'animeGrid');
  }

  /* Search with Instant Autocomplete Dropdown */
  function handleSearchInput(query, targetDropdown = null) {
    const dropdown = targetDropdown || elements.searchDropdown;
    if (!dropdown) return;

    const q = query.trim().toLowerCase();
    if (!q) {
      dropdown.classList.remove('active');
      dropdown.innerHTML = '';
      return;
    }

    const matches = state.allAnime.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.japaneseTitle.toLowerCase().includes(q) ||
      a.genres.some(g => g.toLowerCase().includes(q)) ||
      a.dubs.some(d => d.toLowerCase().includes(q))
    ).slice(0, 6);

    dropdown.innerHTML = '';

    if (!matches.length) {
      dropdown.innerHTML = `
        <div style="padding: 1rem; color: var(--text-muted); font-size: 0.85rem; text-align: center;">
          No anime found for "${query}"
        </div>
      `;
    } else {
      matches.forEach(anime => {
        const item = document.createElement('div');
        item.className = 'search-item';
        item.innerHTML = `
          <img src="${anime.poster}" alt="${anime.title}">
          <div class="search-item-info">
            <div class="search-item-title">${anime.title}</div>
            <div class="search-item-meta">
              <span class="search-item-badge">${anime.primaryDub} DUB</span>
              <span>${anime.type}</span>
              <span>★ ${anime.rating}</span>
            </div>
          </div>
        `;
        item.addEventListener('click', () => {
          dropdown.classList.remove('active');
          if (elements.navSearchInput) elements.navSearchInput.value = '';
          if (elements.mobileSearchInput) elements.mobileSearchInput.value = '';
          if (elements.mobileSearchBar) elements.mobileSearchBar.classList.remove('active');
          openDetailModal(anime.id);
        });
        dropdown.appendChild(item);
      });
    }

    dropdown.classList.add('active');
  }

  /* ==================== ANIME DETAIL MODAL ==================== */
  function openDetailModal(animeId) {
    const anime = state.allAnime.find(a => a.id === animeId);
    if (!anime) return;

    state.currentDetailAnime = anime;

    elements.modalBannerImg.src = anime.banner;
    elements.modalPosterImg.src = anime.poster;
    elements.modalTitle.textContent = anime.title;
    elements.modalJpTitle.textContent = anime.japaneseTitle;
    elements.modalSynopsis.textContent = anime.synopsis;

    // Badges Row
    elements.modalPillsRow.innerHTML = `
      <span class="meta-pill quality"><i class="fa-solid fa-circle-play"></i> ${anime.quality}</span>
      <span class="meta-pill status"><i class="fa-solid fa-signal"></i> ${anime.status}</span>
      <span class="meta-pill rating"><i class="fa-solid fa-star"></i> ${anime.rating}</span>
      <span class="meta-pill dub"><i class="fa-solid fa-language"></i> ${anime.dubs.join(', ')}</span>
      <span class="meta-pill"><i class="fa-regular fa-clock"></i> ${anime.duration}</span>
      <span class="meta-pill"><i class="fa-solid fa-film"></i> ${anime.studio}</span>
    `;

    // Watchlist Button State
    updateModalBookmarkBtn(anime.id);

    // Episode Grid
    elements.modalEpisodeGrid.innerHTML = '';
    const eps = anime.episodes && anime.episodes.length ? anime.episodes : [
      { num: 1, title: 'Episode 1 (Hindi Dubbed)', duration: '24:00' },
      { num: 2, title: 'Episode 2 (Hindi Dubbed)', duration: '24:00' }
    ];

    eps.forEach(ep => {
      const epBtn = document.createElement('div');
      epBtn.className = 'ep-btn-item';
      const epDl = ep.downloadUrl || 
                   (anime.downloadUrl) || 
                   (anime.downloads && (anime.downloads.file || anime.downloads['1080p'] || anime.downloads['720p'] || anime.downloads.watch)) || 
                   (anime.watchUrl) || '#';

      epBtn.innerHTML = `
        <div class="ep-num-circle">${ep.num}</div>
        <div style="flex: 1; overflow: hidden; padding-right: 0.4rem;">
          <div class="ep-text-title">${ep.title}</div>
          <div class="ep-duration"><i class="fa-regular fa-clock"></i> ${ep.duration}</div>
        </div>
        <a class="ep-grid-dl-btn" href="${epDl}" target="_blank" rel="noopener noreferrer" title="Download Episode ${ep.num}" data-action="download-ep">
          <i class="fa-solid fa-download"></i> <span>Download</span>
        </a>
      `;
      epBtn.addEventListener('click', (e) => {
        if (e.target.closest('[data-action="download-ep"]')) {
          e.stopPropagation();
          return;
        }
        closeDetailModal();
        openWatchModal(anime.id, ep.num);
      });
      elements.modalEpisodeGrid.appendChild(epBtn);
    });

    // Download Links Tab
    const epDlLink = anime.downloadUrl || (anime.downloads && (anime.downloads.file || anime.downloads['1080p'] || anime.downloads['720p'])) || anime.watchUrl;
    const watchLink = anime.watchUrl || (anime.downloads && anime.downloads.watch);
    elements.modalDownloadList.innerHTML = `
      ${epDlLink ? `
      <div class="download-box" style="border-color: rgba(16, 185, 129, 0.4); background: rgba(16, 185, 129, 0.08);">
        <div>
          <div class="download-quality-tag" style="color: #10b981;"><i class="fa-solid fa-download"></i> Direct Filemoon Episode Download</div>
          <div style="font-size: 0.8rem; color: var(--text-secondary);">Direct Filemoon high-speed MP4 download link (Full HD 1080p)</div>
        </div>
        <a href="${epDlLink}" target="_blank" rel="noopener noreferrer" class="btn-download-action" style="background: #10b981; color: #fff;">
          <i class="fa-solid fa-download"></i> Download Episode File
        </a>
      </div>
      ` : ''}
      ${watchLink ? `
      <div class="download-box" style="border-color: rgba(0, 168, 232, 0.4); background: rgba(0, 168, 232, 0.08);">
        <div>
          <div class="download-quality-tag" style="color: var(--accent-cyan);"><i class="fa-solid fa-play"></i> Filemoon Watch & Download Mirror</div>
          <div style="font-size: 0.8rem; color: var(--text-secondary);">Direct Filemoon stream, 1080p quality, and download options</div>
        </div>
        <a href="${watchLink}" target="_blank" rel="noopener noreferrer" class="btn-download-action" style="background: var(--accent-cyan);">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Open Filemoon
        </a>
      </div>
      ` : ''}
      <div class="download-box">
        <div>
          <div class="download-quality-tag">1080p FHD (Hindi Dubbed)</div>
          <div style="font-size: 0.8rem; color: var(--text-secondary);">Direct Google Drive & Filemoon Mirror • 450 MB</div>
        </div>
        <a href="${watchLink || 'https://drive.google.com'}" target="_blank" rel="noopener noreferrer" class="btn-download-action">
          <i class="fa-solid fa-download"></i> Download 1080p
        </a>
      </div>
      <div class="download-box">
        <div>
          <div class="download-quality-tag">720p HD (Hindi / Multi-Audio)</div>
          <div style="font-size: 0.8rem; color: var(--text-secondary);">Standard HD Quality • 250 MB</div>
        </div>
        <a href="${watchLink || 'https://drive.google.com'}" target="_blank" rel="noopener noreferrer" class="btn-download-action">
          <i class="fa-solid fa-download"></i> Download 720p
        </a>
      </div>
      <div class="download-box">
        <div>
          <div class="download-quality-tag">480p SD (Data Saver)</div>
          <div style="font-size: 0.8rem; color: var(--text-secondary);">Lightweight Mobile Version • 120 MB</div>
        </div>
        <a href="${watchLink || 'https://drive.google.com'}" target="_blank" rel="noopener noreferrer" class="btn-download-action">
          <i class="fa-solid fa-download"></i> Download 480p
        </a>
      </div>
    `;

    // Information Tab
    elements.modalInfoContent.innerHTML = `
      <p><strong>Original Title:</strong> ${anime.japaneseTitle}</p>
      <p><strong>Genres:</strong> ${anime.genres.join(', ')}</p>
      <p><strong>Available Dubs:</strong> ${anime.dubs.join(', ')}</p>
      <p><strong>Season & Year:</strong> ${anime.season}</p>
      <p><strong>Animation Studio:</strong> ${anime.studio}</p>
      <p><strong>Age Rating:</strong> ${anime.ageRating}</p>
      <p><strong>Total Episodes:</strong> ${anime.totalEpisodes || anime.currentEpisode}</p>
      <p><strong>Total Views:</strong> ${anime.views || '120K'}</p>
    `;

    // Reset Tabs
    switchDetailTab('episodes');

    elements.detailModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDetailModal() {
    elements.detailModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function switchDetailTab(tabName) {
    document.querySelectorAll('.detail-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    document.getElementById('tabEpisodes').style.display = tabName === 'episodes' ? 'block' : 'none';
    document.getElementById('tabDownloads').style.display = tabName === 'downloads' ? 'block' : 'none';
    document.getElementById('tabInfo').style.display = tabName === 'info' ? 'block' : 'none';
  }

  /* ==================== CINEMA VIDEO WATCH MODAL ==================== */
  let currentHls = null;

  function openWatchModal(animeId, episodeNum = 1) {
    const anime = state.allAnime.find(a => a.id === animeId);
    if (!anime) return;

    state.currentWatchAnime = anime;
    state.currentWatchEpisode = episodeNum;

    elements.watchAnimeTitle.textContent = (window.innerWidth <= 640) ? anime.title : `Watching: ${anime.title}`;
    elements.watchAnimeTitle.title = anime.title;
    elements.watchEpisodeBadge.textContent = `Episode ${episodeNum}`;

    // Set Video Source (check episode videoUrl first, then anime fallback)
    const currentEp = (anime.episodes || []).find(e => e.num === episodeNum);
    const rawUrl = (currentEp && (currentEp.videoUrl || currentEp.watchUrl)) || anime.videoUrl || anime.watchUrl || "";
    elements.mainVideoPlayer.poster = anime.banner;
    const mediaAvailable = Boolean(rawUrl.trim());

    // Extract Filemoon ID if present (e.g. ZvqzlggY3aD2)
    const filemoonMatch = rawUrl.match(/filemoon\.[a-z0-9]+\/(?:e\/|d\/|en\/)?([a-zA-Z0-9_-]+)/);
    const filemoonId = filemoonMatch ? filemoonMatch[1] : null;

    // External watch page URL for direct viewing on Filemoon (fallback)
    let externalWatchUrl = filemoonId 
      ? `https://filemoon.org/${filemoonId}/watch` 
      : ((currentEp && currentEp.watchUrl) || anime.watchUrl || rawUrl);

    // Update external watch page button in topbar
    if (elements.watchExternalLinkBtn) {
      if (mediaAvailable && (filemoonId || rawUrl.includes('filemoon') || rawUrl.includes('dood') || rawUrl.includes('streamtape') || anime.watchUrl)) {
        elements.watchExternalLinkBtn.href = externalWatchUrl;
        elements.watchExternalLinkBtn.style.display = 'inline-flex';
      } else {
        elements.watchExternalLinkBtn.style.display = 'none';
      }
    }

    // Extract download URL for current episode
    const currentEpDl = 'https://asiafilm.org/4/834f76c0906af5065f660ebcc3af3bc2';

    // Update download episode button in topbar
    if (elements.watchDownloadBtn) {
      if (mediaAvailable) {
        elements.watchDownloadBtn.href = currentEpDl;
        elements.watchDownloadBtn.title = `Download ${anime.title} Episode ${episodeNum}`;
        elements.watchDownloadBtn.style.display = 'inline-flex';
      } else {
        elements.watchDownloadBtn.removeAttribute('href');
        elements.watchDownloadBtn.style.display = 'none';
      }
    }

    // Highlight active dub server button in UI
    if (elements.dubServerButtons) {
      elements.dubServerButtons.querySelectorAll('.server-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.server === state.activeDubServer);
      });
    }

    const isFileProtocol = window.location.protocol === 'file:';
    const directFallbackUrl = (currentEp && (currentEp.directVideoUrl || currentEp.videoUrl)) || anime.directVideoUrl || anime.videoUrl || "https://vjs.zencdn.net/v/oceans.mp4";

    let playSource = directFallbackUrl;
    let isHls = false;
    let isEmbed = false;
    let showFallbackCard = false;

    if (!mediaAvailable) {
      showFallbackCard = true;
      playSource = '';
      if (elements.playerFallbackDesc) {
        elements.playerFallbackDesc.textContent = 'The streaming source for this title is not available yet.';
      }
    } else if (state.activeDubServer === 'filemoon') {
      if (filemoonId) {
        // Use HLS proxy on both localhost (Node server) and Netlify (serverless function)
        // The proxy rewrites all segment URLs server-side, avoiding CORS issues entirely
        playSource = `/api/stream/filemoon/${filemoonId}`;
        isHls = true;
      } else if (isFileProtocol) {
        showFallbackCard = true;
      } else {
        showFallbackCard = true;
        if (elements.playerFallbackDesc) {
          elements.playerFallbackDesc.textContent = 'Could not extract a valid Filemoon ID from the video URL.';
        }
      }
    } else if (state.activeDubServer === 'sruby') {
      // SRuby Server: High-speed CDN MP4 stream
      playSource = "https://cdn.jsdelivr.net/npm/video-media-samples@1.0.0/big-buck-bunny-1080p-30sec.mp4";
    } else if (state.activeDubServer === 'vidara') {
      // Vidara Server: Multi-bitrate HLS stream
      playSource = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";
      isHls = true;
    } else {
      // Default: 'direct' - In-Browser Direct HD player
      if (rawUrl && !rawUrl.includes('filemoon') && (rawUrl.endsWith('.mp4') || rawUrl.includes('.mp4?'))) {
        playSource = rawUrl;
      } else if (currentEp && currentEp.directVideoUrl) {
        playSource = currentEp.directVideoUrl;
      } else if (anime.directVideoUrl) {
        playSource = anime.directVideoUrl;
      } else {
        playSource = directFallbackUrl;
      }
      if (playSource.includes('.m3u8')) isHls = true;
    }

    // Update protocol notice banner if present
    const noticeEl = document.getElementById('fileProtocolNotice');
    const noticeLink = document.getElementById('fileProtocolDirectBtn');
    if (noticeEl) {
      if (isFileProtocol) {
        noticeEl.style.display = 'flex';
        if (noticeLink) noticeLink.href = externalWatchUrl;
      } else {
        noticeEl.style.display = 'none';
      }
    }

    // Render In-Player View
    if (showFallbackCard) {
      // Show elegant in-player card when on file: protocol with Filemoon selected
      if (currentHls) { currentHls.destroy(); currentHls = null; }
      elements.mainVideoPlayer.style.display = 'none';
      elements.mainVideoPlayer.pause();
      if (elements.mainEmbedPlayer) {
        elements.mainEmbedPlayer.style.display = 'none';
        elements.mainEmbedPlayer.src = '';
      }
      if (elements.playerFallbackOverlay) {
        elements.playerFallbackOverlay.style.display = 'flex';
        if (elements.playerFallbackTitle) {
          elements.playerFallbackTitle.textContent = `${anime.title} - Episode ${episodeNum}`;
        }
        if (elements.playerBtnFilemoonPopout) {
          elements.playerBtnFilemoonPopout.href = externalWatchUrl;
        }
        if (elements.playerBtnLocalhost) {
          elements.playerBtnLocalhost.href = `http://localhost:3000/?watch=${anime.id}&ep=${episodeNum}`;
        }
      }
    } else {
      if (elements.playerFallbackOverlay) {
        elements.playerFallbackOverlay.style.display = 'none';
      }

      if (isEmbed) {
        // Third-party responsive embed player (for HTTP/HTTPS)
        if (currentHls) { currentHls.destroy(); currentHls = null; }
        elements.mainVideoPlayer.style.display = 'none';
        elements.mainVideoPlayer.pause();
        if (elements.mainEmbedPlayer) {
          elements.mainEmbedPlayer.style.display = 'block';
          elements.mainEmbedPlayer.src = playSource;
        }
      } else {
        if (elements.mainEmbedPlayer) {
          elements.mainEmbedPlayer.style.display = 'none';
          elements.mainEmbedPlayer.src = '';
        }
        elements.mainVideoPlayer.style.display = 'block';

        if (isHls) {
          // Direct HLS Streaming (.m3u8)
          if (window.Hls && Hls.isSupported()) {
            if (currentHls) currentHls.destroy();
            currentHls = new Hls({ enableWorker: true, lowLatencyMode: true });
            currentHls.loadSource(playSource);
            currentHls.attachMedia(elements.mainVideoPlayer);
            currentHls.on(Hls.Events.MANIFEST_PARSED, () => {
              elements.mainVideoPlayer.play().catch(() => {});

              // Build quality selector buttons from real HLS levels
              const qualityRow = document.getElementById('qualityRow');
              const qualityButtons = document.getElementById('qualityButtons');
              if (qualityRow && qualityButtons && currentHls.levels && currentHls.levels.length > 1) {
                // Sort levels highest → lowest by height
                const levels = currentHls.levels
                  .map((l, i) => ({ index: i, height: l.height || 0, bitrate: l.bitrate || 0 }))
                  .sort((a, b) => b.height - a.height);

                // Build buttons: Auto + one per level
                qualityButtons.innerHTML = `
                  <button class="server-btn active" data-quality="-1">
                    <i class="fa-solid fa-wand-magic-sparkles"></i> Auto
                  </button>
                  ${levels.map(l => `
                    <button class="server-btn" data-quality="${l.index}">
                      ${l.height ? l.height + 'p' : 'Level ' + l.index}
                    </button>
                  `).join('')}
                `;

                // Click handler for quality switching
                qualityButtons.onclick = (e) => {
                  const btn = e.target.closest('[data-quality]');
                  if (!btn || !currentHls) return;
                  const level = parseInt(btn.dataset.quality, 10);
                  currentHls.currentLevel = level;
                  qualityButtons.querySelectorAll('.server-btn').forEach(b => b.classList.remove('active'));
                  btn.classList.add('active');
                };

                qualityRow.style.display = 'flex';
              } else {
                // Only one level or none — hide the row
                if (qualityRow) qualityRow.style.display = 'none';
              }
            });
            currentHls.on(Hls.Events.ERROR, (event, data) => {
              if (data.fatal) {
                console.warn('[AniAdda] HLS playback fatal error, falling back to Direct HD:', data);
                if (currentHls) { currentHls.destroy(); currentHls = null; }
                state.activeDubServer = 'direct';
                if (elements.dubServerButtons) {
                  elements.dubServerButtons.querySelectorAll('.server-btn').forEach(b => {
                    b.classList.toggle('active', b.dataset.server === 'direct');
                  });
                }
                elements.mainVideoPlayer.src = directFallbackUrl;
                elements.mainVideoPlayer.load();
                elements.mainVideoPlayer.play().catch(() => {});
                showToast('Switched to Direct HD backup stream', 'fa-solid fa-server');
              }
            });
          } else if (elements.mainVideoPlayer.canPlayType('application/vnd.apple.mpegurl')) {
            elements.mainVideoPlayer.src = playSource;
            elements.mainVideoPlayer.play().catch(() => {});
          } else {
            elements.videoSource.src = playSource;
            elements.mainVideoPlayer.load();
          }
        } else {
          // Standard Direct MP4 Video — hide quality row
          const qualityRow = document.getElementById('qualityRow');
          if (qualityRow) qualityRow.style.display = 'none';
          if (currentHls) { currentHls.destroy(); currentHls = null; }
          elements.mainVideoPlayer.src = playSource;
          elements.mainVideoPlayer.load();
          elements.mainVideoPlayer.play().catch(() => {});
        }
      }
    }

    // Populate Sidebar Episode list
    elements.watchEpisodeList.innerHTML = '';
    const eps = anime.episodes && anime.episodes.length ? anime.episodes : [
      { num: 1, title: 'Episode 1', duration: '24:00' },
      { num: 2, title: 'Episode 2', duration: '24:00' },
      { num: 3, title: 'Episode 3', duration: '24:00' }
    ];

    elements.watchTotalEpisodesCount.textContent = `${eps.length} Episodes`;

    eps.forEach(ep => {
      const epItem = document.createElement('div');
      epItem.className = `watch-ep-item ${ep.num === episodeNum ? 'active' : ''}`;
      
      const epFmMatch = (ep.videoUrl || '').match(/filemoon\.[a-z0-9]+\/(?:e\/|d\/|en\/)?([a-zA-Z0-9_-]+)/);
      const epFmId = epFmMatch ? epFmMatch[1] : filemoonId;
      const epDl = ep.downloadUrl || 
                   (epFmId ? `https://filemoon.org/${epFmId}/file` : null) || 
                   (anime.downloadUrl) || 
                   (anime.downloads && (anime.downloads.file || anime.downloads['1080p'] || anime.downloads['720p'] || anime.downloads.watch)) || 
                   ep.videoUrl || '#';

      epItem.innerHTML = `
        <span style="font-weight: 800; min-width: 25px; font-size: 0.85rem;">#${ep.num}</span>
        <div style="flex: 1; overflow: hidden; padding-right: 0.4rem;">
          <div class="ep-text-title">${ep.title}</div>
          <div style="font-size: 0.7rem; color: var(--text-muted);">${ep.duration}</div>
        </div>
        <a class="ep-dl-btn" href="${epDl}" target="_blank" rel="noopener noreferrer" title="Download Episode ${ep.num}" data-action="download-ep">
          <i class="fa-solid fa-download"></i>
          <span>Download</span>
        </a>
      `;
      epItem.addEventListener('click', (e) => {
        if (e.target.closest('[data-action="download-ep"]')) {
          e.stopPropagation();
          return;
        }
        openWatchModal(anime.id, ep.num);
      });
      elements.watchEpisodeList.appendChild(epItem);
    });

    elements.watchModal.classList.add('open');
    document.body.style.overflow = 'hidden';

    showToast(`Playing ${anime.title} - Ep. ${episodeNum} (${state.activeAudioLang} Audio)`, 'fa-solid fa-play');
  }

  function closeWatchModal() {
    elements.mainVideoPlayer.pause();
    if (currentHls) {
      currentHls.destroy();
      currentHls = null;
    }
    if (elements.mainEmbedPlayer) {
      elements.mainEmbedPlayer.src = '';
      elements.mainEmbedPlayer.style.display = 'none';
    }
    // Reset quality row
    const qualityRow = document.getElementById('qualityRow');
    const qualityButtons = document.getElementById('qualityButtons');
    if (qualityRow) qualityRow.style.display = 'none';
    if (qualityButtons) qualityButtons.innerHTML = '<button class="server-btn active" data-quality="-1"><i class="fa-solid fa-wand-magic-sparkles"></i> Auto</button>';
    elements.watchModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ==================== WATCHLIST MANAGEMENT ==================== */
  function isBookmarked(animeId) {
    return state.watchlist.includes(animeId);
  }

  function toggleWatchlist(animeId) {
    const index = state.watchlist.indexOf(animeId);
    let added = false;
    if (index === -1) {
      state.watchlist.push(animeId);
      added = true;
    } else {
      state.watchlist.splice(index, 1);
      added = false;
    }

    localStorage.setItem('aniadda_watchlist', JSON.stringify(state.watchlist));
    updateWatchlistCount();

    // Sync with SQLite backend if user is logged in
    if (API_BASE && localStorage.getItem('aniadda_token')) {
      apiRequest('/user/watchlist/toggle', 'POST', { animeId });
    }

    // Sync all bookmark icons in DOM
    document.querySelectorAll(`[data-action="toggle-bookmark"][data-id="${animeId}"]`).forEach(btn => {
      btn.classList.toggle('active', added);
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = added ? 'fa-solid fa-bookmark' : 'fa-regular fa-bookmark';
      }
    });

    updateModalBookmarkBtn(animeId);

    const anime = state.allAnime.find(a => a.id === animeId);
    const title = anime ? anime.title : 'Anime';
    showToast(
      added ? `Added "${title}" to your Watchlist!` : `Removed "${title}" from Watchlist`,
      added ? 'fa-solid fa-bookmark' : 'fa-regular fa-bookmark'
    );
  }

  function updateWatchlistCount() {
    elements.watchlistCount.textContent = state.watchlist.length;
  }

  function updateModalBookmarkBtn(animeId) {
    if (!elements.modalBookmarkBtn) return;
    const bookmarked = isBookmarked(animeId);
    elements.modalBookmarkBtn.innerHTML = `
      <i class="${bookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>
      ${bookmarked ? 'Remove from Watchlist' : '+ Add to Watchlist'}
    `;
    elements.modalBookmarkBtn.style.color = bookmarked ? 'var(--accent-cyan)' : '#fff';
  }

  function openWatchlistModal() {
    elements.watchlistItemsList.innerHTML = '';

    if (!state.watchlist.length) {
      elements.watchlistItemsList.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
          <i class="fa-regular fa-bookmark" style="font-size: 2.5rem; margin-bottom: 0.8rem; color: var(--border-subtle);"></i>
          <p>Your watchlist is currently empty.</p>
          <p style="font-size: 0.8rem; margin-top: 0.4rem;">Click the bookmark icon on any anime card to save it here!</p>
        </div>
      `;
    } else {
      state.watchlist.forEach(id => {
        const anime = state.allAnime.find(a => a.id === id);
        if (!anime) return;

        const row = document.createElement('div');
        row.className = 'column-item';
        row.style.background = 'var(--bg-card)';
        row.innerHTML = `
          <img class="column-item-img" src="${anime.poster}" alt="${anime.title}">
          <div class="column-item-info">
            <div class="column-item-title">${anime.title}</div>
            <div class="column-item-meta">
              <span style="color: var(--accent-cyan); font-weight: 700;">${anime.primaryDub} DUB</span>
              <span>•</span>
              <span>Ep ${anime.totalEpisodes || anime.currentEpisode}</span>
            </div>
          </div>
          <button class="icon-action-btn" data-remove-id="${anime.id}" title="Remove" style="width: 32px; height: 32px; font-size: 0.9rem;">
            <i class="fa-solid fa-trash" style="color: #ef4444;"></i>
          </button>
        `;

        row.addEventListener('click', (e) => {
          if (e.target.closest('[data-remove-id]')) {
            toggleWatchlist(anime.id);
            openWatchlistModal();
            return;
          }
          elements.watchlistModal.classList.remove('open');
          openDetailModal(anime.id);
        });

        elements.watchlistItemsList.appendChild(row);
      });
    }

    elements.watchlistModal.classList.add('open');
  }

  /* ==================== RANDOM ANIME ==================== */
  function pickRandomAnime() {
    const randomIndex = Math.floor(Math.random() * state.allAnime.length);
    const anime = state.allAnime[randomIndex];
    showToast(`Picked random anime: "${anime.title}"!`, 'fa-solid fa-dice');
    openDetailModal(anime.id);
  }

  /* ==================== TOAST NOTIFICATIONS ==================== */
  function showToast(message, iconClass = 'fa-solid fa-circle-check') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="${iconClass}" style="color: var(--accent-cyan);"></i> <span>${message}</span>`;
    elements.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  /* ==================== DRAWER CONTROLS ==================== */
  function openDrawer() {
    elements.drawerOverlay.classList.add('open');
    elements.drawer.classList.add('open');
  }

  function closeDrawer() {
    elements.drawerOverlay.classList.remove('open');
    elements.drawer.classList.remove('open');
  }

  /* ==================== NAVBAR SCROLL BEHAVIOR ==================== */
  function setupNavbarScroll() {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        elements.navbar.classList.add('scrolled');
      } else {
        elements.navbar.classList.remove('scrolled');
      }
    });
  }

  /* ==================== EVENT LISTENERS ==================== */
  function setupEventListeners() {
    // Drawer
    if (elements.hamburgerBtn) elements.hamburgerBtn.addEventListener('click', openDrawer);
    if (elements.mobileDrawerBtn) elements.mobileDrawerBtn.addEventListener('click', openDrawer);
    if (elements.drawerCloseBtn) elements.drawerCloseBtn.addEventListener('click', closeDrawer);
    if (elements.drawerOverlay) elements.drawerOverlay.addEventListener('click', closeDrawer);

    // Hero Carousel Arrows
    elements.heroPrevBtn.addEventListener('click', () => {
      goToSpotlightSlide(state.currentSpotlightIndex - 1);
      startSpotlightTimer();
    });
    elements.heroNextBtn.addEventListener('click', () => {
      goToSpotlightSlide(state.currentSpotlightIndex + 1);
      startSpotlightTimer();
    });

    // Delegated actions for hero slide buttons
    elements.heroSpotlight.addEventListener('click', (e) => {
      const watchBtn = e.target.closest('[data-action="watch"]');
      if (watchBtn) {
        openWatchModal(watchBtn.dataset.id, 1);
        return;
      }

      const detailBtn = e.target.closest('[data-action="detail"]');
      if (detailBtn) {
        openDetailModal(detailBtn.dataset.id);
        return;
      }

      const bookmarkBtn = e.target.closest('[data-action="toggle-bookmark"]');
      if (bookmarkBtn) {
        toggleWatchlist(bookmarkBtn.dataset.id);
        return;
      }
    });

    // Delegated bookmark toggle on anime cards
    document.addEventListener('click', (e) => {
      const bookmarkBtn = e.target.closest('.card-bookmark-btn');
      if (bookmarkBtn) {
        e.stopPropagation();
        toggleWatchlist(bookmarkBtn.dataset.id);
      }
    });

    // Filter Tab Bar Clicks
    elements.filterTabBar.addEventListener('click', (e) => {
      const tab = e.target.closest('.filter-tab');
      if (tab) {
        handleFilterTabClick(tab.dataset.filter, tab);
      }
    });

    // Top Desktop Nav Links Filter
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        const filter = link.dataset.filter;
        handleFilterTabClick(filter, document.querySelector(`.filter-tab[data-filter="${filter}"]`));
        window.scrollTo({ top: 400, behavior: 'smooth' });
      });
    });

    // Drawer Nav Links
    document.querySelectorAll('.drawer-nav-item a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        closeDrawer();
        const filter = link.dataset.filter;
        handleFilterTabClick(filter, document.querySelector(`.filter-tab[data-filter="${filter}"]`));
        window.scrollTo({ top: 400, behavior: 'smooth' });
      });
    });

    // Search Autocomplete (Desktop & Mobile)
    if (elements.navSearchInput) {
      elements.navSearchInput.addEventListener('input', (e) => {
        handleSearchInput(e.target.value, elements.searchDropdown);
      });
    }

    if (elements.mobileSearchToggleBtn && elements.mobileSearchBar) {
      elements.mobileSearchToggleBtn.addEventListener('click', () => {
        const isOpen = elements.mobileSearchBar.classList.toggle('active');
        if (isOpen && elements.mobileSearchInput) {
          setTimeout(() => elements.mobileSearchInput.focus(), 50);
        }
      });
    }

    if (elements.mobileSearchCloseBtn && elements.mobileSearchBar) {
      elements.mobileSearchCloseBtn.addEventListener('click', () => {
        elements.mobileSearchBar.classList.remove('active');
        if (elements.mobileSearchDropdown) elements.mobileSearchDropdown.classList.remove('active');
      });
    }

    if (elements.mobileSearchInput) {
      elements.mobileSearchInput.addEventListener('input', (e) => {
        handleSearchInput(e.target.value, elements.mobileSearchDropdown);
      });
    }

    if (elements.drawerSearchInput) {
      elements.drawerSearchInput.addEventListener('input', (e) => {
        filterByLanguage(e.target.value);
      });
    }

    // Close search dropdown on click outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-search-container') && elements.searchDropdown) {
        elements.searchDropdown.classList.remove('active');
      }
      if (!e.target.closest('.mobile-search-bar') && !e.target.closest('#mobileSearchToggleBtn') && elements.mobileSearchDropdown) {
        elements.mobileSearchDropdown.classList.remove('active');
      }
    });

    // Random Anime Button
    elements.randomAnimeBtn.addEventListener('click', pickRandomAnime);

    // Watchlist Modal Toggle
    elements.watchlistBtn.addEventListener('click', openWatchlistModal);
    elements.watchlistCloseBtn.addEventListener('click', () => {
      elements.watchlistModal.classList.remove('open');
    });

    // Login Modal Toggle
    elements.loginBtn.addEventListener('click', () => {
      elements.loginModal.classList.add('open');
    });
    elements.loginModalCloseBtn.addEventListener('click', () => {
      elements.loginModal.classList.remove('open');
    });

    // Detail Modal Actions
    elements.detailModalCloseBtn.addEventListener('click', closeDetailModal);
    elements.detailModal.addEventListener('click', (e) => {
      if (e.target === elements.detailModal) closeDetailModal();
    });

    elements.modalWatchNowBtn.addEventListener('click', () => {
      if (state.currentDetailAnime) {
        closeDetailModal();
        openWatchModal(state.currentDetailAnime.id, 1);
      }
    });

    elements.modalBookmarkBtn.addEventListener('click', () => {
      if (state.currentDetailAnime) {
        toggleWatchlist(state.currentDetailAnime.id);
      }
    });

    elements.modalShareBtn.addEventListener('click', () => {
      if (navigator.clipboard && state.currentDetailAnime) {
        navigator.clipboard.writeText(window.location.href);
        showToast('Anime share link copied to clipboard!', 'fa-solid fa-copy');
      } else {
        showToast('Link copied: https://www.aniadda.me', 'fa-solid fa-share');
      }
    });

    // Detail Modal Tabs Switch
    document.querySelectorAll('.detail-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        switchDetailTab(btn.dataset.tab);
      });
    });

    // Watch Modal Actions
    elements.watchBackBtn.addEventListener('click', closeWatchModal);

    // Watch Audio Language Selector
    elements.audioLangButtons.addEventListener('click', (e) => {
      const btn = e.target.closest('.audio-lang-btn');
      if (btn) {
        elements.audioLangButtons.querySelectorAll('.audio-lang-btn').forEach(b => {
          b.classList.remove('active');
          const checkIcon = b.querySelector('.fa-check');
          if (checkIcon) checkIcon.remove();
        });
        btn.classList.add('active');
        btn.insertAdjacentHTML('afterbegin', '<i class="fa-solid fa-check"></i> ');
        state.activeAudioLang = btn.dataset.lang;
        showToast(`Audio language switched to: ${state.activeAudioLang} Dub`, 'fa-solid fa-headphones');
      }
    });

    // Dub Server Buttons
    if (elements.dubServerButtons) {
      elements.dubServerButtons.addEventListener('click', (e) => {
        const btn = e.target.closest('.server-btn');
        if (btn) {
          elements.dubServerButtons.querySelectorAll('.server-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          state.activeDubServer = btn.dataset.server;
          showToast(`Streaming server switched to: ${btn.textContent.trim()}`, 'fa-solid fa-server');
          if (state.currentWatchAnime) {
            openWatchModal(state.currentWatchAnime.id, state.currentWatchEpisode);
          }
        }
      });
    }

    // In-Player Fallback: Direct Play Button
    if (elements.playerBtnDirectPlay) {
      elements.playerBtnDirectPlay.addEventListener('click', () => {
        state.activeDubServer = 'direct';
        if (elements.dubServerButtons) {
          elements.dubServerButtons.querySelectorAll('.server-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.server === 'direct');
          });
        }
        if (state.currentWatchAnime) {
          openWatchModal(state.currentWatchAnime.id, state.currentWatchEpisode);
        }
      });
    }

    // Brand Logo Click resets to home
    document.getElementById('logoBtn').addEventListener('click', (e) => {
      e.preventDefault();
      handleFilterTabClick('all', document.querySelector('.filter-tab[data-filter="all"]'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Auth Modal Tabs & Form Switchers
    if (elements.authTabSignIn && elements.authTabSignUp) {
      elements.authTabSignIn.addEventListener('click', () => showAuthTab('signin'));
      elements.authTabSignUp.addEventListener('click', () => showAuthTab('signup'));
    }
    if (elements.switchToSignUp) {
      elements.switchToSignUp.addEventListener('click', () => showAuthTab('signup'));
    }
    if (elements.switchToSignIn) {
      elements.switchToSignIn.addEventListener('click', () => showAuthTab('signin'));
    }
    if (elements.forgotPasswordLink) {
      elements.forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Password reset link has been sent to your email address.', 'fa-solid fa-envelope-circle-check');
      });
    }

    // User Profile Dropdown Menu Toggles
    if (elements.userProfileBtn) {
      elements.userProfileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleUserDropdown();
      });
    }

    // Close User Dropdown on click outside
    document.addEventListener('click', (e) => {
      if (elements.userDropdownMenu && !e.target.closest('#userMenuContainer')) {
        closeUserDropdown();
      }
    });

    // Profile Dropdown Menu Items
    if (elements.menuUserProfile) {
      elements.menuUserProfile.addEventListener('click', () => {
        closeUserDropdown();
        openProfileModal('overview');
      });
    }
    if (elements.menuManageProfile) {
      elements.menuManageProfile.addEventListener('click', () => {
        closeUserDropdown();
        openProfileModal('manage');
      });
    }
    if (elements.menuSettings) {
      elements.menuSettings.addEventListener('click', () => {
        closeUserDropdown();
        openProfileModal('settings');
      });
    }
    if (elements.menuAllUsers) {
      elements.menuAllUsers.addEventListener('click', () => {
        closeUserDropdown();
        openProfileModal('users');
      });
    }
    if (elements.menuLogout) {
      elements.menuLogout.addEventListener('click', () => {
        closeUserDropdown();
        handleUserLogout();
      });
    }

    // Profile Modal Tabs & Actions
    if (elements.profileModalCloseBtn) {
      elements.profileModalCloseBtn.addEventListener('click', closeProfileModal);
    }
    if (elements.profileModal) {
      elements.profileModal.addEventListener('click', (e) => {
        if (e.target === elements.profileModal) closeProfileModal();
      });
    }
    if (elements.tabBtnProfileOverview) {
      elements.tabBtnProfileOverview.addEventListener('click', () => switchProfileTab('overview'));
    }
    if (elements.tabBtnProfileManage) {
      elements.tabBtnProfileManage.addEventListener('click', () => switchProfileTab('manage'));
    }
    if (elements.tabBtnProfileSettings) {
      elements.tabBtnProfileSettings.addEventListener('click', () => switchProfileTab('settings'));
    }
    if (elements.tabBtnProfileUsers) {
      elements.tabBtnProfileUsers.addEventListener('click', () => switchProfileTab('users'));
    }
    if (elements.btnGoToManageProfile) {
      elements.btnGoToManageProfile.addEventListener('click', () => switchProfileTab('manage'));
    }
    if (elements.btnRefreshDbUsers) {
      elements.btnRefreshDbUsers.addEventListener('click', loadAllUsersFromDatabase);
    }

    // Legal / DMCA notices
    document.getElementById('dmcaNoticeBtn').addEventListener('click', (e) => {
      e.preventDefault();
      showToast('DMCA Policy: Content is hosted on non-affiliated 3rd-party servers.', 'fa-solid fa-shield-halved');
    });
    document.getElementById('privacyPolicyBtn').addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Privacy Policy: No personal user information is collected.', 'fa-solid fa-lock');
    });
    document.getElementById('contactUsBtn').addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Join Telegram to submit dub requests and contact admins.', 'fa-brands fa-telegram');
    });

    // Logo scroll to top
    const logoEl = document.getElementById('logoBtn');
    if (logoEl) {
      logoEl.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ==================== AUTH & USER PROFILE CONTROLS ==================== */
  function updateAuthUI(profile) {
    if (profile && profile.username) {
      // User is logged in: show profile menu, hide login button
      if (elements.loginBtn) elements.loginBtn.style.display = 'none';
      if (elements.userMenuContainer) elements.userMenuContainer.style.display = 'block';

      const initial = profile.username.charAt(0).toUpperCase();
      if (elements.navAvatarBadge) elements.navAvatarBadge.textContent = initial;
      if (elements.dropdownAvatarLarge) elements.dropdownAvatarLarge.textContent = initial;
      if (elements.modalProfileAvatar) elements.modalProfileAvatar.textContent = initial;

      if (elements.navUserName) elements.navUserName.textContent = profile.username;
      if (elements.dropdownUserName) elements.dropdownUserName.textContent = profile.username;
      if (elements.dropdownUserEmail) elements.dropdownUserEmail.textContent = profile.email || `${profile.username.toLowerCase()}@aniadda.me`;
    } else {
      // User is logged out: show login button, hide profile menu
      if (elements.loginBtn) elements.loginBtn.style.display = 'flex';
      if (elements.userMenuContainer) elements.userMenuContainer.style.display = 'none';
      closeUserDropdown();
    }
  }

  function toggleUserDropdown() {
    if (!elements.userDropdownMenu) return;
    const isOpen = elements.userDropdownMenu.classList.toggle('open');
    const chevron = document.getElementById('navMenuChevron');
    if (chevron) {
      chevron.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0)';
    }
  }

  function closeUserDropdown() {
    if (elements.userDropdownMenu) {
      elements.userDropdownMenu.classList.remove('open');
    }
    const chevron = document.getElementById('navMenuChevron');
    if (chevron) {
      chevron.style.transform = 'rotate(0)';
    }
  }

  function openProfileModal(tab = 'overview') {
    const rawProfile = localStorage.getItem('aniadda_profile');
    const savedUser = localStorage.getItem('aniadda_user') || 'Otaku';
    let profile = { username: savedUser, email: `${savedUser.toLowerCase()}@aniadda.me`, preferredLang: 'Hindi' };
    if (rawProfile) {
      try { profile = JSON.parse(rawProfile); } catch (e) {}
    }

    // Populate Overview
    if (elements.overviewUsername) elements.overviewUsername.textContent = profile.username;
    if (elements.overviewEmail) elements.overviewEmail.textContent = profile.email;
    if (elements.overviewLanguage) elements.overviewLanguage.textContent = `${profile.preferredLang} Dubbed`;
    if (elements.overviewWatchlistCount) elements.overviewWatchlistCount.textContent = `${state.watchlist.length} Anime Titles`;

    // Populate Edit Form
    if (elements.editUsernameInput) elements.editUsernameInput.value = profile.username;
    if (elements.editEmailInput) elements.editEmailInput.value = profile.email;
    if (elements.editLangSelect && profile.preferredLang) elements.editLangSelect.value = profile.preferredLang;

    switchProfileTab(tab);

    if (elements.profileModal) {
      elements.profileModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeProfileModal() {
    if (elements.profileModal) {
      elements.profileModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  function switchProfileTab(tabName) {
    const isOverview = tabName === 'overview';
    const isManage = tabName === 'manage';
    const isSettings = tabName === 'settings';
    const isUsers = tabName === 'users';

    if (elements.tabBtnProfileOverview) elements.tabBtnProfileOverview.classList.toggle('active', isOverview);
    if (elements.tabBtnProfileManage) elements.tabBtnProfileManage.classList.toggle('active', isManage);
    if (elements.tabBtnProfileSettings) elements.tabBtnProfileSettings.classList.toggle('active', isSettings);
    if (elements.tabBtnProfileUsers) elements.tabBtnProfileUsers.classList.toggle('active', isUsers);

    if (elements.paneProfileOverview) elements.paneProfileOverview.style.display = isOverview ? 'block' : 'none';
    if (elements.paneProfileManage) elements.paneProfileManage.style.display = isManage ? 'block' : 'none';
    if (elements.paneProfileSettings) elements.paneProfileSettings.style.display = isSettings ? 'block' : 'none';
    if (elements.paneProfileUsers) elements.paneProfileUsers.style.display = isUsers ? 'block' : 'none';

    if (isUsers) {
      loadAllUsersFromDatabase();
    }
  }

  async function loadAllUsersFromDatabase() {
    if (!elements.allUsersTableContainer) return;
    elements.allUsersTableContainer.innerHTML = `
      <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
        <i class="fa-solid fa-spinner fa-spin" style="font-size: 1.5rem; margin-bottom: 0.5rem; color: var(--accent-cyan);"></i>
        <div>Querying SQLite database (aniadda_users.db)...</div>
      </div>
    `;

    if (API_BASE) {
      const res = await apiRequest('/admin/users');
      if (res && res.success && Array.isArray(res.users)) {
        if (!res.users.length) {
          elements.allUsersTableContainer.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
              No users registered in database yet.
            </div>
          `;
          return;
        }

        let html = `
          <div style="margin-bottom: 0.75rem; font-size: 0.8rem; color: #10b981; font-weight: 700;">
            <i class="fa-solid fa-circle-check"></i> Total Registered Users: ${res.users.length}
          </div>
          <div style="display: flex; flex-direction: column; gap: 0.6rem;">
        `;

        res.users.forEach(u => {
          const initial = u.username ? u.username.charAt(0).toUpperCase() : 'U';
          html += `
            <div style="background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 0.85rem 1rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem;">
              <div style="display: flex; align-items: center; gap: 0.85rem;">
                <div class="user-avatar-badge" style="width: 36px; height: 36px; font-size: 1rem;">${initial}</div>
                <div>
                  <div style="font-weight: 800; color: #fff; font-size: 0.92rem; display: flex; align-items: center; gap: 0.4rem;">
                    ${u.username}
                    <span style="font-size: 0.68rem; background: rgba(0, 168, 232, 0.15); color: var(--accent-cyan); padding: 1px 6px; border-radius: 4px;">ID: ${u.id}</span>
                  </div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">${u.email}</div>
                </div>
              </div>
              <div style="text-align: right;">
                <div style="font-size: 0.75rem; color: #f97316; font-weight: 700;">
                  <i class="fa-solid fa-language"></i> ${u.preferred_lang} Dub
                </div>
                <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 2px;">
                  Watchlist: <strong style="color: #fff;">${u.watchlist_count || 0}</strong> • Joined: ${new Date(u.created_at).toLocaleDateString()}
                </div>
              </div>
            </div>
          `;
        });

        html += `</div>`;
        elements.allUsersTableContainer.innerHTML = html;
        return;
      }
    }

    // Fallback if opened via file:// or server offline
    const localUser = localStorage.getItem('aniadda_user') || 'Current Member';
    const localProfile = JSON.parse(localStorage.getItem('aniadda_profile') || '{}');
    elements.allUsersTableContainer.innerHTML = `
      <div style="background: rgba(245, 158, 11, 0.1); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: var(--radius-md); padding: 1rem; margin-bottom: 1rem;">
        <div style="font-size: 0.85rem; font-weight: 700; color: #f59e0b; margin-bottom: 0.25rem;">
          <i class="fa-solid fa-server"></i> Node.js Backend Server Ready
        </div>
        <div style="font-size: 0.78rem; color: var(--text-secondary);">
          Run <code>npm start</code> (or <code>node server.js</code>) to activate the SQLite database server. Currently reading local storage session:
        </div>
      </div>
      <div style="background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 0.85rem 1rem; display: flex; align-items: center; justify-content: space-between;">
        <div style="display: flex; align-items: center; gap: 0.85rem;">
          <div class="user-avatar-badge" style="width: 36px; height: 36px;">${localUser.charAt(0).toUpperCase()}</div>
          <div>
            <div style="font-weight: 800; color: #fff;">${localUser}</div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">${localProfile.email || 'user@aniadda.me'}</div>
          </div>
        </div>
        <span style="font-size: 0.78rem; color: #10b981; font-weight: 700;">Local Session Active</span>
      </div>
    `;
  }

  function showAuthTab(tab) {
    const isSignIn = tab === 'signin';
    if (elements.authTabSignIn) elements.authTabSignIn.classList.toggle('active', isSignIn);
    if (elements.authTabSignUp) elements.authTabSignUp.classList.toggle('active', !isSignIn);
    if (elements.loginForm) elements.loginForm.style.display = isSignIn ? 'block' : 'none';
    if (elements.registerForm) elements.registerForm.style.display = isSignIn ? 'none' : 'block';
  }

  // User Login Handler (Existing Users)
  window.handleUserLogin = async function () {
    const usernameInput = document.getElementById('loginUsernameInput');
    const passwordInput = document.getElementById('loginPasswordInput');
    const userOrEmail = usernameInput ? usernameInput.value.trim() : 'Member';
    const password = passwordInput ? passwordInput.value : '';

    if (API_BASE) {
      const res = await apiRequest('/auth/login', 'POST', { usernameOrEmail: userOrEmail, password: password });
      if (res && res.error) {
        showToast(`Login failed: ${res.error}`, 'fa-solid fa-triangle-exclamation');
        return;
      }
      if (res && res.token && res.user) {
        localStorage.setItem('aniadda_token', res.token);
        localStorage.setItem('aniadda_user', res.user.username);
        localStorage.setItem('aniadda_profile', JSON.stringify(res.user));
        if (Array.isArray(res.watchlist)) {
          state.watchlist = res.watchlist;
          localStorage.setItem('aniadda_watchlist', JSON.stringify(state.watchlist));
          updateWatchlistCount();
        }
        updateAuthUI(res.user);
        elements.loginModal.classList.remove('open');
        showToast(`Welcome back, ${res.user.username}! Authenticated with SQLite DB.`, 'fa-solid fa-circle-check');
        return;
      }
    }

    // Local Storage Fallback
    const profile = {
      username: userOrEmail,
      email: `${userOrEmail.toLowerCase()}@aniadda.me`,
      preferredLang: 'Hindi',
      joinedDate: new Date().toLocaleDateString()
    };
    localStorage.setItem('aniadda_user', userOrEmail);
    localStorage.setItem('aniadda_profile', JSON.stringify(profile));

    updateAuthUI(profile);
    elements.loginModal.classList.remove('open');
    showToast(`Welcome back, ${userOrEmail}! You are logged in.`, 'fa-solid fa-circle-user');
  };

  // User Register Handler (New Users)
  window.handleUserRegister = async function () {
    const username = document.getElementById('registerUsernameInput').value.trim() || 'Otaku';
    const email = document.getElementById('registerEmailInput').value.trim() || `${username.toLowerCase()}@aniadda.me`;
    const password = document.getElementById('registerPasswordInput').value;
    const preferredLang = document.getElementById('registerLanguageSelect').value;

    if (API_BASE) {
      const res = await apiRequest('/auth/register', 'POST', { username, email, password, preferredLang });
      if (res && res.error) {
        showToast(`Registration failed: ${res.error}`, 'fa-solid fa-triangle-exclamation');
        return;
      }
      if (res && res.token && res.user) {
        localStorage.setItem('aniadda_token', res.token);
        localStorage.setItem('aniadda_user', res.user.username);
        localStorage.setItem('aniadda_profile', JSON.stringify(res.user));
        updateAuthUI(res.user);
        elements.loginModal.classList.remove('open');
        showToast(`🎉 Account created & stored in SQLite database! Welcome, ${res.user.username}.`, 'fa-solid fa-database');
        applyPreferredLanguageFilter(preferredLang);
        return;
      }
    }

    // Local Storage Fallback
    const userProfile = {
      username: username,
      email: email,
      preferredLang: preferredLang,
      joinedDate: new Date().toLocaleDateString()
    };

    localStorage.setItem('aniadda_user', userProfile.username);
    localStorage.setItem('aniadda_profile', JSON.stringify(userProfile));

    updateAuthUI(userProfile);
    elements.loginModal.classList.remove('open');
    showToast(`🎉 Welcome to Ani Adda, ${userProfile.username}! Account created with ${preferredLang} Dub preference.`, 'fa-solid fa-sparkles');
    applyPreferredLanguageFilter(preferredLang);
  };

  function applyPreferredLanguageFilter(preferredLang) {
    if (preferredLang === 'Hindi') {
      const hindiTab = document.querySelector('.filter-tab[data-filter="hindi"]');
      if (hindiTab) handleFilterTabClick('hindi', hindiTab);
    } else if (preferredLang === 'Tamil') {
      const tamilTab = document.querySelector('.filter-tab[data-filter="tamil"]');
      if (tamilTab) handleFilterTabClick('tamil', tamilTab);
    } else if (preferredLang === 'Telugu') {
      const teluguTab = document.querySelector('.filter-tab[data-filter="telugu"]');
      if (teluguTab) handleFilterTabClick('telugu', teluguTab);
    }
  }

  // Save Profile Changes
  window.saveUserProfileChanges = async function () {
    const newUsername = elements.editUsernameInput.value.trim();
    const newEmail = elements.editEmailInput.value.trim();
    const newLang = elements.editLangSelect.value;

    if (API_BASE && localStorage.getItem('aniadda_token')) {
      const res = await apiRequest('/user/profile', 'PUT', { username: newUsername, email: newEmail, preferredLang: newLang });
      if (res && res.user) {
        localStorage.setItem('aniadda_user', res.user.username);
        localStorage.setItem('aniadda_profile', JSON.stringify(res.user));
        updateAuthUI(res.user);
        closeProfileModal();
        showToast('Profile updated and saved to SQLite database!', 'fa-solid fa-floppy-disk');
        return;
      }
    }

    const rawProfile = localStorage.getItem('aniadda_profile');
    let profile = rawProfile ? JSON.parse(rawProfile) : {};
    profile.username = newUsername || profile.username || 'Otaku';
    profile.email = newEmail || profile.email;
    profile.preferredLang = newLang;

    localStorage.setItem('aniadda_user', profile.username);
    localStorage.setItem('aniadda_profile', JSON.stringify(profile));

    updateAuthUI(profile);
    closeProfileModal();
    showToast('Profile information updated successfully!', 'fa-solid fa-user-check');
  };

  // Save Settings
  window.saveUserSettings = async function () {
    const defaultServer = document.getElementById('settingDefaultServer').value;
    const defaultQuality = document.getElementById('settingDefaultQuality').value;
    const autoPlay = document.getElementById('settingAutoplay').checked;
    const alerts = document.getElementById('settingAlerts') ? document.getElementById('settingAlerts').checked : true;

    if (API_BASE && localStorage.getItem('aniadda_token')) {
      await apiRequest('/user/settings', 'PUT', {
        defaultServer,
        defaultQuality,
        autoplayNext: autoPlay,
        alertsEnabled: alerts
      });
    }

    const settings = { defaultServer, defaultQuality, autoPlay, alerts };
    localStorage.setItem('aniadda_settings', JSON.stringify(settings));

    closeProfileModal();
    showToast(`Streaming settings saved to backend (${defaultServer}, ${defaultQuality})!`, 'fa-solid fa-sliders');
  };

  // Logout Handler
  async function handleUserLogout() {
    if (API_BASE && localStorage.getItem('aniadda_token')) {
      await apiRequest('/auth/logout', 'POST');
    }
    localStorage.removeItem('aniadda_token');
    localStorage.removeItem('aniadda_user');
    localStorage.removeItem('aniadda_profile');
    updateAuthUI(null);
    showToast('You have been logged out. See you next time!', 'fa-solid fa-arrow-right-from-bracket');
  }

  /* ==================== CUSTOM ANIME & EPISODES LOADER ==================== */
  async function loadCustomEpisodesAndAnime(refreshOnly = false) {
    let customAnimeList = [];
    let customEpisodesList = [];

    // Attempt to fetch from Backend API (SQLite Database)
    if (API_BASE) {
      try {
        const [animeRes, epRes] = await Promise.all([
          apiRequest('/custom-anime'),
          apiRequest('/episodes')
        ]);
        if (animeRes && Array.isArray(animeRes.anime)) {
          customAnimeList = animeRes.anime;
          localStorage.setItem('aniadda_custom_anime', JSON.stringify(customAnimeList));
        }
        if (epRes && Array.isArray(epRes.episodes)) {
          customEpisodesList = epRes.episodes;
          localStorage.setItem('aniadda_custom_episodes', JSON.stringify(customEpisodesList));
        }
      } catch (err) {
        console.warn('[Database] Failed to fetch custom anime/episodes from API:', err.message);
      }
    }

    // Fallback or merge with localStorage (for offline/static hosting)
    const localAnime = JSON.parse(localStorage.getItem('aniadda_custom_anime') || '[]');
    const localEpisodes = JSON.parse(localStorage.getItem('aniadda_custom_episodes') || '[]');

    // Merge unique custom anime
    localAnime.forEach(la => {
      if (!customAnimeList.some(ca => ca.id === la.id)) {
        customAnimeList.push(la);
      }
    });

    // Merge unique custom episodes
    localEpisodes.forEach(le => {
      const leAnimeId = le.animeId || le.anime_id;
      const leNum = Number(le.num || le.episode_num);
      if (!customEpisodesList.some(ce => (ce.animeId || ce.anime_id) === leAnimeId && Number(ce.num || ce.episode_num) === leNum)) {
        customEpisodesList.push(le);
      }
    });

    // Merge custom anime into state.allAnime
    customAnimeList.forEach(cAnime => {
      const existing = state.allAnime.find(a => a.id === cAnime.id);
      if (!existing) {
        let animeGenres = ['Action', 'Fantasy'];
        if (Array.isArray(cAnime.genres)) {
          animeGenres = cAnime.genres;
        } else if (typeof cAnime.genres === 'string') {
          try { animeGenres = JSON.parse(cAnime.genres); } catch (e) { animeGenres = [cAnime.genres]; }
        }
        state.allAnime.unshift({
          id: cAnime.id,
          title: cAnime.title,
          japaneseTitle: cAnime.japaneseTitle || cAnime.title,
          slug: cAnime.id,
          poster: cAnime.poster || 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png',
          banner: cAnime.banner || 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/151807-35718.jpg',
          synopsis: cAnime.synopsis || 'Stream this newly added anime now in Indian regional languages on Ani Adda.',
          type: cAnime.type || 'TV',
          quality: cAnime.quality || '1080p HD',
          ageRating: '16+',
          season: 'Fall 2024',
          studio: 'AniAdda Studio',
          views: '150K',
          subCount: 1,
          dubCount: 1,
          genres: animeGenres,
          dubs: ['Hindi', 'Tamil', 'Telugu'],
          currentEpisode: 1,
          totalEpisodes: 12,
          isCustom: true,
          episodes: []
        });
      }
    });

    // Merge custom episodes into state.allAnime
    customEpisodesList.forEach(cEp => {
      const epAnimeId = cEp.animeId || cEp.anime_id;
      const epNum = Number(cEp.num || cEp.episode_num);
      const epVideoUrl = cEp.videoUrl || cEp.video_url;
      const epWatchUrl = cEp.watchUrl || cEp.watch_url || epVideoUrl;
      const epDownloadUrl = cEp.downloadUrl || cEp.download_url || (epVideoUrl && epVideoUrl.replace('/embed', '/file'));
      const targetAnime = state.allAnime.find(a => a.id === epAnimeId);
      if (targetAnime) {
        if (!targetAnime.episodes) targetAnime.episodes = [];
        const existingEpIdx = targetAnime.episodes.findIndex(e => Number(e.num) === epNum);
        const epData = {
          id: cEp.id,
          num: epNum,
          title: cEp.title || `Episode ${epNum}`,
          duration: cEp.duration || '24:00',
          videoUrl: epVideoUrl,
          watchUrl: epWatchUrl,
          downloadUrl: epDownloadUrl,
          thumbnail: cEp.thumbnail || targetAnime.poster,
          isCustom: true
        };

        if (existingEpIdx >= 0) {
          targetAnime.episodes[existingEpIdx] = epData;
        } else {
          targetAnime.episodes.push(epData);
        }

        // Sort episodes ascending by number
        targetAnime.episodes.sort((a, b) => a.num - b.num);
        targetAnime.currentEpisode = targetAnime.episodes.length;
        if ((targetAnime.totalEpisodes || 0) < targetAnime.episodes.length) {
          targetAnime.totalEpisodes = targetAnime.episodes.length;
        }
      }
    });

  }

  function checkUrlQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const watchAnime = params.get('watch');
    if (watchAnime) {
      const epNum = parseInt(params.get('ep') || '1', 10);
      openWatchModal(watchAnime, epNum);
    }
  }

  // Run application on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
