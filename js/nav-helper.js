/* ==========================================================================
   EDUCHRONIX LMS &mdash; MULTI-PAGE NAVIGATION, DATA & ACCOUNT HELPER
   ========================================================================== */

// Helper to parse URL Query Parameters
function getUrlParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    courseId: params.get('course') || '',
    batchId: params.get('batch') || '',
    subjectId: params.get('subject') || '',
    chapterId: params.get('chapter') || '',
    lectureId: params.get('lecture') || '',
    search: params.get('q') || ''
  };
}

function getDataObj() {
  if (typeof window !== 'undefined' && window.DATA) return window.DATA;
  if (typeof DATA !== 'undefined') return DATA;
  return null;
}

// Data Lookup Helpers
function getCourse(courseId) {
  const data = getDataObj();
  if (!data || !data.courses) return null;
  return data.courses.find(c => c.id === courseId) || null;
}

function getBatch(course, batchId) {
  if (!course || !course.batches) return null;
  return course.batches.find(b => b.id === batchId) || null;
}

function getSubject(course, batch, subjectId) {
  if (batch && batch.subjects) {
    const s = batch.subjects.find(item => item.id === subjectId);
    if (s) return s;
  }
  if (course && course.subjects) {
    const s = course.subjects.find(item => item.id === subjectId);
    if (s) return s;
  }
  return null;
}

function getChapter(subject, chapterId) {
  if (!subject || !subject.chapters) return null;
  return subject.chapters.find(ch => ch.id === chapterId) || null;
}

function getLecture(chapter, lectureId) {
  if (!chapter || !chapter.lectures) return null;
  return chapter.lectures.find(l => l.id === lectureId) || chapter.lectures[0] || null;
}

// Extract YouTube ID safely
function extractYouTubeId(url) {
  if (!url) return '';
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : '';
}

// ── RENDER HEADER, BREADCRUMBS & ACCOUNT MODAL ──
function initPageHeader(breadcrumbs = [], backUrl = '') {
  const backBtn = document.getElementById('backBtn');
  if (backBtn) {
    if (backUrl) {
      backBtn.classList.remove('hidden');
      backBtn.classList.add('flex');
      backBtn.onclick = () => {
        if (window.history.length > 1) {
          window.history.back();
        } else {
          window.location.href = backUrl;
        }
      };
    } else {
      backBtn.classList.add('hidden');
      backBtn.classList.remove('flex');
    }
  }

  const breadcrumbsBar = document.getElementById('breadcrumbsBar');
  if (breadcrumbsBar && breadcrumbs.length > 0) {
    let html = '';
    breadcrumbs.forEach((item, index) => {
      const isLast = index === breadcrumbs.length - 1;
      if (item.url && !isLast) {
        html += `<a href="${item.url}" class="hover:text-[#F9D2BA] transition-colors">${item.label}</a>`;
      } else {
        html += `<span class="${isLast ? 'text-[#F9D2BA] font-bold' : ''}">${item.label}</span>`;
      }
      if (!isLast) {
        html += `<i class="fa-solid fa-chevron-right text-[9px] text-[#D8C4B6]/50"></i>`;
      }
    });
    breadcrumbsBar.innerHTML = html;
  }

  // Global search input listener
  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && searchInput.value.trim()) {
        const q = searchInput.value.trim().toLowerCase();
        window.location.href = `index.html?q=${encodeURIComponent(q)}`;
      }
    });
  }

  // Check Auth Guard for First Time Visitors
  checkAuthGuard();

  // Synchronize User Profile in Header & Injected Account Modal
  syncHeaderUserProfile();
}

// Auth Guard logic
function checkAuthGuard() {
  const isLoginPage = window.location.pathname.endsWith('login.html') || window.location.href.includes('login.html');
  if (isLoginPage) return;

  const saved = localStorage.getItem('educhronix_user');
  let user = null;
  if (saved) {
    try {
      user = JSON.parse(saved);
    } catch (e) {}
  }

  // If user is not logged in, redirect to login gateway
  if (!user || !user.isLoggedIn) {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const currentQuery = window.location.search || '';
    const fullReturn = (currentPath === '' || currentPath === '/') ? 'index.html' : (currentPath + currentQuery);
    window.location.replace(`login.html?returnUrl=${encodeURIComponent(fullReturn)}`);
  }
}

// Universal Account Modal and Profile Sync
function syncHeaderUserProfile() {
  const saved = localStorage.getItem('educhronix_user');
  let user = null;
  if (saved) {
    try {
      user = JSON.parse(saved);
    } catch (e) {}
  }

  // Update Header Elements
  const nameEl = document.getElementById('headerCadetName');
  const batchEl = document.getElementById('headerCadetBatch');
  if (nameEl) nameEl.textContent = (user && user.name) ? user.name : 'Topu Cadet';
  if (batchEl) batchEl.innerHTML = `<i class="fa-solid fa-circle-check text-[8px]"></i> ${(user && user.school) ? user.school : 'Active Cadet'}`;

  // Make all profile elements click to open Account Modal
  const profileBoxes = document.querySelectorAll('.header-profile-link, [data-profile-box]');
  profileBoxes.forEach(box => {
    box.style.cursor = 'pointer';
    box.onclick = (e) => {
      e.preventDefault();
      openAccountModal();
    };
  });

  // Inject Universal Account Modal into DOM if missing
  injectAccountModal(user);
}

function injectAccountModal(user) {
  if (document.getElementById('cadetAccountModal')) {
    updateModalContent(user);
    return;
  }

  const modalHtml = `
    <div id="cadetAccountModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs hidden transition-all opacity-0">
      <div class="glass-card rounded-3xl p-6 sm:p-8 max-w-md w-full border border-[#F9D2BA]/30 shadow-2xl space-y-6 relative transform scale-95 transition-all" id="accountModalBox">
        
        <!-- Close Button -->
        <button onclick="closeAccountModal()" class="absolute top-4 right-4 text-[#D8C4B6] hover:text-[#F9D2BA] p-2 rounded-full hover:bg-[#153326] transition-colors cursor-pointer">
          <i class="fa-solid fa-xmark text-lg"></i>
        </button>

        <!-- Top User Header -->
        <div class="flex items-center gap-4 border-b border-[#F9D2BA]/15 pb-5">
          <div class="w-14 h-14 rounded-full bg-gradient-to-tr from-[#5E3122] to-[#1D4533] text-[#F9D2BA] border-2 border-[#F9D2BA]/40 flex items-center justify-center text-2xl font-bold shadow-md shrink-0">
            <i class="fa-solid fa-user-graduate"></i>
          </div>
          <div class="min-w-0">
            <h3 class="font-display font-extrabold text-lg sm:text-xl text-[#F7EAE0] truncate" id="modalUserName">Topu Cadet</h3>
            <p class="text-xs text-[#F9D2BA] font-semibold flex items-center gap-1.5 mt-0.5" id="modalUserHandle">
              <i class="fa-solid fa-at text-[10px]"></i>
              <span id="modalHandleText">cadet_topu</span>
            </p>
          </div>
        </div>

        <!-- Cadet Info Grid -->
        <div class="space-y-3 bg-[#0D2218] p-4 rounded-2xl border border-[#F9D2BA]/15 text-xs">
          <div class="flex items-center justify-between">
            <span class="text-[#D8C4B6] flex items-center gap-1.5"><i class="fa-solid fa-school text-[#F9D2BA]"></i> School / College:</span>
            <span class="font-bold text-[#F7EAE0]" id="modalUserSchool">Cadet Academy</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-[#D8C4B6] flex items-center gap-1.5"><i class="fa-solid fa-shield-halved text-[#F9D2BA]"></i> Cadet Status:</span>
            <span class="px-2.5 py-0.5 rounded-full bg-[#1D4533] text-[#F9D2BA] font-extrabold text-[10px] border border-[#F9D2BA]/30">Active Cadet</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-[#D8C4B6] flex items-center gap-1.5"><i class="fa-solid fa-envelope text-[#F9D2BA]"></i> Email / Account:</span>
            <span class="font-bold text-[#F7EAE0] truncate max-w-[180px]" id="modalUserEmail">student@educhronix.edu</span>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="space-y-2 pt-1">
          <button onclick="handleUserSignOut()" class="w-full py-3 rounded-full bg-[#5E3122] hover:bg-[#79402D] text-[#F7EAE0] text-xs font-extrabold border border-[#F9D2BA]/30 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]">
            <i class="fa-solid fa-arrow-right-from-bracket text-xs text-[#F9D2BA]"></i>
            <span>Sign Out (লগআউট)</span>
          </button>
          
          <button onclick="window.location.href='login.html'" class="w-full py-2.5 rounded-full bg-[#153326] hover:bg-[#1D4533] text-[#D8C4B6] hover:text-[#F7EAE0] text-xs font-bold border border-[#F9D2BA]/20 transition-all flex items-center justify-center gap-2 cursor-pointer">
            <i class="fa-solid fa-user-gear text-xs text-[#F9D2BA]"></i>
            <span>Switch Account / Sign In</span>
          </button>
        </div>

      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHtml);
  updateModalContent(user);

  // Close modal when clicking backdrop
  const modal = document.getElementById('cadetAccountModal');
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeAccountModal();
  });
}

function updateModalContent(user) {
  const nameEl = document.getElementById('modalUserName');
  const handleEl = document.getElementById('modalHandleText');
  const schoolEl = document.getElementById('modalUserSchool');
  const emailEl = document.getElementById('modalUserEmail');

  if (nameEl) nameEl.textContent = (user && user.name) ? user.name : 'Zaman Topu';
  if (handleEl) handleEl.textContent = (user && user.username) ? user.username : 'cadet_topu';
  if (schoolEl) schoolEl.textContent = (user && user.school) ? user.school : 'Cadet Academy';
  if (emailEl) emailEl.textContent = (user && user.email) ? user.email : 'topu@educhronix.edu';
}

function openAccountModal() {
  const modal = document.getElementById('cadetAccountModal');
  const box = document.getElementById('accountModalBox');
  if (!modal) return;

  const saved = localStorage.getItem('educhronix_user');
  if (!saved) {
    window.location.href = 'login.html';
    return;
  }

  modal.classList.remove('hidden');
  setTimeout(() => {
    modal.classList.remove('opacity-0');
    if (box) {
      box.classList.remove('scale-95');
      box.classList.add('scale-100');
    }
  }, 10);
}

function closeAccountModal() {
  const modal = document.getElementById('cadetAccountModal');
  const box = document.getElementById('accountModalBox');
  if (!modal) return;

  modal.classList.add('opacity-0');
  if (box) {
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
  setTimeout(() => {
    modal.classList.add('hidden');
  }, 200);
}

function handleUserSignOut() {
  if (typeof logoutCadet === 'function') {
    logoutCadet();
  } else {
    localStorage.removeItem('educhronix_user');
    window.location.href = 'login.html?logout=true';
  }
}
