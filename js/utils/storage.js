/**
 * LocalStorage & SessionStorage Manager Utility
 */

export function loadProfileData() {
  const savedHeadline = localStorage.getItem('portfolio_headline');
  const savedText = localStorage.getItem('portfolio_text');
  const savedSkills = localStorage.getItem('portfolio_skills');

  if (savedHeadline) {
    const headlineEl = document.getElementById('aboutHeadlineDisplay');
    if (headlineEl) headlineEl.innerText = `"${savedHeadline}"`;
  }
  if (savedText) {
    const textEl = document.getElementById('aboutTextDisplay');
    if (textEl) textEl.innerText = savedText;
  }
  if (savedSkills) {
    try {
      const tagsArr = JSON.parse(savedSkills);
      const tagsContainer = document.getElementById('skillsTagsContainer');
      if (tagsContainer && Array.isArray(tagsArr)) {
        tagsContainer.innerHTML = '';
        tagsArr.forEach(st => {
          const span = document.createElement('span');
          span.className = 'tag';
          span.innerHTML = `<i class="fa-solid fa-check"></i> ${st}`;
          tagsContainer.appendChild(span);
        });
      }
    } catch (e) {
      console.error('Failed to parse saved skills tags:', e);
    }
  }
}

export function saveProfileData(headline, text, skillsStr) {
  if (headline) {
    document.getElementById('aboutHeadlineDisplay').innerText = `"${headline}"`;
    localStorage.setItem('portfolio_headline', headline);
  }
  if (text) {
    document.getElementById('aboutTextDisplay').innerText = text;
    localStorage.setItem('portfolio_text', text);
  }
  if (skillsStr) {
    const tagsContainer = document.getElementById('skillsTagsContainer');
    const tagsArr = skillsStr.split(',').map(s => s.trim()).filter(Boolean);
    if (tagsContainer) {
      tagsContainer.innerHTML = '';
      tagsArr.forEach(st => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.innerHTML = `<i class="fa-solid fa-check"></i> ${st}`;
        tagsContainer.appendChild(span);
      });
    }
    localStorage.setItem('portfolio_skills', JSON.stringify(tagsArr));
  }
}

export function isAdminLoggedIn() {
  return sessionStorage.getItem('isAdminLoggedIn') === 'true';
}

export function setAdminLoginState(isLoggedIn) {
  if (isLoggedIn) {
    sessionStorage.setItem('isAdminLoggedIn', 'true');
  } else {
    sessionStorage.removeItem('isAdminLoggedIn');
  }
}
