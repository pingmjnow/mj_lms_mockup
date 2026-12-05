/* ==========================================================================
   DentaLearn — Milestone 0 prototype behaviour
   Vanilla JS only. No build step. No third-party requests.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ icons */

  var ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
    palette: '<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.12a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C21.97 6.01 17.46 2 12 2z"/>' +
      '<circle cx="13.5" cy="6.5" r="1" fill="currentColor" stroke="none"/><circle cx="17.5" cy="10.5" r="1" fill="currentColor" stroke="none"/>' +
      '<circle cx="8.5" cy="7.5" r="1" fill="currentColor" stroke="none"/><circle cx="6.5" cy="12.5" r="1" fill="currentColor" stroke="none"/>',
    book: '<path d="M20 4H7.5A2.5 2.5 0 0 0 5 6.5v13A2.5 2.5 0 0 1 7.5 17H20z"/><path d="M5 6.5v13"/>',
    video: '<rect x="2.5" y="6" width="13" height="12" rx="2"/><path d="M15.5 10.5 21 7.5v9l-5.5-3z"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M9 10h6M9 14h6M9 18h4"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    chart: '<path d="M4 19V11M10 19V5M16 19v-6M22 19H2"/>',
    sliders: '<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="17" r="2"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M17 5.5a3 3 0 0 1 0 5.8M18 20c0-2.2-.7-3.9-2-5"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c0-3.6 3.4-5.8 7.5-5.8s7.5 2.2 7.5 5.8"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    history: '<path d="M3.7 12a8.3 8.3 0 1 0 2.6-6.1"/><path d="M3.4 4.5v5h5"/><path d="M12 8.3V12.5l3 1.8"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    xCircle: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
    alert: '<path d="M12 3.5 21 20H3z"/><path d="M12 9v5M12 17h.01"/>',
    download: '<path d="M12 4v11M8 11l4 4 4-4"/><path d="M4 19h16"/>',
    upload: '<path d="M12 16V5M8 9l4-4 4 4"/><path d="M4 19h16"/>',
    eye: '<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    zoom: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/><path d="M8.5 11h5M11 8.5v5"/>',
    flag: '<path d="M5 21V4M5 4h11l-1.5 4L16 12H5"/>',
    chevLeft: '<path d="M14 5l-7 7 7 7"/>',
    chevRight: '<path d="M10 5l7 7-7 7"/>',
    chevUp: '<path d="M5 14.5 12 7.5l7 7"/>',
    chevDown: '<path d="M5 9.5 12 16.5l7-7"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M8.5 12l2.5 2.5L16 9.5"/>',
    wifiOff: '<path d="M3 8.5a15 15 0 0 1 18 0M6.5 12a10 10 0 0 1 11 0M9.5 15.5a5 5 0 0 1 5 0"/><path d="M12 19h.01"/><path d="M3 3l18 18"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14h1M14 20h1M18 20h3"/>',
    arrowRight: '<path d="M4 12h15M14 7l5 5-5 5"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.2 2.4c-.5.2-.7.6-.7 1.1v.5"/><path d="M12 17h.01"/>',
    bell: '<path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13 6 9z"/><path d="M10 18a2 2 0 0 0 4 0"/>',
    tooth: '<path d="M12 4c-2.5 0-3.4 1.4-5 1.4S4.2 6.3 4.2 8.2c0 2.6 1.3 3.9 1.8 6.4.4 2 .6 5.4 2 5.4 1.1 0 1.3-2.4 1.7-4.3.3-1.5 1.1-2.6 2.3-2.6s2 1.1 2.3 2.6c.4 1.9.6 4.3 1.7 4.3 1.4 0 1.6-3.4 2-5.4.5-2.5 1.8-3.8 1.8-6.4 0-1.9-1.3-2.8-2.8-2.8S14.5 4 12 4z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    announce: '<path d="M3.5 9.5h3l5.5-4v13l-5.5-4h-3z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6"/><path d="M18.5 6.5a8.5 8.5 0 0 1 0 11"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    hammer: '<path d="M11.2 4 19.8 10.6l-2.2 2.8L9 6.8z" stroke-width="1.9"/>'
      + '<path d="M11.2 13 4.6 19.6" stroke-width="2.6"/>',
    save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h7V3M8 15h8"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    play: '<path d="M8 5.5 19 12 8 18.5z"/>',
    videoOff: '<rect x="2.5" y="6" width="13" height="12" rx="2"/><path d="M15.5 10.5 21 7.5v9l-5.5-3z"/><path d="M3 3l18 18"/>',
    mic: '<path d="M12 3.5a2.6 2.6 0 0 1 2.6 2.6v5.6a2.6 2.6 0 0 1-5.2 0V6.1A2.6 2.6 0 0 1 12 3.5z"/><path d="M6 11.4a6 6 0 0 0 12 0"/><path d="M12 17.4V20"/>',
    micOff: '<path d="M14.6 10.5V6.1a2.6 2.6 0 0 0-4.9-1.2"/><path d="M9.4 9.4v2.3a2.6 2.6 0 0 0 3.6 2.4"/><path d="M6 11.4a6 6 0 0 0 8.6 5.4"/><path d="M12 17.4V20"/><path d="M4 3l16 16"/>',
    chat: '<path d="M20.5 11.8a7.9 7.9 0 0 1-11.4 7L4 20.5l1.7-4.8A7.9 7.9 0 1 1 20.5 11.8z"/>',
    screen: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M9 20h6M12 16.5V20"/>',
    smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.7 14.3a4.3 4.3 0 0 0 6.6 0"/><path d="M9.3 9.8h.01M14.7 9.8h.01"/>',
    hand: '<path d="M9 11.5V5.6a1.5 1.5 0 0 1 3 0v5.4"/><path d="M12 11V4.6a1.5 1.5 0 0 1 3 0V11"/><path d="M15 11.2V6.6a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.6a5.6 5.6 0 0 1-4.8-2.7l-2-3.2a1.6 1.6 0 0 1 2.7-1.7L9 15.2"/>',
    more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
    exit: '<path d="M14 4h3.5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H14"/><path d="M10 12H3M6.5 8.5 3 12l3.5 3.5"/>',
    pin: '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    logout: '<path d="M15 12H4M11 8l-4 4 4 4"/><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/>'
  };

  function icon(name, cls) {
    return '<svg class="icon ' + (cls || '') + '" aria-hidden="true" focusable="false">' +
      '<use href="#i-' + name + '"></use></svg>';
  }

  function injectSprite() {
    if (document.getElementById('dl-sprite')) return;
    var body = '<svg xmlns="http://www.w3.org/2000/svg" id="dl-sprite" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">';
    Object.keys(ICONS).forEach(function (k) {
      body += '<symbol id="i-' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k] + '</symbol>';
    });
    body += '</svg>';
    document.body.insertAdjacentHTML('afterbegin', body);
  }

  /* ---------------------------------------------------------------- registry */

  var SCREENS = {
    'index': { id: 'S1', title: 'Public landing & curriculum', role: 'public' },
    'about': { id: 'S2', title: 'About us & team', role: 'public' },
    'privacy': { id: 'S3', title: 'Privacy & data hosting', role: 'public' },
    'login': { id: 'S4', title: 'Sign in', role: 'public' },
    'activate': { id: 'S5', title: 'Activate your account', role: 'public' },
    'screens': { id: 'S6', title: 'Reviewer map', role: 'public' },
    'help': { id: 'S7', title: "What's simulated & glossary", role: 'public' },
    'out-of-scope': { id: 'S8', title: 'Future scope & out of scope', role: 'public' },
    'technical': { id: 'S9', title: 'Technical details', role: 'public' },
    'student-dashboard': { id: 'S10', title: 'Student dashboard', role: 'student' },
    'student-profile': { id: 'S11', title: 'My profile', role: 'student' },
    'student-courses': { id: 'S13', title: 'My courses & materials', role: 'student' },
    'student-live': { id: 'S14', title: 'Live classes & recordings', role: 'student' },
    'student-assignments': { id: 'S15', title: 'Assignments', role: 'student' },
    'student-exam': { id: 'S16', title: 'Exam runner', role: 'student' },
    'student-logbook': { id: 'S17', title: 'Clinical logbook', role: 'student' },
    'student-results': { id: 'S18', title: 'Results & credits', role: 'student' },
    'student-calendar': { id: 'S19', title: 'Schedule (week, month, agenda)', role: 'student' },
    'student-announcements': { id: 'S20', title: 'Announcements', role: 'student' },
    'instructor-dashboard': { id: 'S21', title: 'Faculty dashboard', role: 'instructor' },
    'instructor-attendance': { id: 'S22', title: 'Attendance manager', role: 'instructor' },
    'instructor-materials': { id: 'S23', title: 'Content uploader', role: 'instructor' },
    'instructor-assignments': { id: 'S24', title: 'Assignments & grading', role: 'instructor' },
    'instructor-logbook': { id: 'S25', title: 'Logbook verification', role: 'instructor' },
    'instructor-announcements': { id: 'S26', title: 'Post an announcement', role: 'instructor' },
    'instructor-exam-builder': { id: 'S27', title: 'Question bank & exam builder', role: 'instructor' },
    'instructor-gradebook': { id: 'S28', title: 'Course gradebook', role: 'instructor' },
    'admin-academic': { id: 'S29', title: 'Academic setup', role: 'admin' },
    'admin-users': { id: 'S30', title: 'Students & enrolment', role: 'admin' },
    'admin-settings': { id: 'S31', title: 'Installation settings', role: 'admin' },
    'admin-team': { id: 'S32', title: 'Team page', role: 'admin' },
    'coordinator-results': { id: 'S33', title: 'Batch results & sign-off', role: 'coordinator' },
    'coordinator-docs': { id: 'S34', title: 'University documents', role: 'coordinator' },
    'support-dashboard': { id: 'S35', title: 'Support & operations', role: 'support' },
    'student-classroom': { id: 'S36', title: 'Live classroom (Zoom simulation)', role: 'student' }
  };

  var PORTALS = {
    public: { name: 'ABC Dental University', entry: 'index.html' },
    student: { name: 'DentaLearn Student Hub', entry: 'student-dashboard.html' },
    instructor: { name: 'DentaLearn Faculty', entry: 'instructor-dashboard.html' },
    admin: { name: 'DentaLearn Admin', entry: 'admin-academic.html' },
    coordinator: { name: 'DentaLearn Coordinator', entry: 'coordinator-results.html' },
    support: { name: 'DentaLearn Support', entry: 'support-dashboard.html' }
  };

  var PERSONAS = {
    public: { name: 'Public visitor', short: 'Public visitor' },
    student: { name: 'Amina Okafor · DEN/2026/014', short: 'Amina Okafor' },
    instructor: { name: 'Dr. R. Kulkarni · Oral Anatomy', short: 'Dr. R. Kulkarni' },
    admin: { name: 'System Admin', short: 'System Admin' },
    coordinator: { name: 'Dr. M. Musa · Academic Coordinator', short: 'Dr. M. Musa' },
    support: { name: 'R. Menon · DentaLearn IT support', short: 'R. Menon' }
  };

  var NAV = {
    student: [
      { label: 'Learn', items: [
        { k: 'student-dashboard', label: 'Dashboard', icon: 'grid' },
        { k: 'student-courses', label: 'My courses', icon: 'book' },
        { k: 'student-live', label: 'Live classes', icon: 'video' },
        { k: 'student-announcements', label: 'Announcements', icon: 'announce' }
      ] },
      { label: 'Assess', items: [
        { k: 'student-assignments', label: 'Assignments', icon: 'doc' },
        { k: 'student-exam', label: 'Exams & quizzes', icon: 'clipboard' },
        { k: 'student-logbook', label: 'Clinical logbook', icon: 'checkCircle' },
        { k: 'student-results', label: 'Results & credits', icon: 'award' }
      ] },
      { label: 'Plan', items: [
        { k: 'student-calendar', label: 'Schedule', icon: 'calendar' }
      ] },
      { label: 'You', items: [
        { k: 'student-profile', label: 'My profile', icon: 'user' }
      ] }
    ],
    instructor: [
      { label: 'Teach', items: [
        { k: 'instructor-dashboard', label: 'Dashboard', icon: 'grid' },
        { k: 'instructor-attendance', label: 'Attendance', icon: 'checkCircle' },
        { k: 'instructor-materials', label: 'Materials', icon: 'folder' },
        { k: 'instructor-announcements', label: 'Announcements', icon: 'announce' }
      ] },
      { label: 'Assess', items: [
        { k: 'instructor-assignments', label: 'Assignments', icon: 'doc' },
        { k: 'instructor-logbook', label: 'Logbook queue', icon: 'checkCircle' },
        { k: 'instructor-exam-builder', label: 'Question bank', icon: 'clipboard' },
        { k: 'instructor-gradebook', label: 'Gradebook', icon: 'chart' }
      ] }
    ],
    admin: [
      { label: 'Set up', items: [
        { k: 'admin-academic', label: 'Academic setup', icon: 'sliders' },
        { k: 'admin-settings', label: 'Settings', icon: 'sliders' },
        { k: 'admin-team', label: 'Team page', icon: 'users' }
      ] },
      { label: 'People', items: [
        { k: 'admin-users', label: 'Students & enrolment', icon: 'users' }
      ] }
    ],
    coordinator: [
      { label: 'Monitor', items: [
        { k: 'coordinator-results', label: 'Results & sign-off', icon: 'shield' }
      ] },
      { label: 'Documents', items: [
        { k: 'coordinator-docs', label: 'University documents', icon: 'folder' }
      ] }
    ],
    support: [
      { label: 'Operations', items: [
        { k: 'support-dashboard', label: 'System health', icon: 'grid' }
      ] }
    ]
  };

  var PUBLIC_NAV = [
    { href: 'index.html', label: 'Home' },
    { href: 'index.html#curriculum', label: 'Curriculum' },
    { href: 'about.html', label: 'About us' }
  ];

  var HELP = {
    'override-reason': 'Attendance overrides are permanent. Every manual change stores who made it, when, and why — and the reason cannot be edited away later. That audit trail is what the Academic Coordinator reviews at sign-off.',
    'attendance-75': 'A student must attend at least 75% of scheduled sessions to sit the Part 1 / Part 2 finals. Whether "excused" absences are excluded from the calculation is still to be confirmed with the client.',
    'scoring': 'When a student is allowed a retake, the assessment decides whether the highest or the latest attempt is recorded. This quiz uses the highest score.',
    'tab-switch': 'Anti-cheating guardrail: leaving the exam tab is logged as a proctoring event, and reaching the limit submits the attempt. An invigilator can review the log afterwards.',
    'tab-switch-demo': 'Simulates a tab switch so you can watch the counter and the auto-submit limit work. In the live system these signals come from the browser, not a button.',
    'coordinator-signoff': 'Sign-off publishes the results to students and locks the semester sheet as the official record. The coordinator, timestamp and source address are recorded.',
    'csv': 'Browse for an Excel or CSV file and every row is read into a preview before anything is created. Rows that fail validation are listed with the reason and skipped; the rest are imported. Each student is then emailed an activation link and sets their own password — the system never creates or emails a password.',
    'presigned': 'Files are never public. The server issues a short-lived signed link only after confirming the viewer is enrolled in the course.',
    'autosave': 'Every answer is saved to the server as you select it (debounced by 2 seconds). If the connection drops, answers queue on the device and are sent when it returns.',
    'bulk-import': 'Bulk import takes a spreadsheet with one row per question — type, course, prompt, options, correct answer and marks — and creates them all in one pass. Every row is validated first, and the rows it cannot read are listed back to you with the reason, so you fix those and re-upload just that sheet while the valid rows stay in. The template download and the upload screen are not part of this prototype yet.',
    'attendance-auto': 'Zoom reports the minutes each student actually attended. The system marks Present at 75% of the scheduled duration; a faculty member can then override it with a reason.',
    'tz-profile': 'The display timezone belongs to the person, not to the session. Selecting it here is a reviewer control so you can compare GMT and IST on any screen; in production it is a field on the user\u2019s profile, set once, and every timestamp on every screen is converted to it automatically.'
  };

  /* ------------------------------------------------------------------ utils */

  function el(sel, root) { return (root || document).querySelector(sel); }
  function els(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function fileOf(k) { return k + '.html'; }
  function currentPage() { return document.body.getAttribute('data-page') || 'index'; }
  function currentScreen() { return SCREENS[currentPage()] || { id: '—', title: document.title, role: 'public' }; }

  var TZ = {
    GMT: { label: 'GMT', zone: 'Africa/Monrovia', note: 'UTC+0' },
    IST: { label: 'IST', zone: 'Asia/Kolkata', note: 'UTC+5:30' },
    UTC: { label: 'UTC', zone: 'UTC', note: 'UTC' }
  };
  function getTZ() {
    var v = null;
    try { v = localStorage.getItem('dl-tz'); } catch (e) { }
    return TZ[v] ? v : 'GMT';
  }
  function setTZ(v) {
    try { localStorage.setItem('dl-tz', v); } catch (e) { }
    applyTimes();
  }

  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function fmtTime(iso, zone) {
    var p = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', hour12: true }).formatToParts(new Date(iso));
    function g(t) { var f = p.filter(function (x) { return x.type === t; })[0]; return f ? f.value : ''; }
    return g('hour') + ':' + g('minute') + ' ' + (g('dayPeriod') || '').toUpperCase();
  }
  function fmtDate(iso, zone) {
    var p = new Intl.DateTimeFormat('en-GB', { timeZone: zone, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).formatToParts(new Date(iso));
    function g(t) { var f = p.filter(function (x) { return x.type === t; })[0]; return f ? f.value : ''; }
    return g('weekday') + ' ' + g('day') + ' ' + g('month') + ' ' + g('year');
  }
  function fmtRelative(iso) {
    var diff = Math.round((new Date(iso).getTime() - Date.now()) / 60000);
    var a = Math.abs(diff);
    var unit = diff >= 0 ? 'in ' : '';
    var suffix = diff >= 0 ? '' : ' ago';
    if (a < 1) return 'just now';
    if (a < 60) return unit + a + ' min' + suffix;
    if (a < 1440) return unit + Math.round(a / 60) + ' hr' + suffix;
    return unit + Math.round(a / 1440) + ' day' + (a >= 2880 ? 's' : '') + suffix;
  }

  function isoFor(node) {
    var abs = node.getAttribute('data-utc');
    if (abs) return abs;
    var off = parseInt(node.getAttribute('data-utc-offset'), 10);
    if (!isNaN(off)) return new Date(Date.now() + off * 60000).toISOString();
    return null;
  }

  function applyTimes() {
    var key = getTZ();
    var tz = TZ[key];
    els('[data-utc], [data-utc-offset]').forEach(function (node) {
      var iso = isoFor(node);
      if (!iso) return;
      var fmt = node.getAttribute('data-fmt') || 'datetime';
      var text;
      if (fmt === 'time') text = fmtTime(iso, tz.zone) + ' ' + tz.label;
      else if (fmt === 'clock') text = fmtTime(iso, tz.zone);   /* no tz label: month-grid chips */
      else if (fmt === 'date') text = fmtDate(iso, tz.zone);
      else if (fmt === 'relative') text = fmtRelative(iso);
      else text = fmtDate(iso, tz.zone) + ' · ' + fmtTime(iso, tz.zone) + ' ' + tz.label;
      node.textContent = text;
      node.setAttribute('datetime', iso);
      node.title = 'Stored as UTC: ' + iso;
    });
    els('[data-tz-label]').forEach(function (n) {
      n.textContent = (tz.note === tz.label) ? tz.label : tz.label + ' (' + tz.note + ')';
    });
    els('[data-tz-select]').forEach(function (n) { if (n.value !== key) n.value = key; });
  }

  /* ------------------------------------------------------------ chrome build */

  function buildSidebar(pageKey, screen) {
    var groups = NAV[screen.role] || [];
    var p = PERSONAS[screen.role] || PERSONAS.public;

    var html = '<a class="rail-brand" href="index.html">' +
      '<span class="rail-brand__mark">' + icon('tooth') + '</span>' +
      '<span class="rail-brand__text">' +
      '<span class="rail-brand__name">DentaLearn</span>' +
      '<span class="rail-brand__sub">ABC Dental University</span>' +
      '</span></a>' +
      '<div class="rail-user">' +
      '<span class="rail-user__avatar" aria-hidden="true">' + icon('user') + '</span>' +
      '<span style="min-width:0">' +
      '<span class="rail-user__name">' + p.short + '</span>' +
      '<span class="rail-user__meta">' + PORTALS[screen.role].name + '</span>' +
      '</span></div>';

    groups.forEach(function (g) {
      html += '<div class="rail-group"><span class="rail-group__label">' + g.label + '</span>' +
        '<ul class="rail-nav" role="list">';
      g.items.forEach(function (it) {
        var cur = it.k === pageKey ? ' aria-current="page"' : '';
        html += '<li><a class="rail-link" href="' + fileOf(it.k) + '"' + cur + '>' +
          icon(it.icon) + '<span>' + it.label + '</span></a></li>';
      });
      html += '</ul></div>';
    });

    html += '<div class="rail-foot">' +
      '<button class="rail-link rail-signout" type="button" data-signout>' + icon('logout') +
      '<span>Sign out</span></button>' +
      '<span class="rail-tz">' + icon('globe') + 'Times in <span data-tz-label>' + TZ[getTZ()].label + '</span></span></div>';
    return html;
  }

  function buildTopbar() {
    // the portal, the person and the display timezone all live in the rail, and
    // every page opens with its own <h1>, so this is only the mobile menu strip
    return '<button class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="sidebar" aria-label="Open menu">' +
      icon('menu') + '</button>';
  }

  function buildPublicHeader(pageKey) {
    var html = '<header class="site-header"><div class="site-header__inner">' +
      '<a class="rail-brand" href="index.html">' +
      '<span class="rail-brand__mark">' + icon('tooth') + '</span>' +
      '<span class="rail-brand__text">' +
      '<span class="rail-brand__name">DentaLearn</span>' +
      '<span class="rail-brand__sub">ABC Dental University</span>' +
      '</span></a>' +
      '<button class="nav-toggle" id="site-nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu" style="margin-left:auto">' +
      icon('menu') + '</button>' +
      '<nav class="site-nav" id="site-nav" aria-label="Site">';
    var curPage = pageKey + '.html';
    PUBLIC_NAV.forEach(function (l) {
      // the wordmark already goes home, so skip the Home link on the landing page
      if (pageKey === 'index' && l.href === 'index.html') return;
      var cur = (l.href === curPage) ? ' aria-current="page"' : '';
      html += '<a class="site-nav__link" href="' + l.href + '"' + cur + '>' + l.label + '</a>';
    });
    html += '<a class="btn btn--sm" href="login.html" style="margin-left:8px">Sign in</a>' +
      '</nav></div></header>';
    return html;
  }

  function buildDemo(screen) {
    var roles = ['public', 'student', 'instructor', 'admin', 'coordinator', 'support'];
    var labels = { public: 'Public site', student: 'Student Hub', instructor: 'Faculty', admin: 'Admin', coordinator: 'Coordinator', support: 'IT Support' };
    var tzOptions = Object.keys(TZ).map(function (k) {
      return '<option value="' + k + '">' + TZ[k].label + ' · ' + TZ[k].note + '</option>';
    }).join('');

    var roleButtons = roles.map(function (r) {
      var cur = r === screen.role ? '<span class="badge badge--brand">you are here</span>' : '<span class="badge">' + labels[r] + '</span>';
      return '<a class="btn btn--ghost btn--block" href="' + PORTALS[r].entry + '"' +
        ' style="justify-content:space-between;text-align:left">' +
        '<span style="min-width:0"><strong style="display:block;font-size:.87rem">' + PERSONAS[r].name + '</strong>' +
        '<span class="text-sm text-muted">' + labels[r] + '</span></span>' + cur + '</a>';
    }).join('');

    return '<div class="demo">' +
      '<span class="demo__dot" aria-hidden="true"></span>' +
      '<span class="demo__label">Prototype</span>' +
      '<span class="demo__screen">' + screen.id + ' · ' + screen.title + '</span>' +
      '<span class="demo__sep" aria-hidden="true"></span>' +
      '<span class="demo__palette">' +
      '<button class="demo__btn demo__btn--icon" type="button" data-palette-toggle aria-haspopup="menu" ' +
      'aria-expanded="false" aria-controls="palette-menu" aria-label="Change colour palette" title="Change colour palette">' +
      '<span data-palette-icon>' + icon('palette') + '</span></button>' +
      '</span>' +
      '<div class="palette-menu" id="palette-menu" role="menu" aria-label="Colour palette" hidden>' +
      '<div class="palette-menu__title">Colour palette</div>' +
      PALETTES.map(function (p) {
        return '<button class="palette-option" type="button" role="menuitemradio" aria-checked="false" ' +
          'data-set-palette="' + p.id + '">' +
          '<span class="palette-option__chips" aria-hidden="true">' +
          p.chips.map(function (c) { return '<i style="--sw:' + c + '"></i>'; }).join('') +
          '</span>' +
          '<span class="palette-option__text"><strong>' + p.name + '</strong><small>' + p.note + '</small></span>' +
          '<span class="palette-option__check">' + icon('check') + '</span></button>';
      }).join('') +
      '</div>' +
      '<button class="demo__btn demo__btn--icon" type="button" data-theme-toggle aria-pressed="false" ' +
      'aria-label="Switch to dark theme" title="Switch to dark theme">' +
      '<span data-theme-icon>' + icon('moon') + '</span></button>' +
      '<button class="demo__btn" type="button" data-open="#demo-sheet">' + icon('users') + ' Switch view</button>' +
      '</div>' +

      '<div class="modal modal--sheet" id="demo-sheet" role="dialog" aria-modal="true" aria-labelledby="demo-sheet-h">' +
      '<div class="modal__panel">' +
      '<div class="modal__head"><div>' +
      '<h2 id="demo-sheet-h">Prototype control centre</h2>' +
      '<p class="card__hint">No login required in the prototype. In production each view is protected by JWT and role checks.</p>' +
      '</div><button class="modal__close" data-close aria-label="Close">' + icon('x') + '</button></div>' +
      '<div class="grid" style="gap:8px">' + roleButtons + '</div>' +
      '<hr class="divider">' +
      '<div class="row" style="justify-content:space-between;gap:12px">' +
      '<span style="display:flex;align-items:center;gap:6px;min-width:0">' +
      '<label class="text-sm text-muted" for="tz-select">Display times in</label>' +
      '<button class="help" type="button" data-help="tz-profile" aria-expanded="false" ' +
      'aria-label="Where the display timezone comes from">?</button>' +
      '</span>' +
      '<select id="tz-select" class="select" data-tz-select style="max-width:180px;min-height:40px">' + tzOptions + '</select>' +
      '</div>' +
      '<hr class="divider">' +
      '<div class="sheet-links">' +
      '<a class="btn btn--ghost btn--sm" href="screens.html" title="Reviewer map \u2014 every screen">' +
      '<span>Reviewer map</span></a>' +
      '<a class="btn btn--ghost btn--sm" href="help.html" title="What\'s simulated &amp; glossary">' +
      '<span>What\'s simulated</span></a>' +
      '<a class="btn btn--ghost btn--sm" href="out-of-scope.html" title="Future scope \u2014 what Phase 1 does not include">' +
      icon('hammer') + '<span>Future scope</span></a>' +
      '<a class="btn btn--ghost btn--sm" href="technical.html" title="Technical details \u2014 stack, hosting, costs">' +
      icon('screen') + '<span>Technical details</span></a>' +
      '</div></div></div>';
  }

  function initSignOut() {
    els('[data-signout]').forEach(function (b) {
      b.addEventListener('click', function () { location.href = 'login.html'; });
    });
  }

  function initNavToggle() {
    var sidebar = el('#sidebar');
    var appBtn = el('#nav-toggle');
    var siteBtn = el('#site-nav-toggle');
    var siteNav = el('#site-nav');
    var scrim = el('.scrim');

    function closeAll() {
      if (sidebar) sidebar.classList.remove('is-open');
      if (siteNav) siteNav.classList.remove('is-open');
      if (scrim) scrim.classList.remove('is-open');
      [appBtn, siteBtn].forEach(function (b) { if (b) b.setAttribute('aria-expanded', 'false'); });
    }

    if (appBtn && sidebar) {
      appBtn.addEventListener('click', function () {
        var open = sidebar.classList.toggle('is-open');
        appBtn.setAttribute('aria-expanded', String(open));
        if (scrim) scrim.classList.toggle('is-open', open);
        if (open) {
          var first = sidebar.querySelector('a,button');
          if (first) first.focus();
        }
      });
      els('a', sidebar).forEach(function (a) { a.addEventListener('click', closeAll); });
    }

    if (siteBtn && siteNav) {
      siteBtn.addEventListener('click', function () {
        var open = siteNav.classList.toggle('is-open');
        siteBtn.setAttribute('aria-expanded', String(open));
      });
      els('a', siteNav).forEach(function (a) { a.addEventListener('click', closeAll); });
      // the header scrolls with the page, so dismiss the menu instead of letting
      // it scroll away half-open
      window.addEventListener('scroll', function () {
        if (siteNav.classList.contains('is-open')) closeAll();
      }, { passive: true });
    }

    if (scrim) scrim.addEventListener('click', closeAll);

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (sidebar && sidebar.classList.contains('is-open')) {
        closeAll();
        if (appBtn) appBtn.focus();
      }
      if (siteNav && siteNav.classList.contains('is-open')) {
        closeAll();
        if (siteBtn) siteBtn.focus();
      }
    });
  }

  /* -------------------------------------------------------- modal & toast */

  function openModal(sel) {
    var m = typeof sel === 'string' ? el(sel) : sel;
    if (!m) return;
    m.classList.add('is-open');
    var f = m.querySelector('input,textarea,select,button');
    if (f) f.focus();
  }
  function closeModal(m) {
    if (typeof m === 'string') m = el(m);
    if (m) m.classList.remove('is-open');
  }

  function toast(msg, kind) {
    var region = el('#toast-region');
    if (!region) return;
    var t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = icon(kind === 'bad' ? 'alert' : kind === 'warn' ? 'alert' : 'checkCircle') + '<span>' + msg + '</span>';
    region.appendChild(t);
    setTimeout(function () { t.remove(); }, 4200);
  }

  /* ------------------------------------------------------------- popovers */

  function closePopover() {
    var p = el('#dl-popover');
    if (p) p.remove();
    els('[data-help]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
  }

  function openPopover(btn) {
    var key = btn.getAttribute('data-help');
    var text = HELP[key];
    if (!text) return;
    closePopover();
    var pop = document.createElement('div');
    pop.className = 'popover' + (btn.closest('.modal.is-open') ? ' is-over-modal' : '');
    pop.id = 'dl-popover';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Help');
    pop.textContent = text;
    document.body.appendChild(pop);

    var r = btn.getBoundingClientRect();
    var top = r.bottom + window.scrollY + 8;
    var left = Math.min(r.left + window.scrollX, window.innerWidth - 310);
    if (left < 10) left = 10;
    pop.style.top = top + 'px';
    pop.style.left = left + 'px';

    var below = r.bottom + 8 + pop.offsetHeight;
    if (below > window.innerHeight - 70) {
      pop.style.top = (r.top + window.scrollY - pop.offsetHeight - 8) + 'px';
    }
    btn.setAttribute('aria-expanded', 'true');
    pop.tabIndex = -1;
    pop.focus();
  }

  /* ---------------------------------------------------------------- exam */

  /* The exam runner lives in assets/js/exam-runner.js (loaded only by this page) */
  function initExam() {
    if (window.DLExam) window.DLExam.init();
  }

  /* ------------------------------------------------------------- attendance */

  function initAttendance() {
    var pending = null;

    els('.js-attendance').forEach(function (sel) {
      sel.dataset.prev = sel.value;
      sel.addEventListener('change', function () {
        pending = sel;
        var name = sel.closest('tr').querySelector('[data-student-name]').textContent;
        el('#override-who').textContent = name;
        el('#override-to').textContent = sel.value;
        el('#override-reason').value = '';
        openModal('#override-modal');
      });
    });

    var confirm = el('#override-confirm');
    if (confirm) confirm.addEventListener('click', function () {
      var reason = el('#override-reason').value.trim();
      if (!reason) { el('#override-reason').focus(); toast('A reason is required', 'bad'); return; }
      var sel = pending;
      var row = sel.closest('tr');
      var badge = row.querySelector('[data-final]');
      var v = sel.value;
      badge.className = 'badge ' + (v === 'Present' ? 'badge--ok' : v === 'Excused' ? 'badge--info' : 'badge--bad');
      badge.innerHTML = icon(v === 'Present' ? 'checkCircle' : v === 'Excused' ? 'info' : 'xCircle') + '<span>' + v + '</span>';
      var audit = row.querySelector('[data-audit]');
      if (audit) { audit.textContent = 'Overridden · reason logged'; audit.hidden = false; }
      sel.dataset.prev = v;
      closeModal('#override-modal');
      toast('Attendance for ' + row.querySelector('[data-student-name]').textContent + ' set to ' + v);
    });

    var cancel = el('#override-cancel');
    if (cancel) cancel.addEventListener('click', function () {
      if (pending) pending.value = pending.dataset.prev;
      pending = null;
      closeModal('#override-modal');
    });

    var sync = el('#sync-zoom');
    if (sync) sync.addEventListener('click', function () {
      sync.disabled = true;
      sync.textContent = 'Syncing…';
      setTimeout(function () {
        sync.disabled = false;
        sync.textContent = 'Sync Zoom attendance';
        toast('Zoom attendance synced — 31 present, 3 absent, 1 excused');
      }, 900);
    });
  }

  /* --------------------------------------------------------------- generic */

  function initModals() {
    els('[data-open]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        var target = b.getAttribute('data-open');
        if (!target) return;
        e.preventDefault();
        openModal(target);
      });
    });
    els('.modal').forEach(function (m) {
      m.addEventListener('click', function (e) { if (e.target === m) closeModal(m); });
      els('[data-close]', m).forEach(function (c) {
        c.addEventListener('click', function () { closeModal(m); });
      });
    });
    els('[data-help]').forEach(function (b) {
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        if (el('#dl-popover')) { closePopover(); return; }
        openPopover(b);
      });
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('#dl-popover,[data-help]')) return;
      closePopover();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closePopover(); els('.modal.is-open').forEach(closeModal); }
    });
  }

  var PAGE_INIT = {
    'screens': function () {
      var host = el('#screen-map');
      if (!host) return;
      var groups = [
        { role: 'public', title: 'Public site & reviewer tools' },
        { role: 'student', title: 'DentaLearn Student Hub' },
        { role: 'instructor', title: 'DentaLearn Faculty' },
        { role: 'admin', title: 'DentaLearn Admin' },
        { role: 'coordinator', title: 'DentaLearn Coordinator' },
        { role: 'support', title: 'DentaLearn Support (platform staff)' }
      ];
      var html = '';
      groups.forEach(function (g) {
        html += '<div class="card"><div class="card__head"><h3>' + g.title + '</h3></div><ul class="screen-list">';
        Object.keys(SCREENS).forEach(function (k) {
          var s = SCREENS[k];
          if (s.role !== g.role) return;
          html += '<li><span class="screen-id">' + s.id + '</span>' +
            '<a href="' + fileOf(k) + '">' + s.title + '</a></li>';
        });
        html += '</ul></div>';
      });
      host.innerHTML = html;
    },

    'student-exam': initExam,
    'instructor-attendance': initAttendance,


    'coordinator-results': function () {
      els('[data-approve]').forEach(function (btn) {
        btn.addEventListener('click', function () { openModal('#approve-modal'); });
      });
      var go = el('#approve-confirm');
      if (go) go.addEventListener('click', function () {
        closeModal('#approve-modal');
        var st = el('#result-status');
        if (st) {
          st.className = 'badge badge--ok';
          st.innerHTML = icon('checkCircle') + '<span>Signed off by the Coordinator</span>';
        }
        els('[data-approve]').forEach(function (b) { b.disabled = true; b.textContent = 'Signed off'; });
        toast('Semester 1 results signed off and published to students');
      });
    },

    'support-dashboard': function () {
      var ROLE_LABEL = { student: 'Student', faculty: 'Faculty', coordinator: 'Coordinator' };
      var ROLE_DEST = {
        student: 'student-dashboard.html',
        faculty: 'instructor-dashboard.html',
        coordinator: 'coordinator-results.html'
      };

      function impRole() {
        var r = el('input[name="imp-role"]:checked');
        return r ? r.value : 'student';
      }
      function impTarget() {
        var f = el('#s-search');
        var v = f ? f.value.trim() : '';
        return v || 'this person';
      }
      function syncRole() {
        var role = impRole();
        els('.imp-role').forEach(function (label) {
          var input = label.querySelector('input');
          label.classList.toggle('is-on', !!input && input.checked);
        });
        var lab = el('#s-label');
        var field = el('#s-search');
        if (lab) lab.textContent = role === 'student' ? 'Student ID or email' : 'University email';
        if (field) field.setAttribute('placeholder', role === 'student' ? 'e.g. DEN/2026/014' : 'e.g. r.kulkarni@example.edu');
      }
      els('input[name="imp-role"]').forEach(function (r) {
        r.addEventListener('change', syncRole);
      });
      syncRole();

      els('[data-impersonate]').forEach(function (b) {
        b.addEventListener('click', function () {
          var role = impRole();
          var t = el('#imp-target');
          if (t) t.textContent = impTarget() + ' (' + ROLE_LABEL[role] + ')';
          var rl = el('#imp-role-label');
          if (rl) rl.textContent = ROLE_LABEL[role].toLowerCase();
          var err = el('#imp-error');
          if (err) err.hidden = true;
          openModal('#imp-modal');
        });
      });
      var go = el('#imp-confirm');
      if (go) go.addEventListener('click', function () {
        var reason = el('#imp-reason');
        if (reason && !reason.value.trim()) {
          var err = el('#imp-error');
          if (err) err.hidden = false;
          reason.focus();
          return;
        }
        var role = impRole();
        var who = impTarget();
        closeModal('#imp-modal');
        location.href = (ROLE_DEST[role] || ROLE_DEST.student) +
          '?viewas=' + encodeURIComponent(who) + '&asrole=' + role;
      });
      els('[data-retry]').forEach(function (b) {
        b.addEventListener('click', function () {
          b.disabled = true;
          b.textContent = 'Queued';
          toast('Recording download re-queued');
        });
      });
    },

    'instructor-gradebook': function () {
      var btn = el('#submit-results');
      if (btn) btn.addEventListener('click', function () { openModal('#submit-results-modal'); });
      var go = el('#submit-results-confirm');
      if (go) go.addEventListener('click', function () {
        closeModal('#submit-results-modal');
        var st = el('#gradebook-status');
        if (st) {
          st.className = 'badge badge--warn';
          st.innerHTML = icon('clock') + '<span>Submitted to Coordinator</span>';
        }
        if (btn) { btn.disabled = true; btn.textContent = 'Submitted'; }
        toast('Gradebook submitted for coordinator review');
      });
    },

    'admin-users': function () {
      els('[data-edit-user]').forEach(function (b) {
        b.addEventListener('click', function () {
          function set(sel, v) { var f = el(sel); if (f) f.value = v || ''; }
          set('#eu-name', b.getAttribute('data-name'));
          set('#eu-email', b.getAttribute('data-email'));
          set('#eu-sid', b.getAttribute('data-sid'));
          set('#eu-roll', b.getAttribute('data-roll'));
          set('#eu-batch', b.getAttribute('data-batch'));
          set('#eu-phone', b.getAttribute('data-phone'));
          var st = el('#eu-status');
          if (st) st.value = b.getAttribute('data-status') || 'active';
          var t = el('#edit-user-title');
          if (t) t.textContent = 'Edit details — ' + (b.getAttribute('data-name') || 'student');
          openModal('#edit-user-modal');
        });
      });

      // Search over the recent-accounts table. Student ID and roll number are
      // not printed in the row, so they are read off the row's edit button.
      var search = el('#acct-search');
      var body = el('#acct-body');
      if (!search || !body) return;
      var rows = els('tr', body);
      var count = el('#acct-count');
      var empty = el('#acct-empty');

      // a stacked row is display:block below 600px, which beats [hidden],
      // so filtering sets the inline display instead of the attribute
      function apply() {
        var q = search.value.trim().toLowerCase();
        var shown = 0;
        rows.forEach(function (tr) {
          var hay = tr.textContent.toLowerCase();
          var b = tr.querySelector('[data-edit-user]');
          if (b) {
            hay += ' ' + (b.getAttribute('data-sid') || '').toLowerCase() +
              ' ' + (b.getAttribute('data-roll') || '').toLowerCase();
          }
          var hit = !q || hay.indexOf(q) > -1;
          tr.style.display = hit ? '' : 'none';
          if (hit) shown++;
        });
        if (empty) empty.hidden = shown !== 0;
        if (count) {
          count.textContent = q
            ? shown + (shown === 1 ? ' account matches' : ' accounts match') + ' “' + search.value.trim() + '”'
            : '';
        }
      }

      search.addEventListener('input', apply);
      search.addEventListener('search', apply);
      apply();
    },

    'instructor-assignments': function () {
      els('[data-marks]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          var row = inp.closest('tr');
          if (!row) return;
          var badge = row.querySelector('[data-mark-state]');
          if (!badge) return;
          var marked = inp.value.trim() !== '';
          var late = row.hasAttribute('data-late-row');
          if (marked) {
            badge.className = 'badge badge--ok';
            badge.textContent = late ? 'Marked · late' : 'Marked';
          } else {
            badge.className = 'badge' + (late ? ' badge--warn' : '');
            badge.textContent = late ? 'Late' : 'Not marked';
          }
        });
      });
      var save = el('#save-marks');
      if (save) save.addEventListener('click', function () {
        save.disabled = true;
        save.textContent = 'Saved';
        toast('Marks and feedback saved for every student on screen (simulated)');
      });
    },

    'student-live': function () {
      els('[data-join]').forEach(function (b) {
        b.addEventListener('click', function () { openModal('#join-modal'); });
      });
    },

    'student-courses': function () {
      els('[data-material]').forEach(function (b) {
        b.addEventListener('click', function () {
          var m = el('#material-modal');
          var title = b.getAttribute('data-material');
          if (m) {
            el('#material-title', m).textContent = title;
            openModal(m);
          }
        });
      });
    },

    'student-announcements': function () {
      // the category filter is presentation only: every notice is already in the page
      var items = els('[data-ann]');
      var btns = els('[data-ann-filter]');
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          var f = b.getAttribute('data-ann-filter');
          items.forEach(function (it) {
            it.hidden = !(f === 'all' || it.getAttribute('data-ann') === f);
          });
          btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        });
      });
    },

    'student-classroom': function () {
      // S16's Start Zoom opens this same room for the tutor; leaving must then
      // return to the faculty dashboard rather than the student's live-class list.
      var asHost = /[?&]from=faculty\b/.test(location.search);
      if (asHost) {
        var leaveCta = el('#leave-cta');
        if (leaveCta) {
          leaveCta.setAttribute('href', 'instructor-dashboard.html');
          leaveCta.innerHTML = icon('check') + ' End class & return';
        }
        var leaveTitle = el('#leave-title');
        if (leaveTitle) leaveTitle.textContent = 'End the class?';
        var leaveBody = el('#leave-body');
        if (leaveBody) leaveBody.innerHTML = 'Ending the class closes the room for everyone. Attendance minutes are ' +
          'already recorded from each student\u2019s join and leave time, and the cloud recording is filed under ' +
          'DEN-101 once Zoom finishes processing it.';
        var leaveLabel = el('#btn-leave').lastElementChild;
        if (leaveLabel) leaveLabel.textContent = 'End';
      }
      var students = [
        'Amina Okafor', 'Chinedu Eze', 'Fatima Bello', 'Samuel Adeyemi', 'Ngozi Eze', 'Tunde Bakare',
        'Blessing Ojo', 'Ibrahim Sani', 'Grace Adeyemi', 'Emeka Nwosu', 'Hauwa Yusuf', 'Kelechi Obi',
        'Adaeze Nnamdi', 'Musa Abdullahi', 'Chiamaka Uche', 'Yusuf Bello', 'Temi Alade', 'Ifeoma Okoro',
        'Sadiq Lawal', 'Bisi Ogundipe', 'Peter Ekong', 'Zainab Sule', 'Oluwaseun Ade', 'Halima Bello',
        'Daniel Osei', 'Amaka Eze', 'Rukayat Salami', 'Joseph Mensah', 'Precious John', 'Bilal Sani',
        'Esther Bassey', 'Kofi Mensah', 'Mariam Diallo', 'Yakubu Danjuma'
      ];
      var perPage = 12;
      var page = 0;
      var handRaised = false;
      var micOn = true, camOn = true;
      var total = students.length + 1;

      function ini(n) {
        return n.split(' ').map(function (p) { return p.charAt(0); }).slice(0, 2).join('');
      }
      function muted(i) { return i % 3 !== 1; }
      function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
          return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
      }

      ['#call-count', '#side-count', '#badge-parts'].forEach(function (sel) {
        var n = el(sel); if (n) n.textContent = total;
      });
      var sc = el('#student-count'); if (sc) sc.textContent = '(' + students.length + ')';

      function renderTiles() {
        var grid = el('#call-grid');
        if (!grid) return;
        var start = page * perPage;
        grid.innerHTML = students.slice(start, start + perPage).map(function (n, i) {
          var idx = start + i;
          var speaking = i === 1;
          return '<div class="tile' + (speaking ? ' tile--speaking' : '') + '">' +
            '<span class="tile__initials" aria-hidden="true">' + ini(n) + '</span>' +
            (speaking ? '<span class="tile__badge">Speaking</span>' : '') +
            '<span class="tile__name">' + (muted(idx) ? icon('micOff') : icon('mic')) +
            '<span>' + n + '</span></span></div>';
        }).join('');

        var info = el('#call-page-info');
        if (info) {
          info.textContent = 'Showing ' + (start + 1) + '–' +
            Math.min(start + perPage, students.length) + ' of ' + total;
        }
        var prev = el('#call-prev'), next = el('#call-next');
        if (prev) prev.disabled = page === 0;
        if (next) next.disabled = (start + perPage) >= students.length;
      }

      function renderList(filter) {
        var host = el('#call-parts');
        if (!host) return;
        var q = (filter || '').toLowerCase();
        var rows = students.filter(function (n) { return !q || n.toLowerCase().indexOf(q) > -1; });
        host.innerHTML = rows.length ? rows.map(function (n) {
          var idx = students.indexOf(n);
          var me = idx === 0;
          var ic = muted(idx)
            ? '<svg class="icon is-off" aria-hidden="true"><use href="#i-micOff"></use></svg>'
            : '<svg class="icon" aria-hidden="true"><use href="#i-mic"></use></svg>';
          if (me && handRaised) ic += '<svg class="icon is-hand" aria-hidden="true"><use href="#i-hand"></use></svg>';
          return '<div class="part"><span class="part__av" aria-hidden="true">' + ini(n) + '</span>' +
            '<span class="part__name">' + n + (me ? ' <span class="part__role">YOU</span>' : '') + '</span>' +
            '<span class="part__icons">' + ic + '</span></div>';
        }).join('') : '<p style="color:#7E939B;padding:8px 10px;font-size:.78rem">No matching participants</p>';
      }

      renderTiles();
      renderList('');

      // clock
      var seconds = 12 * 60 + 34;
      function paintClock() {
        var h = Math.floor(seconds / 3600), m = Math.floor((seconds % 3600) / 60), s = seconds % 60;
        var c = el('#call-clock');
        if (c) c.textContent = pad2(h) + ':' + pad2(m) + ':' + pad2(s);
        var d = el('#leave-duration');
        if (d) d.textContent = h > 0 ? h + ' hr ' + m + ' min' : m + ' min';
      }
      paintClock();
      setInterval(function () { seconds++; paintClock(); }, 1000);

      // panel
      var side = el('#side'), paneParts = el('#pane-parts'), paneChat = el('#pane-chat');
      var tabParts = el('#tab-parts'), tabChat = el('#tab-chat');

      function selectTab(which) {
        var parts = which === 'parts';
        tabParts.setAttribute('aria-selected', String(parts));
        tabChat.setAttribute('aria-selected', String(!parts));
        paneParts.hidden = !parts;
        paneChat.hidden = parts;
        var bp = el('#btn-parts'), bc = el('#btn-chat');
        if (bp) bp.setAttribute('aria-pressed', String(parts));
        if (bc) bc.setAttribute('aria-pressed', String(!parts));
        if (!parts) { var badge = el('#badge-chat'); if (badge) badge.hidden = true; }
      }
      function openSide(which) { side.hidden = false; side.classList.add('is-open'); selectTab(which); }
      function closeSide() { side.classList.remove('is-open'); side.hidden = true; }

      tabParts.addEventListener('click', function () { selectTab('parts'); });
      tabChat.addEventListener('click', function () { selectTab('chat'); });

      el('#btn-parts').addEventListener('click', function () {
        if (!side.hidden && !paneParts.hidden) closeSide(); else openSide('parts');
      });
      el('#btn-chat').addEventListener('click', function () {
        if (!side.hidden && !paneChat.hidden) closeSide(); else openSide('chat');
      });

      if (window.innerWidth < 860) closeSide(); else openSide('parts');

      // mic / camera
      var btnMic = el('#btn-mic');
      btnMic.addEventListener('click', function () {
        micOn = !micOn;
        btnMic.classList.toggle('is-off', !micOn);
        btnMic.setAttribute('aria-pressed', String(!micOn));
        el('#mic-label').textContent = micOn ? 'Mute' : 'Unmute';
        el('#mic-icon').innerHTML = '<use href="#i-' + (micOn ? 'mic' : 'micOff') + '"></use>';
        toast(micOn ? 'Microphone on' : 'Microphone muted');
      });

      var btnCam = el('#btn-cam');
      btnCam.addEventListener('click', function () {
        camOn = !camOn;
        btnCam.classList.toggle('is-off', !camOn);
        btnCam.setAttribute('aria-pressed', String(!camOn));
        el('#cam-label').textContent = camOn ? 'Stop video' : 'Start video';
        el('#cam-icon').innerHTML = '<use href="#i-' + (camOn ? 'video' : 'videoOff') + '"></use>';
        toast(camOn ? 'Camera on' : 'Camera off');
      });

      // hand
      var btnHand = el('#btn-hand');
      btnHand.addEventListener('click', function () {
        handRaised = !handRaised;
        btnHand.setAttribute('aria-pressed', String(handRaised));
        btnHand.querySelector('span:last-child').textContent = handRaised ? 'Lower hand' : 'Raise hand';
        renderList(el('#part-search').value);
        toast(handRaised ? 'Hand raised — the host has been notified' : 'Hand lowered');
      });

      // search + paging
      var search = el('#part-search');
      if (search) search.addEventListener('input', function () { renderList(search.value); });
      el('#call-prev').addEventListener('click', function () { if (page > 0) { page--; renderTiles(); } });
      el('#call-next').addEventListener('click', function () {
        if ((page + 1) * perPage < students.length) { page++; renderTiles(); }
      });

      // chat
      el('#chat-form').addEventListener('submit', function () {
        var input = el('#chat-input');
        var text = (input.value || '').trim();
        if (!text) return;
        var now = new Date();
        var t = pad2(now.getHours()) + ':' + pad2(now.getMinutes());
        el('#chat-list').insertAdjacentHTML('beforeend',
          '<div class="msg msg--me"><div class="msg__meta"><span class="msg__who">You</span>' +
          '<span class="msg__time">' + t + '</span></div><p class="msg__body">' + esc(text) + '</p></div>');
        input.value = '';
        var list = el('#chat-list');
        list.scrollTop = list.scrollHeight;
        if (paneChat.hidden) { var badge = el('#badge-chat'); if (badge) badge.hidden = false; }
      });

      // misc controls
      el('#btn-share').addEventListener('click', function () {
        toast('Screen sharing is host-only in this session');
      });
      el('#btn-react').addEventListener('click', function () { toast('Reaction sent (simulated)'); });
      el('#btn-more').addEventListener('click', function () {
        toast('More: settings, background, captions, report');
      });
      el('#btn-leave').addEventListener('click', function () { openModal('#leave-modal'); });
    },

    'login': function () {
      els('[data-login-role]').forEach(function (b) {
        b.addEventListener('click', function () {
          location.href = PORTALS[b.getAttribute('data-login-role')].entry;
        });
      });
    }
  };

  /* ------------------------------------------------------------------ boot */

  /* ------------------------------------------------------------ theme
     Light is the default. The choice is stored in localStorage and applied by a
     tiny inline script in <head> so a dark page never flashes white on load. */
  var THEME_KEY = 'dl-theme';

  /* Colour palettes offered to the client in the prototype pill. Each id maps
     to a token block in styles.css (editorial has no attribute). */
  var PALETTE_KEY = 'dl-palette';
  var PALETTES = [
    {
      id: 'editorial',
      name: 'Editorial burgundy',
      note: 'Warm cream, burgundy, terracotta',
      chips: ['#3E1725', '#8A2F49', '#EB663A', '#F9EDE7'],
      themeColor: '#8A2F49'
    },
    {
      id: 'ocean',
      name: 'Ocean blue',
      note: 'Navy, university blue, light blue',
      chips: ['#0A1F41', '#084185', '#14B1A8', '#EAF7FD'],
      themeColor: '#0A1F41'
    }
  ];

  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function paintThemeToggle() {
    var btn = el('[data-theme-toggle]');
    if (!btn) return;
    var dark = currentTheme() === 'dark';
    var label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    var ic = btn.querySelector('[data-theme-icon]');
    if (ic) ic.innerHTML = icon(dark ? 'sun' : 'moon');
  }

  function setTheme(theme) {
    if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* private mode */ }
    paintThemeToggle();
  }

  function initTheme() {
    paintThemeToggle();
    var btn = el('[data-theme-toggle]');
    if (btn) btn.addEventListener('click', function () {
      setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  function currentPalette() {
    return document.documentElement.getAttribute('data-palette') === 'ocean' ? 'ocean' : 'editorial';
  }

  function paletteMeta(id) {
    for (var i = 0; i < PALETTES.length; i++) {
      if (PALETTES[i].id === id) return PALETTES[i];
    }
    return PALETTES[0];
  }

  function paintPaletteToggle() {
    var btn = el('[data-palette-toggle]');
    if (!btn) return;
    var id = currentPalette();
    var p = paletteMeta(id);
    btn.setAttribute('aria-label', 'Change colour palette. Current: ' + p.name);
    btn.setAttribute('title', 'Colour palette: ' + p.name);
    els('[data-set-palette]').forEach(function (b) {
      b.setAttribute('aria-checked', String(b.getAttribute('data-set-palette') === id));
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', p.themeColor);
  }

  function setPalette(id) {
    if (id === 'ocean') document.documentElement.setAttribute('data-palette', 'ocean');
    else document.documentElement.removeAttribute('data-palette');
    try { localStorage.setItem(PALETTE_KEY, id); } catch (e) { /* private mode */ }
    paintPaletteToggle();
  }

  function initPalette() {
    var btn = el('[data-palette-toggle]');
    var menu = el('#palette-menu');
    paintPaletteToggle();
    if (!btn || !menu) return;

    function open(show) {
      menu.hidden = !show;
      btn.setAttribute('aria-expanded', String(show));
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      open(menu.hidden);
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      var items = els('[data-set-palette]', menu);
      if (!items.length) return;
      open(true);
      var checked = items.filter(function (b) { return b.getAttribute('aria-checked') === 'true'; })[0];
      (checked || items[0]).focus();
    });
    menu.addEventListener('click', function (e) {
      var opt = e.target.closest('[data-set-palette]');
      if (!opt) return;
      setPalette(opt.getAttribute('data-set-palette'));
      open(false);
      btn.focus();
    });
    menu.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      var items = els('[data-set-palette]', menu);
      if (!items.length) return;
      e.preventDefault();
      var at = items.indexOf(document.activeElement);
      var next = at === -1 ? 0 : (e.key === 'ArrowDown' ? at + 1 : at - 1 + items.length) % items.length;
      items[next].focus();
    });
    document.addEventListener('click', function (e) {
      if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) open(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { open(false); btn.focus(); }
    });
  }

  function syncDemo() {
    var bar = el('.demo');
    if (!bar) return;
    // the pill floats above the page, so reserve just its height plus a gap
    var h = Math.ceil(bar.getBoundingClientRect().height) + 20;
    if (h > 0) document.documentElement.style.setProperty('--demo-h', h + 'px');
  }

  function boot() {
    injectSprite();

    var pageKey = currentPage();
    var screen = currentScreen();
    var mode = document.body.getAttribute('data-chrome') || 'app';

    if (mode === 'public') {
      var holder = el('#site-header-slot');
      if (holder) holder.outerHTML = buildPublicHeader(pageKey);
    } else {
      var sb = el('#sidebar');
      if (sb) sb.innerHTML = buildSidebar(pageKey, screen);
      var tb = el('#topbar');
      if (tb) tb.innerHTML = buildTopbar();
    }

    var db = el('#demobar');
    if (db) db.outerHTML = buildDemo(screen);
    syncDemo();
    window.addEventListener('resize', syncDemo);

    var scrim = document.createElement('div');
    scrim.className = 'scrim';
    scrim.setAttribute('aria-hidden', 'true');
    document.body.appendChild(scrim);

    var toastRegion = document.createElement('div');
    toastRegion.id = 'toast-region';
    toastRegion.setAttribute('aria-live', 'polite');
    toastRegion.setAttribute('aria-atomic', 'true');
    document.body.appendChild(toastRegion);

    initNavToggle();
    initSignOut();
    initModals();
    initTheme();
    initPalette();
    applyTimes();

    var tzSel = el('[data-tz-select]');
    if (tzSel) tzSel.addEventListener('change', function () { setTZ(tzSel.value); });

    var init = PAGE_INIT[pageKey];
    if (typeof init === 'function') init();

    renderImpersonationBanner();
  }

  // Support staff can view a student's portal as that student (D45). The support
  // dashboard redirects here with ?viewas=<Student ID>; the notice is shown on
  // every page of that session so the read-only, time-limited state is obvious.
  function renderImpersonationBanner() {
    var params;
    try { params = new URLSearchParams(location.search); } catch (e) { return; }
    var who = params.get('viewas');
    if (!who) return;
    var role = params.get('asrole') || '';
    var roleName = { student: 'Student', faculty: 'Faculty', coordinator: 'Coordinator' }[role];
    var roleSuffix = (roleName && role !== 'student') ? ' (' + roleName + ')' : '';
    var audience = (roleName && role !== 'student') ? 'them' : 'the student';
    var main = el('#main');
    if (!main) return;
    var safe = String(who).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
    var box = document.createElement('div');
    box.className = 'note note--warn';
    box.setAttribute('role', 'status');
    box.innerHTML = icon('eye') +
      '<div><p class="mb-0"><strong>Viewing as ' + safe + roleSuffix + ' — read-only.</strong> ' +
      'This session ends automatically after 30 minutes and is visible to ' + audience + '. ' +
      '<a class="btn btn--ghost btn--sm" href="support-dashboard.html">End session</a></p></div>';
    main.insertBefore(box, main.firstChild);
    document.body.setAttribute('data-impersonating', 'true');
  }

  window.DL = { toast: toast, openModal: openModal, closeModal: closeModal, applyTimes: applyTimes, setTZ: setTZ, icon: icon };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
