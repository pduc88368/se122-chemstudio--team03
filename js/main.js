// TASK-08. Menu reflects the session supplied by TASK-26, never grants access.
(() => {
  'use strict';
  const root = new URL('../', document.currentScript.src);
  const roles = {
    guest: 'Khách', student: 'Sinh viên', teacher: 'Giảng viên', admin: 'Quản trị viên'
  };
  const menus = {
    guest: ['index', 'courses', 'molecule-library', 'login', 'register'],
    student: ['lesson-view', 'equation-balancer', 'practice', 'exam-taking', 'my-progress'],
    teacher: ['lesson-editor', 'molecule-editor', 'assignment-manager', 'class-stats'],
    admin: ['admin-dashboard', 'admin-users', 'admin-topics']
  };
  const pages = {
    index: 'Trang chủ', courses: 'Khóa học', 'molecule-library': 'Thư viện phân tử',
    login: 'Đăng nhập', register: 'Đăng ký', 'forgot-password': 'Quên mật khẩu',
    'lesson-view': 'Học bài', 'equation-balancer': 'Cân bằng phương trình',
    practice: 'Bài tập', 'exam-taking': 'Đề kiểm tra', 'my-progress': 'Tiến độ',
    'lesson-editor': 'Bài giảng', 'molecule-editor': 'Mô hình phân tử',
    'assignment-manager': 'Bài tập và đề thi', 'class-stats': 'Thống kê lớp',
    'admin-dashboard': 'Bảng điều khiển', 'admin-users': 'Tài khoản',
    'admin-topics': 'Chương', profile: 'Hồ sơ', settings: 'Cài đặt',
    notifications: 'Thông báo', 403: 'Không có quyền truy cập', 404: 'Không tìm thấy trang'
  };
  const paths = {
    menu: 'M3 5h18M3 12h18M3 19h18', close: 'M5 5l14 14M5 19L19 5',
    book: 'M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2zM12 6v15',
    atom: 'M10 7l-5 9m9-9 5 9M9 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0M1 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0M17 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
    list: 'M4 3h16v18H4zM8 8h8M8 12h8M8 16h4',
    chart: 'M4 20V9m8 11V4m8 16v-7', profile: 'M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0',
    bell: 'M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3zM10 20q2 3 4 0',
    home: 'M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7',
    exit: 'M10 3H4v18h6M9 12h13m-5-5 5 5-5 5',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    flask: 'M8 3h8m-6 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8'
  };
  const icon = name => '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[name]+'"/></svg>';
  const icons = {
    index:'home', courses:'book', 'molecule-library':'atom', login:'profile', register:'list',
    'lesson-view':'book', 'lesson-editor':'book', 'molecule-editor':'atom', 'equation-balancer':'atom',
    practice:'flask', 'my-progress':'chart', 'class-stats':'chart', 'admin-users':'profile',
    'admin-dashboard':'grid', 'admin-topics':'book', notifications:'bell', profile:'profile', settings:'grid'
  };
  let dispose = () => {};
  let timer;
  function toast(message, kind = 'info') {
    const box = document.getElementById('cs-toast');
    if (!box) return;
    clearTimeout(timer);
    box.hidden = false;
    box.dataset.kind = kind;
    box.querySelector('span').textContent = String(message);
    if (kind !== 'error') timer = setTimeout(() => { box.hidden = true; }, 5000);
  }

  function mount({role = 'guest', onLogout, preview = false, page} = {}) {
    const main = document.querySelector('main');
    if (!main) throw new Error('Thiếu phần tử main');
    dispose();
    if (!Object.hasOwn(roles, role)) role = 'guest';
    const signedIn = role !== 'guest';
    const current = page || location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
    const url = key => preview ? '#' + key :
      new URL((key === 'index' ? '' : 'pages/') + key + '.html', root).href;
    const link = key => '<a href="'+url(key)+'"'+(key === current ? ' aria-current="page"' : '')+'>'+icon(icons[key] || 'list')+pages[key]+'</a>';
    const brand = '<a class="cs-brand" href="'+url('index')+'">'+icon('flask')+'ChemStudio</a>';
    const account = signedIn ? '<details class="cs-account"><summary>'+icon('profile')+roles[role]+'</summary><div>'+
      link('profile')+link('settings')+'<button type="button" data-exit>'+icon('exit')+'Đăng xuất</button></div></details>' : '';
    const nav = '<nav aria-label="Điều hướng chính"><strong>'+roles[role]+'</strong>'+menus[role].map(link).join('')+'</nav>';
    main.id ||= 'cs-main';
    main.tabIndex = -1;
    const wrapper = document.createElement('div');
    wrapper.className = 'cs-layout';
    wrapper.innerHTML = `
      <a class="cs-skip">Đến nội dung chính</a>
      <header class="cs-header">
        <button type="button" class="cs-trigger" aria-label="Mở menu" aria-controls="cs-drawer" aria-expanded="false">${icon('menu')}</button>
        ${brand}<div class="cs-tools">${signedIn ? link('notifications') + account : link('login')}</div>
      </header>
      <aside class="cs-side">${nav}</aside>
      <dialog id="cs-drawer" aria-label="Menu">
        <button type="button" aria-label="Đóng menu" autofocus>${icon('close')}</button>${nav}
      </dialog>
      <div class="cs-content">
        <nav class="cs-crumb" aria-label="Đường dẫn"><a href="${url('index')}">Trang chủ</a></nav>
      </div>
      <footer class="cs-footer"><span>ChemStudio · Nhóm 03</span><a href="#cs-top">Về đầu trang ↑</a></footer>
      <div aria-live="polite" aria-atomic="true"><div class="toast" id="cs-toast" hidden>
        <span></span><button type="button" aria-label="Đóng thông báo">${icon('close')}</button>
      </div></div>`;
    const find = selector => wrapper.querySelector(selector);
    find('.cs-header').id = 'cs-top';
    find('.cs-skip').href = '#' + main.id;
    const crumb = find('.cs-crumb');
    if (current === 'index') crumb.firstChild.setAttribute('aria-current','page');
    else {
      const title = document.createElement('span');
      title.textContent = Object.hasOwn(pages,current) ? pages[current] : document.title;
      title.setAttribute('aria-current','page');
      crumb.append(' / ', title);
    }
    main.before(wrapper);
    find('.cs-content').append(main);
    const drawer = find('dialog');
    const trigger = find('.cs-trigger');
    const details = find('details');
    const desktop = matchMedia('(min-width: 961px)');
    function hideAccount(event) {
      if (details && !details.contains(event.target)) details.open = false;
    }
    function onKey(event) {
      if (event.key === 'Escape' && details?.open) {
        details.open = false;
        details.querySelector('summary').focus();
      }
    }
    const resize = () => { if (desktop.matches && drawer.open) drawer.close(); };
    trigger.onclick = () => {
      drawer.showModal();
      trigger.setAttribute('aria-expanded','true');
    };
    drawer.onclick = e => {
      if (e.target === drawer || e.target.closest('button,a')) drawer.close();
    };
    drawer.onclose = () => trigger.setAttribute('aria-expanded','false');
    find('#cs-toast button').onclick = () => { find('#cs-toast').hidden = true; };
    if (signedIn) {
      find('[data-exit]').onclick = () => {
        details.open = false;
        if (typeof onLogout === 'function') onLogout();
        else toast('Chưa kết nối chức năng đăng xuất.', 'error');
      };
    }
    desktop.addEventListener('change',resize);
    document.addEventListener('click',hideAccount);
    document.addEventListener('focusin',hideAccount);
    document.addEventListener('keydown',onKey);
    dispose = () => {
      clearTimeout(timer);
      desktop.removeEventListener('change',resize);
      document.removeEventListener('click',hideAccount);
      document.removeEventListener('focusin',hideAccount);
      document.removeEventListener('keydown',onKey);
      wrapper.replaceWith(main);
    };
  }
  window.ChemLayout = {mount, toast, pages, roles, menus};
})();
