/* ==========================================================================
   EDUCHRONIX LMS &mdash; MULTI-PAGE NAVIGATION & DATA HELPER
   Optimized for ultra-fast rendering on all low-end & high-end devices.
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
  // Check if subject is inside batch
  if (batch && batch.subjects) {
    const s = batch.subjects.find(item => item.id === subjectId);
    if (s) return s;
  }
  // Check if subject is directly inside course (like MTM)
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

// Render Header & Breadcrumbs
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

  // Check if first-time visitor needs to log in
  checkAuthGuard();

  // Synchronize User Profile in Header
  syncHeaderUserProfile();
}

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

function syncHeaderUserProfile() {
  const saved = localStorage.getItem('educhronix_user');
  let user = { name: 'Topu Cadet', batch: 'Method Cadet' };
  if (saved) {
    try {
      user = JSON.parse(saved);
    } catch (e) {}
  }

  const profileBoxes = document.querySelectorAll('.header-profile-link, [data-profile-box]');
  profileBoxes.forEach(box => {
    box.style.cursor = 'pointer';
    box.onclick = () => { window.location.href = 'login.html'; };
  });

  const nameEl = document.getElementById('headerCadetName');
  const batchEl = document.getElementById('headerCadetBatch');
  if (nameEl) nameEl.textContent = user.name || 'Topu Cadet';
  if (batchEl) batchEl.innerHTML = `<i class="fa-solid fa-circle-check text-[8px]"></i> ${user.school || user.batch || 'Method Cadet'}`;
}


