const portfolioData = {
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

document.querySelector('#experience-list').innerHTML = portfolioData.experience.map(item => `
  <div class="experience-row"><span>${item[0]}</span><strong>${item[1]}</strong><span>${item[2]}</span></div>
`).join('');

document.querySelector('#journal-list').innerHTML = portfolioData.journal.map(item => `
  <a class="journal-row" href="#contact"><time>${item[0]}</time><h3>${item[1]}</h3><span aria-label="打开文章">↗</span></a>
`).join('');
