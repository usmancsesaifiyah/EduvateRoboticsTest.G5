/**
 * ============================================================================
 * UsmanCSR - Shared Master JavaScript (js/master.js)
 * Handles:
 *  1. Dark / Light Theme Persistence & Toggle
 *  2. Sticky Navigation, Smooth Scroll & Animated Active Indicator
 *  3. Editable Personal Profile Configuration & 12-Bubble Orbit Animation
 *  4. Subject-Wise Grade 1-10 Navigation (Theory & Practical Links)
 *  5. JSON Question Bank Loader & Interactive Revision / Quiz Engine
 * ============================================================================
 */

'use strict';

/* ============================================================================
   1. EDITABLE PERSONAL PROFILE CONFIGURATION OBJECT
   Update your real details below. Placeholders are clearly marked.
   ============================================================================ */
const USMAN_PROFILE_CONFIG = [
    {
        id: 'name',
        category: 'My Name',
        icon: 'bi-person-fill',
        value: '[Your Full Name Here]',
        note: 'Educator, Mentor & Curriculum Developer at UsmanCSR.',
        url: ''
    },
    {
        id: 'age',
        category: 'My Age',
        icon: 'bi-calendar-heart-fill',
        value: '[Your Age / Experience]',
        note: 'Passionate about lifelong learning and STEM education.',
        url: ''
    },
    {
        id: 'position',
        category: 'My Position',
        icon: 'bi-award-fill',
        value: '[Your Designation / Role]',
        note: 'Computer Science & Robotics Educator.',
        url: ''
    },
    {
        id: 'institution',
        category: 'My Institution',
        icon: 'bi-building-fill',
        value: '[Your School / Institution Name]',
        note: 'Empowering students with practical technology skills.',
        url: ''
    },
    {
        id: 'contact',
        category: 'My Contact Number',
        icon: 'bi-telephone-fill',
        value: '[+00-00000-00000]',
        note: 'Available for academic inquiries and educational collaborations.',
        url: ''
    },
    {
        id: 'whatsapp',
        category: 'WhatsApp',
        icon: 'bi-whatsapp',
        value: '[Your WhatsApp Number / Channel]',
        note: 'Connect on WhatsApp for quick student & parent updates.',
        url: 'https://wa.me/0000000000'
    },
    {
        id: 'youtube',
        category: 'YouTube',
        icon: 'bi-youtube',
        value: '[Your YouTube Channel Name]',
        note: 'Watch video tutorials on Arduino, Robotics, and Coding.',
        url: 'https://youtube.com/@your-channel-handle'
    },
    {
        id: 'twitter',
        category: 'X (Twitter)',
        icon: 'bi-twitter-x',
        value: '[@your_x_handle]',
        note: 'Follow daily tech tips and classroom robotics highlights.',
        url: 'https://x.com/your-handle'
    },
    {
        id: 'linkedin',
        category: 'LinkedIn',
        icon: 'bi-linkedin',
        value: '[Your LinkedIn Profile]',
        note: 'Connect professionally for EdTech and STEM initiatives.',
        url: 'https://linkedin.com/in/your-profile'
    },
    {
        id: 'instagram',
        category: 'Instagram',
        icon: 'bi-instagram',
        value: '[@your_instagram_handle]',
        note: 'Behind-the-scenes robotics builds and student projects.',
        url: 'https://instagram.com/your-handle'
    },
    {
        id: 'blogs',
        category: 'My Blogs',
        icon: 'bi-journal-richtext',
        value: '[Your Educational Blog Title]',
        note: 'Read step-by-step guides on circuits and programming.',
        url: 'https://your-blog-url.example.com'
    },
    {
        id: 'projects',
        category: 'My Projects',
        icon: 'bi-cpu-fill',
        value: '[Your Projects Portfolio]',
        note: 'Explore Arduino prototypes, IoT builds, and coding tools.',
        url: 'https://github.com/your-username'
    }
];

/* ============================================================================
   2. THEME MANAGEMENT (LIGHT / DARK MODE)
   ============================================================================ */
function initThemeManager() {
    const htmlEl = document.documentElement;
    const toggleBtn = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');

    const savedTheme = localStorage.getItem('usmancsr_theme') || 'light';
    applyTheme(savedTheme);

    function applyTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        localStorage.setItem('usmancsr_theme', theme);
        if (themeIcon) {
            themeIcon.className = theme === 'dark' ? 'bi bi-sun-fill text-warning' : 'bi bi-moon-stars-fill';
        }
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const current = htmlEl.getAttribute('data-theme');
            applyTheme(current === 'dark' ? 'light' : 'dark');
        });
    }
}

/* ============================================================================
   3. NAVIGATION BAR & ANIMATED INDICATOR (HOME PAGE)
   ============================================================================ */
function initNavigation() {
    const navMenu = document.getElementById('navMenu');
    const indicator = document.getElementById('navIndicator');
    if (!navMenu || !indicator) return;

    const navLinks = Array.from(navMenu.querySelectorAll('.nav-link'));

    function moveIndicator(targetLink) {
        if (!targetLink || window.innerWidth < 992) {
            indicator.style.width = '0px';
            return;
        }
        const menuRect = navMenu.getBoundingClientRect();
        const linkRect = targetLink.getBoundingClientRect();
        indicator.style.left = `${linkRect.left - menuRect.left}px`;
        indicator.style.width = `${linkRect.width}px`;
    }

    function setActiveLink(link) {
        navLinks.forEach((item) => item.classList.remove('active'));
        link.classList.add('active');
        moveIndicator(link);
    }

    // Initialize position on load & resize
    const initialActive = navMenu.querySelector('.nav-link.active') || navLinks[0];
    setTimeout(() => moveIndicator(initialActive), 100);
    window.addEventListener('resize', () => {
        const currentActive = navMenu.querySelector('.nav-link.active');
        moveIndicator(currentActive);
    });

    // Click handling & mobile collapse close
    const navbarCollapse = document.getElementById('navbarContent');
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            setActiveLink(link);
            if (navbarCollapse && navbarCollapse.classList.contains('show') && window.bootstrap) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });

    // Scroll spy for sections
    const sectionIds = ['home', 'about', 'subjects', 'resources', 'contact'];
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 140;
        for (const id of sectionIds) {
            const section = document.getElementById(id);
            if (section) {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                if (scrollPos >= top && scrollPos < top + height) {
                    const matchingLink = navLinks.find((l) => l.getAttribute('href') === `#${id}`);
                    if (matchingLink && !matchingLink.classList.contains('active')) {
                        setActiveLink(matchingLink);
                    }
                    break;
                }
            }
        }
    });

    // Back-to-top button
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Footer year
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

/* ============================================================================
   4. INTERACTIVE PROFILE 12-BUBBLE ANIMATION (HOME PAGE)
   ============================================================================ */
function initProfileBubbles() {
    const stage = document.getElementById('profileStage');
    const container = document.getElementById('profileBubblesContainer');
    const trigger = document.getElementById('profileTrigger');
    const overlay = document.getElementById('bubbleDetailOverlay');
    const closeBtn = document.getElementById('closeBubbleDetail');

    if (!stage || !container || !trigger) return;

    let hasAutoPlayed = false;
    let isAnimating = false;

    // Render all 12 bubbles around an elliptical orbit
    function renderBubbles() {
        container.innerHTML = '';
        const total = USMAN_PROFILE_CONFIG.length;
        const radiusX = 295; // Horizontal spread on desktop
        const radiusY = 205; // Vertical spread on desktop

        USMAN_PROFILE_CONFIG.forEach((item, index) => {
            const angle = (index / total) * (2 * Math.PI) - Math.PI / 2;
            const tx = Math.round(Math.cos(angle) * radiusX);
            const ty = Math.round(Math.sin(angle) * radiusY);

            const bubbleBtn = document.createElement('button');
            bubbleBtn.type = 'button';
            bubbleBtn.className = 'info-bubble';
            bubbleBtn.style.setProperty('--tx', `${tx}px`);
            bubbleBtn.style.setProperty('--ty', `${ty}px`);
            bubbleBtn.setAttribute('aria-label', `View ${item.category}`);
            bubbleBtn.innerHTML = `<i class="bi ${item.icon}"></i><span>${item.category}</span>`;

            bubbleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                openBubbleModal(item);
            });

            container.appendChild(bubbleBtn);
        });
    }

    // Launch staggered emerge animation
    function launchBubbleAnimation() {
        if (isAnimating) return;
        isAnimating = true;
        const bubbles = Array.from(container.querySelectorAll('.info-bubble'));

        // Reset first so replay is crisp
        bubbles.forEach((b) => b.classList.remove('emerged'));

        setTimeout(() => {
            bubbles.forEach((bubble, idx) => {
                setTimeout(() => {
                    bubble.classList.add('emerged');
                    if (idx === bubbles.length - 1) {
                        isAnimating = false;
                    }
                }, idx * 65);
            });
        }, 80);
    }

    // Open expanded detail card when a bubble is clicked
    function openBubbleModal(item) {
        if (!overlay) return;
        document.getElementById('detailIcon').className = `bi ${item.icon}`;
        document.getElementById('detailCategory').textContent = item.category;
        document.getElementById('detailValue').textContent = item.value;
        document.getElementById('detailNote').textContent = item.note || '';

        const linkEl = document.getElementById('detailLink');
        if (item.url && item.url.trim() !== '') {
            linkEl.href = item.url;
            linkEl.classList.remove('d-none');
        } else {
            linkEl.classList.add('d-none');
        }

        overlay.classList.add('active');
        overlay.setAttribute('aria-hidden', 'false');
    }

    function closeBubbleModal() {
        if (!overlay) return;
        overlay.classList.remove('active');
        overlay.setAttribute('aria-hidden', 'true');
    }

    renderBubbles();

    // Auto-trigger once when profile section scrolls into view
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !hasAutoPlayed) {
                    hasAutoPlayed = true;
                    launchBubbleAnimation();
                }
            });
        },
        { threshold: 0.35 }
    );
    observer.observe(stage);

    // Allow visitors to replay animation anytime by clicking the circular photograph
    trigger.addEventListener('click', () => {
        launchBubbleAnimation();
    });
    trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            launchBubbleAnimation();
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeBubbleModal);
    }
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeBubbleModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeBubbleModal();
    });

    // Populate footer social links from config
    const footerSocials = document.getElementById('footerSocialLinks');
    if (footerSocials) {
        const socialIds = ['youtube', 'twitter', 'linkedin', 'instagram', 'whatsapp'];
        USMAN_PROFILE_CONFIG.filter((i) => socialIds.includes(i.id) && i.url).forEach((s) => {
            const a = document.createElement('a');
            a.href = s.url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.className = 'footer-social-btn';
            a.setAttribute('aria-label', s.category);
            a.title = s.category;
            a.innerHTML = `<i class="bi ${s.icon}"></i>`;
            footerSocials.appendChild(a);
        });
    }
}

/* ============================================================================
   5. SUBJECT-WISE GRADE 1-10 EXPLORER (HOME PAGE)
   ============================================================================ */
function initSubjectGradeExplorer() {
    const gradesGrid = document.getElementById('gradesGrid');
    if (!gradesGrid) return;

    let selectedSubject = 'robotics'; // Default highlight on Robotics where Grade 5 Practical is live
    let selectedGrade = 5;

    const subjectBadge = document.getElementById('explorerSubjectBadge');
    const subjectTitle = document.getElementById('explorerSubjectTitle');
    const gradeHeading = document.getElementById('selectedGradeHeading');
    const gradeStatus = document.getElementById('selectedGradeStatus');
    const theoryLabel = document.getElementById('theoryPathLabel');
    const practicalLabel = document.getElementById('practicalPathLabel');
    const theoryAnchor = document.getElementById('theoryAnchorLink');
    const practicalAnchor = document.getElementById('practicalAnchorLink');
    const practicalLiveBadge = document.getElementById('practicalLiveBadge');

    function renderGradesGrid() {
        gradesGrid.innerHTML = '';
        for (let g = 1; g <= 10; g++) {
            const col = document.createElement('div');
            col.className = 'col-6 col-sm-4 col-md-3 col-lg';

            const isLiveModule = selectedSubject === 'robotics' && g === 5;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `grade-pill-btn ${g === selectedGrade ? 'active' : ''}`;
            btn.innerHTML = `
                <span>Grade ${g}</span>
                ${isLiveModule ? '<span class="live-tag">Practical Live</span>' : ''}
            `;
            btn.addEventListener('click', () => {
                selectedGrade = g;
                renderGradesGrid();
                updateSectionCards();
            });

            col.appendChild(btn);
            gradesGrid.appendChild(col);
        }
    }

    function updateSectionCards() {
        const subjectName = selectedSubject === 'robotics' ? 'Robotics' : 'Computer Science';
        subjectBadge.textContent = `${subjectName.toUpperCase()} CURRICULUM`;
        subjectTitle.textContent = `${subjectName} — Select a Grade (1 to 10)`;
        gradeHeading.textContent = `${subjectName} → Grade ${selectedGrade}`;

        const theoryPath = `${selectedSubject}/grade${selectedGrade}/theory.html`;
        const practicalPath = `${selectedSubject}/grade${selectedGrade}/practical.html`;

        theoryLabel.textContent = theoryPath;
        practicalLabel.textContent = practicalPath;
        theoryAnchor.href = theoryPath;
        practicalAnchor.href = practicalPath;

        const isG5Robotics = selectedSubject === 'robotics' && selectedGrade === 5;
        if (isG5Robotics) {
            gradeStatus.className = 'badge bg-success-subtle text-success-emphasis px-3 py-2 rounded-pill';
            gradeStatus.innerHTML = '<i class="bi bi-check-circle-fill me-1"></i> Grade 5 Practical Active';
            practicalLiveBadge.style.display = 'inline-block';
        } else {
            gradeStatus.className = 'badge bg-secondary-subtle text-secondary-emphasis px-3 py-2 rounded-pill';
            gradeStatus.innerHTML = '<i class="bi bi-clock-history me-1"></i> Planned Architecture';
            practicalLiveBadge.style.display = 'none';
        }

        // Sync switcher buttons
        document.querySelectorAll('[data-switch-subject]').forEach((btn) => {
            btn.classList.toggle('active', btn.getAttribute('data-switch-subject') === selectedSubject);
        });
    }

    function switchSubject(subject) {
        selectedSubject = subject;
        if (subject === 'robotics' && !selectedGrade) selectedGrade = 5;
        renderGradesGrid();
        updateSectionCards();
    }

    document.querySelectorAll('[data-switch-subject]').forEach((btn) => {
        btn.addEventListener('click', () => {
            switchSubject(btn.getAttribute('data-switch-subject'));
        });
    });

    document.querySelectorAll('[data-toggle-grades]').forEach((btn) => {
        btn.addEventListener('click', () => {
            switchSubject(btn.getAttribute('data-toggle-grades'));
            document.getElementById('gradeExplorerPanel').scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    });

    document.querySelectorAll('[data-subject-focus]').forEach((link) => {
        link.addEventListener('click', () => {
            const focus = link.getAttribute('data-subject-focus');
            switchSubject(focus === 'cs' ? 'computer-science' : 'robotics');
        });
    });

    renderGradesGrid();
    updateSectionCards();
}

/* ============================================================================
   6. INTERACTIVE QUESTION BANK & QUIZ ENGINE (GRADE 5 ROBOTICS PRACTICAL)
   ============================================================================ */
class UsmanQuizEngine {
    constructor(config) {
        this.jsonPath = config.jsonPath;
        this.originalQuestions = [];
        this.filteredQuestions = [];
        this.activeQuestions = [];

        // State
        this.mode = 'revision'; // 'revision' | 'quiz'
        this.selectedLevel = 'all';
        this.selectedBatch = 'all';
        this.currentIndex = 0;
        this.globalAnswersShown = false;
        this.individualShown = new Set(); // Question IDs with answer revealed
        this.userResponses = {}; // { [questionId]: { value: string, isCorrect: boolean, checked: boolean } }
        this.quizSubmitted = false;

        this.bindDOM();
        this.loadQuestions();
    }

    bindDOM() {
        // Containers & Alerts
        this.loadingEl = document.getElementById('quizLoadingState');
        this.errorEl = document.getElementById('quizErrorState');
        this.errorMsgEl = document.getElementById('quizErrorMessage');
        this.workspaceEl = document.getElementById('quizWorkspace');
        this.resultsEl = document.getElementById('quizResultsPanel');

        // Header Info
        this.pageTitleEl = document.getElementById('bankTitle');
        this.pageDescEl = document.getElementById('bankDescription');

        // Dashboard Stats
        this.statTotalEl = document.getElementById('statTotal');
        this.statAttemptedEl = document.getElementById('statAttempted');
        this.statCorrectEl = document.getElementById('statCorrect');
        this.statRemainingEl = document.getElementById('statRemaining');
        this.statScoreEl = document.getElementById('statScore');
        this.progressBarEl = document.getElementById('quizProgressBar');
        this.loadedCountBadge = document.getElementById('loadedCountBadge');

        // Controls
        this.modeRevisionBtn = document.getElementById('modeRevisionBtn');
        this.modeQuizBtn = document.getElementById('modeQuizBtn');
        this.levelSelect = document.getElementById('levelFilterSelect');
        this.batchSelect = document.getElementById('batchSizeSelect');
        this.shuffleBtn = document.getElementById('shuffleQuestionsBtn');
        this.toggleAllAnswersBtn = document.getElementById('toggleAllAnswersBtn');
        this.submitQuizBtn = document.getElementById('submitQuizBtn');

        // Question Display
        this.qNumberIndicator = document.getElementById('qNumberIndicator');
        this.answerVisIndicator = document.getElementById('answerVisIndicator');
        this.qTopicBadge = document.getElementById('qTopicBadge');
        this.qLevelBadge = document.getElementById('qLevelBadge');
        this.qTypeBadge = document.getElementById('qTypeBadge');
        this.qContextBox = document.getElementById('qContextBox');
        this.qTextEl = document.getElementById('qText');
        this.qInteractionArea = document.getElementById('qInteractionArea');
        this.toggleSingleAnswerBtn = document.getElementById('toggleSingleAnswerBtn');
        this.checkSingleAnswerBtn = document.getElementById('checkSingleAnswerBtn');
        this.singleAnswerBox = document.getElementById('singleAnswerBox');
        this.singleFeedbackBox = document.getElementById('singleFeedbackBox');

        // Navigation
        this.prevBtn = document.getElementById('prevQuestionBtn');
        this.nextBtn = document.getElementById('nextQuestionBtn');
        this.qPillsContainer = document.getElementById('questionNavPills');

        // Results Buttons
        this.retryQuizBtn = document.getElementById('retryQuizBtn');
        this.reviewAnswersBtn = document.getElementById('reviewAnswersBtn');
        this.backToQuestionsBtn = document.getElementById('backToQuestionsBtn');

        this.attachEvents();
    }

    attachEvents() {
        if (this.modeRevisionBtn) {
            this.modeRevisionBtn.addEventListener('click', () => this.setMode('revision'));
        }
        if (this.modeQuizBtn) {
            this.modeQuizBtn.addEventListener('click', () => this.setMode('quiz'));
        }
        if (this.levelSelect) {
            this.levelSelect.addEventListener('change', (e) => {
                this.selectedLevel = e.target.value;
                this.applyFiltersAndBatch(false);
            });
        }
        if (this.batchSelect) {
            this.batchSelect.addEventListener('change', (e) => {
                this.selectedBatch = e.target.value;
                this.applyFiltersAndBatch(false);
            });
        }
        if (this.shuffleBtn) {
            this.shuffleBtn.addEventListener('click', () => {
                this.applyFiltersAndBatch(true);
            });
        }
        if (this.toggleAllAnswersBtn) {
            this.toggleAllAnswersBtn.addEventListener('click', () => {
                this.globalAnswersShown = !this.globalAnswersShown;
                if (this.globalAnswersShown) {
                    this.activeQuestions.forEach((q) => this.individualShown.add(q.id));
                } else {
                    this.individualShown.clear();
                }
                this.updateToggleAllButtonUI();
                this.renderCurrentQuestion();
            });
        }
        if (this.toggleSingleAnswerBtn) {
            this.toggleSingleAnswerBtn.addEventListener('click', () => {
                const q = this.activeQuestions[this.currentIndex];
                if (!q) return;
                if (this.individualShown.has(q.id)) {
                    this.individualShown.delete(q.id);
                } else {
                    this.individualShown.add(q.id);
                }
                this.renderCurrentQuestion();
            });
        }
        if (this.checkSingleAnswerBtn) {
            this.checkSingleAnswerBtn.addEventListener('click', () => this.checkCurrentAnswer());
        }
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => {
                if (this.currentIndex > 0) {
                    this.currentIndex--;
                    this.renderCurrentQuestion();
                }
            });
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => {
                if (this.currentIndex < this.activeQuestions.length - 1) {
                    this.currentIndex++;
                    this.renderCurrentQuestion();
                }
            });
        }
        if (this.submitQuizBtn) {
            this.submitQuizBtn.addEventListener('click', () => this.submitQuiz());
        }
        if (this.retryQuizBtn) {
            this.retryQuizBtn.addEventListener('click', () => {
                this.resetSession();
                this.resultsEl.classList.add('d-none');
                this.workspaceEl.classList.remove('d-none');
                this.renderAll();
            });
        }
        if (this.reviewAnswersBtn) {
            this.reviewAnswersBtn.addEventListener('click', () => {
                const reviewList = document.getElementById('resultsReviewContainer');
                if (reviewList) {
                    reviewList.classList.remove('d-none');
                    reviewList.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
        if (this.backToQuestionsBtn) {
            this.backToQuestionsBtn.addEventListener('click', () => {
                this.resultsEl.classList.add('d-none');
                this.workspaceEl.classList.remove('d-none');
                this.renderCurrentQuestion();
            });
        }
    }

    async loadQuestions() {
        try {
            const response = await fetch(this.jsonPath);
            if (!response.ok) {
                throw new Error(`HTTP Error ${response.status}: Unable to load ${this.jsonPath}`);
            }
            const data = await response.json();
            if (!data || !Array.isArray(data.questions) || data.questions.length === 0) {
                throw new Error('The question bank JSON file is empty or formatted incorrectly.');
            }

            if (this.pageTitleEl && data.title) this.pageTitleEl.textContent = data.title;
            if (this.pageDescEl && data.description) this.pageDescEl.textContent = data.description;

            this.originalQuestions = data.questions;
            this.loadingEl.classList.add('d-none');
            this.workspaceEl.classList.remove('d-none');

            this.applyFiltersAndBatch(false);
        } catch (error) {
            console.error('UsmanCSR JSON Load Error:', error);
            this.loadingEl.classList.add('d-none');
            this.errorEl.classList.remove('d-none');
            if (this.errorMsgEl) {
                this.errorMsgEl.innerHTML = `
                    <strong>Could not load question bank data.</strong><br>
                    <span class="small">${error.message}</span><br>
                    <span class="small text-muted-custom mt-2 d-inline-block">
                        Note: Please run this portal using a local development server (e.g., VS Code Live Server or <code>python -m http.server</code>) rather than opening <code>file://</code> directly.
                    </span>
                `;
            }
        }
    }

    // Fisher-Yates unbiased shuffle without duplicating or mutating original array
    shuffleArray(array) {
        const copy = [...array];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    resetSession() {
        this.currentIndex = 0;
        this.globalAnswersShown = false;
        this.individualShown.clear();
        this.userResponses = {};
        this.quizSubmitted = false;
        this.updateToggleAllButtonUI();
    }

    applyFiltersAndBatch(shouldShuffle = false) {
        // 1. Filter by Level while preserving original order
        if (this.selectedLevel === 'all') {
            this.filteredQuestions = [...this.originalQuestions];
        } else {
            this.filteredQuestions = this.originalQuestions.filter(
                (q) => q.level && q.level.toLowerCase() === this.selectedLevel.toLowerCase()
            );
        }

        // 2. Shuffle if requested (resets current quiz session)
        let pool = shouldShuffle ? this.shuffleArray(this.filteredQuestions) : [...this.filteredQuestions];

        // 3. Apply Question Batch Size (never duplicate if fewer available)
        if (this.selectedBatch !== 'all') {
            const limit = parseInt(this.selectedBatch, 10);
            if (!isNaN(limit) && limit > 0) {
                pool = pool.slice(0, Math.min(limit, pool.length));
            }
        }

        this.activeQuestions = pool;
        this.resetSession();

        if (this.resultsEl && !this.resultsEl.classList.contains('d-none')) {
            this.resultsEl.classList.add('d-none');
            this.workspaceEl.classList.remove('d-none');
        }

        this.renderAll();
    }

    setMode(newMode) {
        this.mode = newMode;
        this.modeRevisionBtn.classList.toggle('active', newMode === 'revision');
        this.modeQuizBtn.classList.toggle('active', newMode === 'quiz');

        // In Quiz mode, ensure answers start hidden unless already submitted
        if (newMode === 'quiz' && !this.quizSubmitted) {
            this.globalAnswersShown = false;
            this.individualShown.clear();
            this.updateToggleAllButtonUI();
        }

        if (this.submitQuizBtn) {
            this.submitQuizBtn.classList.toggle('d-none', newMode !== 'quiz');
        }
        if (this.toggleAllAnswersBtn) {
            this.toggleAllAnswersBtn.classList.toggle('d-none', newMode === 'quiz' && !this.quizSubmitted);
        }

        this.renderAll();
    }

    updateToggleAllButtonUI() {
        if (!this.toggleAllAnswersBtn) return;
        if (this.globalAnswersShown) {
            this.toggleAllAnswersBtn.innerHTML = '<i class="bi bi-eye-slash-fill me-1"></i> Hide All Answers';
        } else {
            this.toggleAllAnswersBtn.innerHTML = '<i class="bi bi-eye-fill me-1"></i> Show All Answers';
        }
    }

    renderAll() {
        if (this.loadedCountBadge) {
            this.loadedCountBadge.textContent = `${this.activeQuestions.length} Loaded`;
        }
        this.updateDashboardStats();
        this.renderQuestionPills();
        this.renderCurrentQuestion();
    }

    updateDashboardStats() {
        const total = this.activeQuestions.length;
        const responses = Object.values(this.userResponses);
        const attempted = responses.filter((r) => r.value !== '').length;
        const correct = responses.filter((r) => r.checked && r.isCorrect).length;
        const remaining = Math.max(0, total - attempted);
        const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

        if (this.statTotalEl) this.statTotalEl.textContent = total;
        if (this.statAttemptedEl) this.statAttemptedEl.textContent = attempted;
        if (this.statCorrectEl) this.statCorrectEl.textContent = correct;
        if (this.statRemainingEl) this.statRemainingEl.textContent = remaining;
        if (this.statScoreEl) this.statScoreEl.textContent = `${percentage}%`;

        if (this.progressBarEl) {
            const progressPct = total > 0 ? Math.round(((this.currentIndex + 1) / total) * 100) : 0;
            this.progressBarEl.style.width = `${progressPct}%`;
        }
    }

    renderQuestionPills() {
        if (!this.qPillsContainer) return;
        this.qPillsContainer.innerHTML = '';

        this.activeQuestions.forEach((q, idx) => {
            const pill = document.createElement('button');
            pill.type = 'button';
            pill.className = 'q-nav-pill';
            pill.textContent = idx + 1;

            if (idx === this.currentIndex) pill.classList.add('current');

            const resp = this.userResponses[q.id];
            if (resp && resp.value !== '') {
                if (resp.checked) {
                    pill.classList.add(resp.isCorrect ? 'answered-correct' : 'answered-incorrect');
                } else {
                    pill.classList.add('attempted');
                }
            }

            pill.addEventListener('click', () => {
                this.currentIndex = idx;
                this.renderCurrentQuestion();
            });

            this.qPillsContainer.appendChild(pill);
        });
    }

    normalizeAnswer(str) {
        return String(str || '')
            .trim()
            .toLowerCase()
            .replace(/[.]+$/, '')
            .replace(/\s+/g, ' ');
    }

    evaluateAnswer(question, userValue) {
        const cleanedUser = this.normalizeAnswer(userValue);
        if (!cleanedUser) return false;

        const validList = [question.answer, ...(question.acceptedAnswers || [])].map((a) =>
            this.normalizeAnswer(a)
        );
        return validList.includes(cleanedUser);
    }

    checkCurrentAnswer() {
        const q = this.activeQuestions[this.currentIndex];
        if (!q) return;

        const existing = this.userResponses[q.id];
        if (!existing || !existing.value || existing.value.trim() === '') {
            this.singleFeedbackBox.className = 'feedback-banner incorrect mt-3';
            this.singleFeedbackBox.innerHTML = '<i class="bi bi-exclamation-circle-fill me-2"></i>Please select or enter an answer first before checking.';
            this.singleFeedbackBox.classList.remove('d-none');
            return;
        }

        const isCorrect = this.evaluateAnswer(q, existing.value);
        this.userResponses[q.id] = {
            value: existing.value,
            isCorrect,
            checked: true
        };

        this.updateDashboardStats();
        this.renderQuestionPills();
        this.renderCurrentQuestion();
    }

    renderCurrentQuestion() {
        const total = this.activeQuestions.length;
        if (total === 0) {
            this.qTextEl.textContent = 'No questions match the selected filter criteria.';
            this.qInteractionArea.innerHTML = '';
            return;
        }

        const q = this.activeQuestions[this.currentIndex];
        const isAnswerVisible = this.individualShown.has(q.id) || this.quizSubmitted;
        const resp = this.userResponses[q.id] || { value: '', isCorrect: false, checked: false };

        // Update indicators
        this.qNumberIndicator.textContent = `Question ${this.currentIndex + 1} of ${total}`;
        this.answerVisIndicator.innerHTML = isAnswerVisible
            ? '<i class="bi bi-eye-fill text-success me-1"></i> Answer Visible'
            : '<i class="bi bi-eye-slash-fill text-muted-custom me-1"></i> Answer Hidden';

        this.qTopicBadge.textContent = q.topic;
        this.qLevelBadge.textContent = `Level: ${q.level}`;
        this.qLevelBadge.className = `level-badge level-${q.level}`;

        const typeLabels = {
            mcq: 'Multiple Choice',
            truefalse: 'True / False',
            short: 'Short Answer',
            fillblank: 'Fill in the Blank'
        };
        this.qTypeBadge.textContent = typeLabels[q.type] || 'Practice Question';

        // Context / Concept / Activity note if present
        if (q.context && q.context.trim() !== '') {
            this.qContextBox.textContent = q.context;
            this.qContextBox.classList.remove('d-none');
        } else {
            this.qContextBox.classList.add('d-none');
        }

        this.qTextEl.textContent = q.question;

        // Render Interaction Controls
        this.qInteractionArea.innerHTML = '';

        if (q.type === 'mcq' || q.type === 'truefalse') {
            const optionsList = document.createElement('div');
            optionsList.className = 'd-grid gap-2';

            const markers = ['A', 'B', 'C', 'D', 'E'];
            (q.options || []).forEach((opt, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'option-item';

                const isSelected = resp.value === opt;
                if (isSelected) btn.classList.add('selected');

                // Highlight correctness if checked in Quiz mode or if Answer is revealed
                if ((resp.checked || isAnswerVisible) && this.normalizeAnswer(opt) === this.normalizeAnswer(q.answer)) {
                    btn.classList.add('correct-option');
                } else if (resp.checked && isSelected && !resp.isCorrect) {
                    btn.classList.add('incorrect-option');
                }

                btn.innerHTML = `
                    <span class="option-marker">${markers[idx] || idx + 1}</span>
                    <span>${opt}</span>
                `;

                btn.addEventListener('click', () => {
                    if (this.quizSubmitted) return;
                    this.userResponses[q.id] = {
                        value: opt,
                        isCorrect: this.evaluateAnswer(q, opt),
                        checked: false
                    };
                    this.updateDashboardStats();
                    this.renderQuestionPills();
                    this.renderCurrentQuestion();
                });

                optionsList.appendChild(btn);
            });

            this.qInteractionArea.appendChild(optionsList);
        } else {
            // Short Answer or Fill in the Blank
            const inputGroup = document.createElement('div');
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'form-control short-answer-input';
            input.placeholder = q.type === 'fillblank' ? 'Type the missing word or phrase...' : 'Type your answer here...';
            input.value = resp.value || '';
            input.disabled = this.quizSubmitted;

            input.addEventListener('input', (e) => {
                this.userResponses[q.id] = {
                    value: e.target.value,
                    isCorrect: this.evaluateAnswer(q, e.target.value),
                    checked: false
                };
                this.updateDashboardStats();
                this.renderQuestionPills();
            });

            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && this.mode === 'quiz') {
                    e.preventDefault();
                    this.checkCurrentAnswer();
                }
            });

            inputGroup.appendChild(input);
            this.qInteractionArea.appendChild(inputGroup);
        }

        // Mode-specific action buttons
        if (this.mode === 'revision') {
            this.toggleSingleAnswerBtn.classList.remove('d-none');
            this.checkSingleAnswerBtn.classList.add('d-none');
            this.toggleSingleAnswerBtn.innerHTML = isAnswerVisible
                ? '<i class="bi bi-eye-slash me-1"></i> Hide Answer'
                : '<i class="bi bi-eye me-1"></i> Show Answer';
        } else {
            // Quiz Mode: Do not allow revealing answers before submission unless already checked/submitted
            this.toggleSingleAnswerBtn.classList.toggle('d-none', !this.quizSubmitted);
            this.checkSingleAnswerBtn.classList.toggle('d-none', this.quizSubmitted);
        }

        // Feedback Banner in Quiz Mode
        if (this.mode === 'quiz' && resp.checked) {
            this.singleFeedbackBox.classList.remove('d-none');
            if (resp.isCorrect) {
                this.singleFeedbackBox.className = 'feedback-banner correct mt-3';
                this.singleFeedbackBox.innerHTML = `
                    <i class="bi bi-check-circle-fill me-2"></i>Correct! Well done.
                    ${q.explanation ? `<div class="small fw-normal mt-1">${q.explanation}</div>` : ''}
                `;
            } else {
                this.singleFeedbackBox.className = 'feedback-banner incorrect mt-3';
                this.singleFeedbackBox.innerHTML = `
                    <i class="bi bi-x-circle-fill me-2"></i>Incorrect. Correct Answer: <strong>${q.answer}</strong>
                    ${q.explanation ? `<div class="small fw-normal mt-1">${q.explanation}</div>` : ''}
                `;
            }
        } else {
            this.singleFeedbackBox.classList.add('d-none');
        }

        // Answer Reveal Box (Revision Mode or Post-Quiz Review)
        if (isAnswerVisible && !(this.mode === 'quiz' && resp.checked && !this.quizSubmitted)) {
            this.singleAnswerBox.classList.remove('d-none');
            this.singleAnswerBox.innerHTML = `
                <div class="fw-bold text-success mb-1">
                    <i class="bi bi-check-circle-fill me-1"></i> Correct Answer: ${q.answer}
                </div>
                ${q.explanation ? `<div class="small text-secondary">${q.explanation}</div>` : ''}
            `;
        } else {
            this.singleAnswerBox.classList.add('d-none');
        }

        // Prev / Next disabled states
        this.prevBtn.disabled = this.currentIndex === 0;
        this.nextBtn.disabled = this.currentIndex === total - 1;

        // Update progress bar
        if (this.progressBarEl) {
            const pct = Math.round(((this.currentIndex + 1) / total) * 100);
            this.progressBarEl.style.width = `${pct}%`;
        }
        this.renderQuestionPills();
    }

    submitQuiz() {
        this.quizSubmitted = true;

        let correctCount = 0;
        let incorrectCount = 0;
        let unansweredCount = 0;

        this.activeQuestions.forEach((q) => {
            const resp = this.userResponses[q.id];
            if (!resp || !resp.value || resp.value.trim() === '') {
                unansweredCount++;
                this.userResponses[q.id] = { value: '', isCorrect: false, checked: true };
            } else {
                const isCorrect = this.evaluateAnswer(q, resp.value);
                this.userResponses[q.id] = { value: resp.value, isCorrect, checked: true };
                if (isCorrect) correctCount++;
                else incorrectCount++;
            }
        });

        const total = this.activeQuestions.length;
        const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

        // Performance Category Message
        let performanceMsg = 'Keep Practising!';
        let badgeClass = 'text-danger';
        if (percentage >= 90) {
            performanceMsg = 'Excellent!';
            badgeClass = 'text-success';
        } else if (percentage >= 75) {
            performanceMsg = 'Very Good!';
            badgeClass = 'text-primary';
        } else if (percentage >= 50) {
            performanceMsg = 'Good Effort!';
            badgeClass = 'text-warning';
        }

        // Populate Results Dashboard
        document.getElementById('resTotal').textContent = total;
        document.getElementById('resCorrect').textContent = correctCount;
        document.getElementById('resIncorrect').textContent = incorrectCount;
        document.getElementById('resUnanswered').textContent = unansweredCount;
        document.getElementById('resPercentage').textContent = `${percentage}%`;

        const msgEl = document.getElementById('resPerformanceMsg');
        msgEl.textContent = performanceMsg;
        msgEl.className = `display-6 fw-bold mb-2 ${badgeClass}`;

        // Render Detailed Question Review
        const reviewList = document.getElementById('resultsReviewList');
        reviewList.innerHTML = '';

        this.activeQuestions.forEach((q, idx) => {
            const r = this.userResponses[q.id];
            const statusBadge = !r.value
                ? '<span class="badge bg-secondary">Unanswered</span>'
                : r.isCorrect
                ? '<span class="badge bg-success">Correct</span>'
                : '<span class="badge bg-danger">Incorrect</span>';

            const card = document.createElement('div');
            card.className = 'glass-card p-3 mb-3';
            card.innerHTML = `
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span class="small fw-bold text-muted-custom">Q${idx + 1} • ${q.topic}</span>
                    ${statusBadge}
                </div>
                <p class="fw-bold mb-2">${q.question}</p>
                <div class="small">
                    <span class="text-muted-custom">Your Answer:</span>
                    <strong class="${r.isCorrect ? 'text-success' : 'text-danger'}">${r.value || 'Not answered'}</strong>
                </div>
                <div class="small mt-1">
                    <span class="text-muted-custom">Correct Answer:</span>
                    <strong class="text-success">${q.answer}</strong>
                </div>
                ${q.explanation ? `<div class="small text-muted-custom mt-1 fst-italic">${q.explanation}</div>` : ''}
            `;
            reviewList.appendChild(card);
        });

        this.updateDashboardStats();
        this.workspaceEl.classList.add('d-none');
        this.resultsEl.classList.remove('d-none');
        this.resultsEl.scrollIntoView({ behavior: 'smooth' });
    }
}

/* ============================================================================
   7. INITIALIZATION ENTRY POINT
   ============================================================================ */
document.addEventListener('DOMContentLoaded', () => {
    initThemeManager();
    initNavigation();

    const pageType = document.body.getAttribute('data-page');
    if (pageType === 'home') {
        initProfileBubbles();
        initSubjectGradeExplorer();
    } else if (pageType === 'quiz-dashboard') {
        const jsonPath = document.body.getAttribute('data-json-path');
        if (jsonPath) {
            window.usmanQuiz = new UsmanQuizEngine({ jsonPath });
        }
    }
});