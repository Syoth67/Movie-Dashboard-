/* ===================================================
   CINESCOPE — Complete Dashboard Engine
   Mock data + Chart.js + Vanilla JS
   =================================================== */

const COLORS = ['#3b82f6', '#a855f7', '#fbbf24', '#ec4899', '#34d399', '#f97316', '#06b6d4', '#ef4444'];
const GRADIENTS = [
  ['rgba(59,130,246,0.3)', 'rgba(59,130,246,0.02)'],
  ['rgba(168,85,247,0.3)', 'rgba(168,85,247,0.02)'],
  ['rgba(251,191,36,0.3)', 'rgba(251,191,36,0.02)'],
  ['rgba(236,72,153,0.3)', 'rgba(236,72,153,0.02)'],
  ['rgba(52,211,153,0.3)', 'rgba(52,211,153,0.02)'],
];
const POSTER_GRADIENTS = [
  'linear-gradient(135deg, rgba(59,130,246,0.25), rgba(168,85,247,0.25))',
  'linear-gradient(135deg, rgba(251,191,36,0.2), rgba(236,72,153,0.2))',
  'linear-gradient(135deg, rgba(52,211,153,0.2), rgba(6,182,212,0.2))',
  'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(59,130,246,0.15))',
  'linear-gradient(135deg, rgba(249,115,22,0.2), rgba(251,191,36,0.2))',
];

/* ── Mock Data ── */
const MOVIES = [
  { title: 'Interstellar: Beyond', genre: 'Sci-Fi', year: 2026, rating: 9.2, runtime: 169, revenue: 892000000, isTrending: true },
  { title: 'The Last Horizon', genre: 'Drama', year: 2026, rating: 8.8, runtime: 142, revenue: 456000000, isTrending: true },
  { title: 'Neon Ronin', genre: 'Action', year: 2026, rating: 8.5, runtime: 131, revenue: 723000000, isTrending: true },
  { title: 'Whispers of Avalon', genre: 'Fantasy', year: 2025, rating: 8.7, runtime: 155, revenue: 612000000, isTrending: false },
  { title: 'Code Zero', genre: 'Thriller', year: 2026, rating: 8.3, runtime: 118, revenue: 389000000, isTrending: true },
  { title: 'La Vie en Rose', genre: 'Romance', year: 2025, rating: 8.1, runtime: 126, revenue: 287000000, isTrending: false },
  { title: 'Echoes of Mars', genre: 'Sci-Fi', year: 2026, rating: 8.9, runtime: 148, revenue: 834000000, isTrending: true },
  { title: 'The Silent Wave', genre: 'Drama', year: 2025, rating: 8.4, runtime: 133, revenue: 345000000, isTrending: false },
  { title: 'Midnight Protocol', genre: 'Action', year: 2026, rating: 8.6, runtime: 124, revenue: 567000000, isTrending: false },
  { title: 'Bloom', genre: 'Animation', year: 2026, rating: 9.0, runtime: 102, revenue: 945000000, isTrending: true },
  { title: 'Shadow Doctrine', genre: 'Thriller', year: 2025, rating: 7.9, runtime: 137, revenue: 298000000, isTrending: false },
  { title: 'Celestial', genre: 'Fantasy', year: 2026, rating: 8.2, runtime: 145, revenue: 478000000, isTrending: false },
  { title: 'Velocity', genre: 'Action', year: 2026, rating: 7.8, runtime: 112, revenue: 412000000, isTrending: false },
  { title: 'Dreamcatcher', genre: 'Horror', year: 2025, rating: 7.6, runtime: 98, revenue: 189000000, isTrending: false },
  { title: 'Northern Lights', genre: 'Drama', year: 2026, rating: 8.7, runtime: 151, revenue: 523000000, isTrending: false },
];

const GENRES = [
  { genre: 'Action', count: 4820, avgRating: 7.8, percentage: 19.5, totalRevenue: 18200000000, color: '#3b82f6' },
  { genre: 'Drama', count: 3940, avgRating: 8.2, percentage: 16.0, totalRevenue: 12400000000, color: '#a855f7' },
  { genre: 'Sci-Fi', count: 2180, avgRating: 8.4, percentage: 8.8, totalRevenue: 21300000000, color: '#fbbf24' },
  { genre: 'Comedy', count: 3210, avgRating: 7.1, percentage: 13.0, totalRevenue: 9800000000, color: '#ec4899' },
  { genre: 'Thriller', count: 1890, avgRating: 7.6, percentage: 7.7, totalRevenue: 8200000000, color: '#34d399' },
  { genre: 'Fantasy', count: 1540, avgRating: 8.0, percentage: 6.2, totalRevenue: 15600000000, color: '#f97316' },
  { genre: 'Horror', count: 1680, avgRating: 6.9, percentage: 6.8, totalRevenue: 5400000000, color: '#06b6d4' },
  { genre: 'Animation', count: 1420, avgRating: 8.1, percentage: 5.8, totalRevenue: 14200000000, color: '#ef4444' },
];

const TRENDING_MOVIES = [
  { title: 'Interstellar: Beyond', genre: 'Sci-Fi', weeklyViews: 2840000, trendScore: 98, changePercent: 24.5 },
  { title: 'Bloom', genre: 'Animation', weeklyViews: 2120000, trendScore: 94, changePercent: 18.2 },
  { title: 'Neon Ronin', genre: 'Action', weeklyViews: 1960000, trendScore: 91, changePercent: 12.8 },
  { title: 'Echoes of Mars', genre: 'Sci-Fi', weeklyViews: 1780000, trendScore: 88, changePercent: -3.4 },
  { title: 'The Last Horizon', genre: 'Drama', weeklyViews: 1640000, trendScore: 85, changePercent: 8.1 },
  { title: 'Code Zero', genre: 'Thriller', weeklyViews: 1520000, trendScore: 82, changePercent: -1.2 },
  { title: 'Midnight Protocol', genre: 'Action', weeklyViews: 1380000, trendScore: 78, changePercent: 5.6 },
  { title: 'Northern Lights', genre: 'Drama', weeklyViews: 1210000, trendScore: 74, changePercent: 15.3 },
];

const TRENDING_GENRES = [
  { genre: 'Sci-Fi', trendScore: 95, changePercent: 22.4 },
  { genre: 'Animation', trendScore: 89, changePercent: 15.8 },
  { genre: 'Action', trendScore: 82, changePercent: 4.2 },
  { genre: 'Drama', trendScore: 76, changePercent: -2.1 },
  { genre: 'Thriller', trendScore: 71, changePercent: 8.5 },
  { genre: 'Fantasy', trendScore: 68, changePercent: -5.3 },
  { genre: 'Horror', trendScore: 62, changePercent: 3.7 },
  { genre: 'Comedy', trendScore: 58, changePercent: -1.9 },
];

const BOX_OFFICE = [
  { rank: 1, title: 'Bloom', weekendRevenue: 142000000, totalRevenue: 945000000, weeks: 4, change: 0 },
  { rank: 2, title: 'Interstellar: Beyond', weekendRevenue: 98000000, totalRevenue: 892000000, weeks: 6, change: 1 },
  { rank: 3, title: 'Echoes of Mars', weekendRevenue: 87000000, totalRevenue: 834000000, weeks: 5, change: -1 },
  { rank: 4, title: 'Neon Ronin', weekendRevenue: 64000000, totalRevenue: 723000000, weeks: 8, change: 0 },
  { rank: 5, title: 'Whispers of Avalon', weekendRevenue: 52000000, totalRevenue: 612000000, weeks: 10, change: 2 },
  { rank: 6, title: 'Midnight Protocol', weekendRevenue: 41000000, totalRevenue: 567000000, weeks: 7, change: -1 },
  { rank: 7, title: 'Northern Lights', weekendRevenue: 38000000, totalRevenue: 523000000, weeks: 3, change: 3 },
  { rank: 8, title: 'Celestial', weekendRevenue: 29000000, totalRevenue: 478000000, weeks: 9, change: -2 },
  { rank: 9, title: 'The Last Horizon', weekendRevenue: 24000000, totalRevenue: 456000000, weeks: 12, change: 0 },
  { rank: 10, title: 'Velocity', weekendRevenue: 18000000, totalRevenue: 412000000, weeks: 6, change: 1 },
];

const INSIGHTS = [
  { type: 'record', title: 'Bloom Breaks Records', description: 'The animated epic becomes the highest-grossing non-sequel of 2026, surpassing projections by 340%.', value: '$945M worldwide' },
  { type: 'milestone', title: 'Sci-Fi Renaissance', description: 'Sci-Fi genre achieves highest average rating in a decade, driven by Interstellar: Beyond and Echoes of Mars.', value: '8.4 avg rating' },
  { type: 'surprise', title: 'Northern Lights Breakout', description: 'Independent drama climbs 3 spots in box office rankings in just its 3rd week with stellar word-of-mouth.', value: '+15.3% momentum' },
  { type: 'trend', title: 'Animation Surge', description: 'Animation genre views up 89% YoY, driven by family audiences returning to cinemas post-streaming fatigue.', value: '+89% viewership' },
  { type: 'franchise', title: 'Original IPs Dominate', description: 'For the first time since 2019, original (non-franchise) films hold 7 of the top 10 box office positions.', value: '70% original' },
  { type: 'surprise', title: 'Runtime Sweet Spot', description: 'Films between 120-150 minutes earn 2.3x more revenue on average than those under 100 minutes.', value: '2.3x multiplier' },
];

/* ── Formatters ── */
function fmtMoney(n) {
  if (!n && n !== 0) return '—';
  if (n >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return '$' + (n / 1e6).toFixed(1) + 'M';
  return '$' + n.toLocaleString();
}

/* ── Chart.js global config ── */
Chart.defaults.color = '#64748b';
Chart.defaults.font.family = 'Outfit';
Chart.defaults.font.size = 12;
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.padding = 16;

function createGradient(ctx, c1, c2) {
  const g = ctx.createLinearGradient(0, 0, 0, 260);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  return g;
}

/* ── Navigation ── */
const navBtns = document.querySelectorAll('.glass-btn[data-page]');
const pages = document.querySelectorAll('.page');

navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    navBtns.forEach(b => b.classList.remove('active'));
    pages.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const pg = document.getElementById('page-' + btn.dataset.page);
    pg.classList.add('active');
    pg.style.animation = 'none';
    pg.offsetHeight;
    pg.style.animation = '';
    ensureLoaded(btn.dataset.page);
  });
});

/* ═══════════════════════════════════════
   HOME PAGE
   ═══════════════════════════════════════ */
function loadHome() {
  const totalRevenue = MOVIES.reduce((s, m) => s + m.revenue, 0);
  const avgRating = (MOVIES.reduce((s, m) => s + m.rating, 0) / MOVIES.length).toFixed(1);

  document.getElementById('home-stats').innerHTML = `
    ${statCard('Total Library', '24,680', 'films indexed', 'blue', iconFilm())}
    ${statCard('Avg Score', avgRating, 'audience rating', 'purple', iconStar(), '+0.3 trend', 'up')}
    ${statCard('Global Revenue', fmtMoney(totalRevenue), 'tracked films', 'amber', iconDollar(), '+18.4%', 'up')}
    ${statCard('Genres', '47', 'categories', 'teal', iconGrid(), '+3 new', 'up')}
  `;

  const featured = MOVIES.filter(m => m.isTrending).slice(0, 5);
  document.getElementById('home-featured').innerHTML = featured.map((m, i) => movieCard(m, i)).join('');
  document.getElementById('home-recent').innerHTML = MOVIES.slice(0, 8).map((m, i) => movieListItem(m, i)).join('');
}

/* ═══════════════════════════════════════
   ANALYTICS PAGE
   ═══════════════════════════════════════ */
let genreChartInst, ratingsChartInst, revenueChartInst, releaseChartInst;

function loadAnalytics() {
  const totalMovies = GENRES.reduce((s, g) => s + g.count, 0);
  const avgRat = (GENRES.reduce((s, g) => s + g.avgRating * g.count, 0) / totalMovies).toFixed(1);
  const totalRev = GENRES.reduce((s, g) => s + g.totalRevenue, 0);

  document.getElementById('analytics-stats').innerHTML = `
    ${statCard('Total Films', totalMovies.toLocaleString(), '', 'blue', iconFilm())}
    ${statCard('Avg Rating', avgRat, '', 'purple', iconStar())}
    ${statCard('Total Revenue', fmtMoney(totalRev), '', 'amber', iconDollar())}
    ${statCard('This Year', '3,240 releases', '', 'teal', iconCalendar())}
  `;

  // Genre Doughnut
  const gc = document.getElementById('genreChart');
  if (genreChartInst) genreChartInst.destroy();
  genreChartInst = new Chart(gc, {
    type: 'doughnut',
    data: {
      labels: GENRES.map(g => g.genre),
      datasets: [{ data: GENRES.map(g => g.count), backgroundColor: GENRES.map(g => g.color), borderColor: 'rgba(0,0,0,0.3)', borderWidth: 2, hoverOffset: 10 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '68%',
      plugins: { legend: { position: 'right', labels: { color: '#94a3b8', font: { size: 11 }, padding: 12 } }, tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.raw.toLocaleString()} films` } } }
    }
  });

  // Ratings Line
  const years = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  const ratings = [7.6, 7.5, 7.3, 7.8, 7.9, 8.0, 8.1, 8.3, 8.4];
  const rc = document.getElementById('ratingsChart');
  if (ratingsChartInst) ratingsChartInst.destroy();
  ratingsChartInst = new Chart(rc, {
    type: 'line',
    data: {
      labels: years,
      datasets: [{
        label: 'Avg Rating', data: ratings,
        borderColor: '#3b82f6', backgroundColor: createGradient(rc.getContext('2d'), 'rgba(59,130,246,0.15)', 'rgba(59,130,246,0.01)'),
        borderWidth: 2.5, pointBackgroundColor: '#3b82f6', pointRadius: 4, pointHoverRadius: 7, fill: true, tension: 0.4,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.03)' } },
        y: { min: 7, max: 9, ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.03)' } }
      }
    }
  });

  // Revenue Bar
  const rvc = document.getElementById('revenueChart');
  if (revenueChartInst) revenueChartInst.destroy();
  revenueChartInst = new Chart(rvc, {
    type: 'bar',
    data: {
      labels: GENRES.map(g => g.genre),
      datasets: [{ label: 'Revenue ($B)', data: GENRES.map(g => g.totalRevenue / 1e9), backgroundColor: GENRES.map(g => g.color + '80'), borderColor: GENRES.map(g => g.color), borderWidth: 1.5, borderRadius: 6, barPercentage: 0.65 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ` $${ctx.raw.toFixed(1)}B` } } },
      scales: {
        x: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { display: false } },
        y: { ticks: { color: '#64748b', callback: v => '$' + v + 'B' }, grid: { color: 'rgba(255,255,255,0.03)' } }
      }
    }
  });

  // Release Trend Area
  const rlc = document.getElementById('releaseChart');
  if (releaseChartInst) releaseChartInst.destroy();
  releaseChartInst = new Chart(rlc, {
    type: 'line',
    data: {
      labels: years,
      datasets: [{
        label: 'Releases', data: [2100, 2340, 1800, 2450, 2680, 2890, 3020, 3150, 3240],
        borderColor: '#a855f7', backgroundColor: createGradient(rlc.getContext('2d'), 'rgba(168,85,247,0.15)', 'rgba(168,85,247,0.01)'),
        borderWidth: 2.5, pointRadius: 4, pointBackgroundColor: '#a855f7', fill: true, tension: 0.4,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.03)' } },
        y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.03)' } }
      }
    }
  });

  // Genre table
  const tbody = document.querySelector('#genre-table tbody');
  tbody.innerHTML = GENRES.map((g, i) => `
    <tr>
      <td><span style="display:inline-flex;align-items:center;gap:8px;"><span style="width:10px;height:10px;border-radius:50%;background:${g.color};display:inline-block;box-shadow:0 0 6px ${g.color}40;"></span><strong>${g.genre}</strong></span></td>
      <td style="color:#94a3b8;font-family:'Space Grotesk',monospace;">${g.count.toLocaleString()}</td>
      <td class="hide-mobile" style="color:#fbbf24;font-family:'Space Grotesk',monospace;font-weight:700;">${g.avgRating.toFixed(1)}</td>
      <td>
        <div class="pct-bar-wrap">
          <div class="pct-bar-bg"><div class="pct-bar-fill" style="width:${g.percentage}%;background:${g.color};"></div></div>
          <span class="pct-label">${g.percentage.toFixed(0)}%</span>
        </div>
      </td>
      <td class="hide-mobile" style="color:#94a3b8;font-family:'Space Grotesk',monospace;">${fmtMoney(g.totalRevenue)}</td>
    </tr>
  `).join('');
}

/* ═══════════════════════════════════════
   TRENDS PAGE
   ═══════════════════════════════════════ */
let momentumChartInst;

function loadTrends() {
  document.getElementById('trending-movies').innerHTML = TRENDING_MOVIES.map((m, i) => `
    <div class="trend-card">
      <div class="trend-rank">${i + 1}</div>
      <div class="trend-thumb-placeholder glass-panel" style="background:${POSTER_GRADIENTS[i % POSTER_GRADIENTS.length]};">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/></svg>
      </div>
      <div class="trend-info">
        <div class="trend-title">${m.title}</div>
        <div class="trend-meta">${m.genre} · ${(m.weeklyViews / 1e6).toFixed(1)}M views</div>
      </div>
      <div class="trend-score-wrap">
        <div class="trend-score">${m.trendScore}</div>
        <div class="trend-change ${m.changePercent >= 0 ? 'up' : 'down'}">${m.changePercent >= 0 ? '▲' : '▼'} ${Math.abs(m.changePercent).toFixed(1)}%</div>
      </div>
    </div>
  `).join('');

  document.getElementById('trending-genres').innerHTML = TRENDING_GENRES.map(g => `
    <div class="genre-trend-row">
      <div class="genre-name">${g.genre}</div>
      <div class="genre-bar-wrap">
        <div class="genre-bar-bg"><div class="genre-bar-fill" style="width:${g.trendScore}%;"></div></div>
      </div>
      <div class="genre-score">${g.trendScore}</div>
      <div class="genre-change ${g.changePercent >= 0 ? 'up trend-change' : 'down trend-change'}">${g.changePercent >= 0 ? '▲' : '▼'} ${Math.abs(g.changePercent).toFixed(1)}%</div>
    </div>
  `).join('');

  // Momentum radar chart
  const mc = document.getElementById('momentumChart');
  if (momentumChartInst) momentumChartInst.destroy();
  momentumChartInst = new Chart(mc, {
    type: 'radar',
    data: {
      labels: TRENDING_GENRES.map(g => g.genre),
      datasets: [
        { label: 'This Week', data: TRENDING_GENRES.map(g => g.trendScore), borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.1)', borderWidth: 2, pointBackgroundColor: '#3b82f6', pointRadius: 4 },
        { label: 'Last Week', data: TRENDING_GENRES.map(g => Math.max(20, g.trendScore - g.changePercent * 0.8)), borderColor: '#a855f7', backgroundColor: 'rgba(168,85,247,0.05)', borderWidth: 1.5, borderDash: [4, 4], pointBackgroundColor: '#a855f7', pointRadius: 3 },
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#94a3b8' } } },
      scales: { r: { angleLines: { color: 'rgba(255,255,255,0.06)' }, grid: { color: 'rgba(255,255,255,0.06)' }, pointLabels: { color: '#94a3b8', font: { size: 11 } }, ticks: { display: false }, suggestedMin: 0, suggestedMax: 100 } }
    }
  });
}

/* ═══════════════════════════════════════
   BOX OFFICE PAGE
   ═══════════════════════════════════════ */
let boBarChartInst, boSplitChartInst;

function loadBoxOffice() {
  const totalWeekend = BOX_OFFICE.reduce((s, b) => s + b.weekendRevenue, 0);
  const totalAll = BOX_OFFICE.reduce((s, b) => s + b.totalRevenue, 0);

  document.getElementById('bo-stats').innerHTML = `
    ${statCard('Weekend Revenue', fmtMoney(totalWeekend), 'this weekend', 'blue', iconDollar(), '+12.4% vs last wknd', 'up')}
    ${statCard('Year-to-Date', fmtMoney(totalAll), 'cumulative', 'purple', iconTrend())}
    ${statCard('#1 Film', 'Bloom', '$142M weekend', 'amber', iconTrophy())}
    ${statCard('Tracked Films', '10 titles', 'top performers', 'teal', iconFilm())}
  `;

  // Weekend Bar Chart
  const bbc = document.getElementById('boBarChart');
  if (boBarChartInst) boBarChartInst.destroy();
  boBarChartInst = new Chart(bbc, {
    type: 'bar',
    data: {
      labels: BOX_OFFICE.slice(0, 6).map(b => b.title.length > 12 ? b.title.slice(0, 12) + '…' : b.title),
      datasets: [{
        label: 'Weekend ($M)', data: BOX_OFFICE.slice(0, 6).map(b => b.weekendRevenue / 1e6),
        backgroundColor: BOX_OFFICE.slice(0, 6).map((_, i) => COLORS[i] + '80'), borderColor: BOX_OFFICE.slice(0, 6).map((_, i) => COLORS[i]), borderWidth: 1.5, borderRadius: 6, barPercentage: 0.6
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, indexAxis: 'y',
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ` $${ctx.raw.toFixed(0)}M` } } },
      scales: { x: { ticks: { color: '#64748b', callback: v => '$' + v + 'M' }, grid: { color: 'rgba(255,255,255,0.03)' } }, y: { ticks: { color: '#94a3b8', font: { size: 11 } }, grid: { display: false } } }
    }
  });

  // Revenue Split Doughnut
  const bsc = document.getElementById('boSplitChart');
  if (boSplitChartInst) boSplitChartInst.destroy();
  boSplitChartInst = new Chart(bsc, {
    type: 'doughnut',
    data: {
      labels: ['Domestic', 'International', 'Streaming'],
      datasets: [{ data: [38, 47, 15], backgroundColor: ['#3b82f6', '#a855f7', '#34d399'], borderColor: 'rgba(0,0,0,0.3)', borderWidth: 2, hoverOffset: 8 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: '65%',
      plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', padding: 16 } }, tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.raw}%` } } }
    }
  });

  // Box Office Table
  const tbody = document.querySelector('#bo-table tbody');
  tbody.innerHTML = BOX_OFFICE.map(e => {
    const rankClass = e.rank === 1 ? 'bo-rank-1' : e.rank === 2 ? 'bo-rank-2' : e.rank === 3 ? 'bo-rank-3' : 'bo-rank-n';
    const chg = e.change === 0 ? '<span class="bo-change same">—</span>'
      : e.change > 0 ? `<span class="bo-change up">▲${e.change}</span>`
        : `<span class="bo-change down">▼${Math.abs(e.change)}</span>`;
    return `
      <tr>
        <td><div class="bo-rank-badge ${rankClass}">${e.rank}</div></td>
        <td><span style="font-weight:600;color:#fff;">${e.title}</span></td>
        <td class="hide-mobile" style="font-family:'Space Grotesk',monospace;color:#3b82f6;font-weight:700;">${fmtMoney(e.weekendRevenue)}</td>
        <td style="font-family:'Space Grotesk',monospace;font-weight:700;">${fmtMoney(e.totalRevenue)}</td>
        <td class="hide-mobile" style="color:#94a3b8;">${e.weeks}w</td>
        <td class="hide-mobile">${chg}</td>
      </tr>
    `;
  }).join('');
}

/* ═══════════════════════════════════════
   INSIGHTS PAGE
   ═══════════════════════════════════════ */
function loadInsights() {
  document.getElementById('insights-cards').innerHTML = INSIGHTS.map(ins => `
    <div class="insight-card glass-panel ${ins.type}">
      <div class="insight-type ${ins.type}">${ins.type.toUpperCase()}</div>
      <div class="insight-title">${ins.title}</div>
      <div class="insight-desc">${ins.description}</div>
      <span class="insight-value">${ins.value}</span>
    </div>
  `).join('');

  document.getElementById('insights-kpis').innerHTML = `
    <div class="kpi-row">
      <div class="kpi-item glass-panel">
        <div class="kpi-label">Audience Score</div>
        <div class="kpi-val" style="color:#3b82f6;">87.4%</div>
      </div>
      <div class="kpi-item glass-panel">
        <div class="kpi-label">Critics Score</div>
        <div class="kpi-val" style="color:#a855f7;">91.2%</div>
      </div>
    </div>
    <div class="kpi-row">
      <div class="kpi-item glass-panel" style="grid-column:span 2;">
        <div class="kpi-label">Breakout Title</div>
        <div class="kpi-val" style="font-size:16px;">Bloom — $945M</div>
      </div>
    </div>
    <div class="kpi-row">
      <div class="kpi-item glass-panel">
        <div class="kpi-label">Sleeper Hit</div>
        <div class="kpi-val" style="font-size:15px;color:#34d399;">Northern Lights</div>
      </div>
      <div class="kpi-item glass-panel">
        <div class="kpi-label">Avg Runtime</div>
        <div class="kpi-val" style="font-size:18px;">134<span style="font-size:13px;color:#64748b;">m</span></div>
      </div>
    </div>
    <div class="kpi-item glass-panel" style="margin-bottom:0;">
      <div class="kpi-label">Most Anticipated</div>
      <div class="kpi-val" style="font-size:15px;color:#fbbf24;">Interstellar: Beyond 2</div>
    </div>
  `;
}

/* ═══════════════════════════════════════
   HELPER FUNCTIONS
   ═══════════════════════════════════════ */
function statCard(label, value, sub, color, icon, badge, badgeDir) {
  return `
    <div class="stat-card glass-panel ${color}">
      <div class="stat-header">
        <div class="stat-label">${label}</div>
        <div class="stat-icon ${color}">${icon}</div>
      </div>
      <div class="stat-value">${value}</div>
      ${sub ? `<div style="font-size:12px;color:#64748b;margin-top:2px;">${sub}</div>` : ''}
      ${badge ? `<div class="stat-badge ${badgeDir || ''}" style="margin-top:6px;">${badge}</div>` : ''}
    </div>
  `;
}

function movieCard(m, idx) {
  const bg = POSTER_GRADIENTS[idx % POSTER_GRADIENTS.length];
  return `
    <div class="movie-card glass-panel" style="background:${bg};">
      <div class="movie-poster-placeholder">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/>
          <line x1="7" y1="2" x2="7" y2="22"/>
          <line x1="17" y1="2" x2="17" y2="22"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
        </svg>
      </div>
      <div class="movie-overlay"></div>
      ${m.isTrending ? '<div class="movie-badge">TRENDING</div>' : ''}
      <div class="movie-info">
        <div class="movie-meta">
          <span>${m.genre.toUpperCase()}</span>
          <span class="dot"></span>
          <span>${m.year}</span>
        </div>
        <div class="movie-title-card">${m.title}</div>
        <div class="movie-stats-row">
          <div class="stat-item"><span class="star">★</span> ${m.rating.toFixed(1)}</div>
          <div class="stat-item">${m.runtime}m</div>
          <div class="stat-item">${fmtMoney(m.revenue)}</div>
        </div>
      </div>
    </div>
  `;
}

function movieListItem(m, idx) {
  const bg = POSTER_GRADIENTS[idx % POSTER_GRADIENTS.length];
  return `
    <div class="movie-list-item">
      <div class="movie-list-thumb-placeholder glass-panel" style="background:${bg};">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.3"><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/></svg>
      </div>
      <div class="movie-list-info">
        <div class="movie-list-title">${m.title}</div>
        <div class="movie-list-sub">
          <span class="genre-tag">${m.genre.toUpperCase()}</span>
          <span>${m.year}</span>
          <span>${m.runtime}m</span>
          <span>${fmtMoney(m.revenue)}</span>
        </div>
      </div>
      <div class="movie-list-rating">★ ${m.rating.toFixed(1)}</div>
    </div>
  `;
}

/* ── SVG Icon Helpers ── */
function iconFilm() { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>'; }
function iconStar() { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'; }
function iconDollar() { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>'; }
function iconGrid() { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>'; }
function iconCalendar() { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'; }
function iconTrend() { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>'; }
function iconTrophy() { return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>'; }

/* ═══════════════════════════════════════
   LAZY PAGE LOADING
   ═══════════════════════════════════════ */
const loaded = { home: false, analytics: false, trends: false, boxoffice: false, insights: false };

function ensureLoaded(page) {
  if (loaded[page]) return;
  loaded[page] = true;
  if (page === 'home') loadHome();
  if (page === 'analytics') loadAnalytics();
  if (page === 'trends') loadTrends();
  if (page === 'boxoffice') loadBoxOffice();
  if (page === 'insights') loadInsights();
}

/* Boot */
ensureLoaded('home');
