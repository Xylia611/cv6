const portfolioData = {
  projects: [
    { title: '拾光 · 一款给家人的相册', type: '产品设计 / 2024', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=85', alt: '人物肖像' },
    { title: 'Nook · 让灵感有个家', type: '品牌 + 前端 / 2023', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85', alt: '明亮的工作空间' },
    { title: '慢下来 · 城市声音地图', type: '交互实验 / 2023', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85', alt: '城市街道俯瞰' },
    { title: '小满 · AI 写作伙伴', type: '体验设计 / 2022', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85', alt: '复古电脑' }
  ],
  experience: [
    ['2022—现在', '独立设计师 / 开发者', '上海'],
    ['2020—2022', '微光科技 · 产品设计师', '上海'],
    ['2018—2020', '未然工作室 · 视觉设计师', '杭州']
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