const portfolioData = {
  projects: [
    { title: 'UI Design', type: '产品设计 / 2026', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=85', alt: '人物肖像' },
    { title: 'GameStart Interface', type: '品牌 + 前端 / 2023', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85', alt: '明亮的工作空间' },
    { title: 'Graphic Design Poster', type: '交互实验 / 2023', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85', alt: '城市街道俯瞰' },
    { title: 'Lotus Memory', type: '体验设计 / 2022', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85', alt: '复古电脑' }
  ],
  experience: [
    ['2026—现在', '岭南大学 · 艺术科技与商业 · 理学硕士（MSc）在读', '香港'],
    ['2021—2025', '西南财经大学天府学院 · 数字媒体艺术 · 学士', '成都'],
    ['2025.09—至今', '四川骋目琅嬛文化传播有限公司 · 研学部设计师（全职）', '阅读'],
    ['2023.02—2023.08', '在 AI 时代，设计师还要画图吗？', '阅读']
  ],
  journal: [
    ['06.18', '关于“留白”的一些产品实践', '阅读'],
    ['05.02', '我如何开始一个新的个人项目', '阅读'],
    ['03.27', '在 AI 时代，设计师还要画图吗？', '阅读']
  ]
};

const projectGrid = document.querySelector('#project-grid');
projectGrid.innerHTML = portfolioData.projects.map((project, index) => `
  <article class="project-card reveal" style="--i:${index}">
    <div class="project-image"><img src="${project.image}" alt="${project.alt}" loading="lazy" /></div>
    <div class="project-meta"><div class="project-title">${project.title}</div><div class="project-type">${project.type}</div></div>
  </article>
`).join('');

document.querySelector('#experience-list').innerHTML = portfolioData.experience.map(item => `
  <div class="experience-row"><span>${item[0]}</span><strong>${item[1]}</strong><span>${item[2]}</span></div>
`).join('');

document.querySelector('#journal-list').innerHTML = portfolioData.journal.map(item => `
  <a class="journal-row" href="#contact"><time>${item[0]}</time><h3>${item[1]}</h3><span aria-label="打开文章">↗</span></a>
`).join('');