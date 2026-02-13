import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';
import CustomCursor from '../components/CustomCursor';

function Home() {
  useEffect(() => {
    // Smooth scrolling for anchor links
    const handleSmoothScroll = (e) => {
      const href = e.currentTarget.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
      anchor.addEventListener('click', handleSmoothScroll);
    });

    return () => {
      anchors.forEach(anchor => {
        anchor.removeEventListener('click', handleSmoothScroll);
      });
    };
  }, []);

  return (
    <div className="antialiased selection:bg-indigo-500/30 selection:text-white">
      <ParticleBackground />
      <CustomCursor />

      {/* 导航栏 */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="font-display font-bold text-xl tracking-tight flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                <span className="text-white text-sm font-bold">S</span>
              </div>
              <span className="text-white">Portfolio</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="nav-link text-sm text-gray-400 hover:text-white transition-colors">关于</a>
              <a href="#skills" className="nav-link text-sm text-gray-400 hover:text-white transition-colors">技能</a>
              <a href="#timeline" className="nav-link text-sm text-gray-400 hover:text-white transition-colors">经历</a>
              <a href="#projects" className="nav-link text-sm text-gray-400 hover:text-white transition-colors">项目</a>
              <a href="#contact" className="nav-link text-sm text-gray-400 hover:text-white transition-colors">联系</a>
            </div>

            <Link to="/resume" className="px-8 py-3 rounded-full border border-indigo-500/30 text-lg text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-500/50 transition-all duration-300 font-medium">
              查看简历
            </Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">

          {/* Hero区域 */}
          <section className="min-h-[80vh] flex flex-col justify-center items-start relative">
            <div className="absolute top-20 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative">
              <div className="fade-in-up inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-sm font-mono text-indigo-400 mb-6">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                西安科技大学 · 智能科学与技术专业
              </div>

              <h1 className="fade-in-up delay-100 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
                  亢奔腾<br />
                  <span className="text-gradient">
                    智能科学与技术专业<br />
                    全栈开发者
                  </span>
                </h1>

              <p className="fade-in-up delay-200 text-lg md:text-xl text-gray-400 max-w-2xl mb-4 leading-relaxed font-medium">
                专注智能技术与前端开发的探索者
              </p>

              <p className="fade-in-up delay-200 text-base text-gray-500 max-w-2xl mb-10 leading-relaxed">
                用技术视角理解世界，用代码构建可落地的作品与解决方案
              </p>

              <div className="fade-in-up delay-300 flex flex-wrap gap-4">
                <a href="#projects" className="group px-8 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 flex items-center gap-2">
                  查看作品
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                  </svg>
                </a>
                <a href="#about" className="px-8 py-4 rounded-full glass-panel text-white font-medium hover:bg-white/5 transition-all duration-300">
                  了解更多
                </a>
              </div>
            </div>

            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 animate-bounce">
              <span className="text-xs font-mono">SCROLL</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
          </section>

          {/* 关于我 */}
          <section id="about" className="py-32">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-display text-4xl font-bold mb-6 text-gradient">关于我</h2>
                <div className="space-y-4 text-gray-400 leading-relaxed">
                  <p>
                    我是西安科技大学在读学生，专业为<strong className="text-white">智能科学与技术专业</strong>。专注于人工智能基础、模式识别与前端开发，习惯用技术视角理解世界，用代码构建可落地的作品与解决方案。
                  </p>
                  <p>
                    具备日语能力考试 <span className="text-indigo-400 font-mono">JLPT N2</span> 证书，可无障碍阅读日文技术文档、前沿资料与行业文献，拥有跨语言、跨领域的学习与信息获取能力。
                  </p>
                  <p>
                    热衷于探索智能技术与交互界面的结合，追求高效、严谨、可扩展的代码逻辑与现代视觉体验。持续学习，持续迭代，在技术的道路上保持好奇与专注。
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="glass-panel rounded-2xl p-8 glow-accent">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="font-display text-3xl font-bold text-gradient mb-1">本科</div>
                      <div className="text-xs text-gray-500 font-mono">在读学位</div>
                    </div>
                    <div className="text-center">
                      <div className="font-display text-3xl font-bold text-gradient mb-1">N2</div>
                      <div className="text-xs text-gray-500 font-mono">日语能力</div>
                    </div>
                    <div className="text-center">
                      <div className="font-display text-3xl font-bold text-gradient mb-1">AI</div>
                      <div className="text-xs text-gray-500 font-mono">专业方向</div>
                    </div>
                    <div className="text-center">
                      <div className="font-display text-3xl font-bold text-gradient mb-1">Web</div>
                      <div className="text-xs text-gray-500 font-mono">开发领域</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 技能 */}
          <section id="skills" className="py-20">
            <h2 className="font-display text-3xl font-bold mb-12 text-center">技术栈</h2>
            <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
              <span className="skill-tag px-6 py-3 rounded-full text-sm font-mono text-indigo-300">HTML / CSS / JavaScript</span>
              <span className="skill-tag px-6 py-3 rounded-full text-sm font-mono text-indigo-300">React / Vite / Git</span>
              <span className="skill-tag px-6 py-3 rounded-full text-sm font-mono text-cyan-300">模式识别</span>
              <span className="skill-tag px-6 py-3 rounded-full text-sm font-mono text-cyan-300">机器学习基础</span>
              <span className="skill-tag px-6 py-3 rounded-full text-sm font-mono text-purple-300">JLPT N2 日语</span>
              <span className="skill-tag px-6 py-3 rounded-full text-sm font-mono text-pink-300">视频剪辑软件</span>
            </div>
          </section>

          {/* 时间线 */}
          <section id="timeline" className="py-32">
            <h2 className="font-display text-3xl font-bold mb-16 text-center text-gradient">学习历程</h2>
            <div className="max-w-2xl mx-auto space-y-12">
              <div className="timeline-item">
                <div className="font-mono text-sm text-indigo-400 mb-2">2022 – 至今</div>
                <h3 className="text-xl font-semibold text-white mb-2">西安科技大学</h3>
                <p className="text-gray-400">智能科学与技术专业 本科在读</p>
              </div>
              <div className="timeline-item">
                <div className="font-mono text-sm text-indigo-400 mb-2">2025</div>
                <h3 className="text-xl font-semibold text-white mb-2">日语能力考试（JLPT）N2 证书</h3>
                <p className="text-gray-400">考取日语能力考试 N2 证书，具备跨语言技术文档阅读能力</p>
              </div>
              <div className="timeline-item">
                <div className="font-mono text-sm text-indigo-400 mb-2">2025</div>
                <h3 className="text-xl font-semibold text-white mb-2">系统学习前端开发</h3>
                <p className="text-gray-400">掌握 React / Vite 技术栈，构建现代化 Web 应用</p>
              </div>

            </div>
          </section>

          {/* 项目 */}
          <section id="projects" className="py-32">
            <h2 className="font-display text-3xl font-bold mb-16 text-center text-gradient">项目作品</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* 项目1 */}
              <div className="glass-panel rounded-2xl p-8 hover-lift group">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                    <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                  </div>
                  <a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  </a>
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-white">个人主页</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  基于 React + Vite 构建的个人展示网站，融合科技风设计与响应式布局
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400 font-mono">React</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400 font-mono">CSS</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400 font-mono">Vite</span>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5">
                  <span className="text-xs text-gray-500 font-mono">GitHub：【你的GitHub链接】</span>
                </div>
              </div>

              {/* 项目2 */}
              <div className="glass-panel rounded-2xl p-8 hover-lift group">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                    </svg>
                  </div>
                  <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  </a>
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-white">年会网站</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  企业/校园年会专属展示网站，包含节目单、抽奖互动、签到统计等功能
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400 font-mono">React</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400 font-mono">响应式布局</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400 font-mono">本地存储</span>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5">
                  <span className="text-xs text-gray-500 font-mono">GitHub：【你的GitHub链接】</span>
                </div>
              </div>

              {/* 项目3: 清云API网络平台 */}
              <div className="glass-panel rounded-2xl p-8 hover-lift group">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                    <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                    </svg>
                  </div>
                  <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  </a>
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-white">清云API网络平台</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  聚合多种实用功能接口的云服务平台，为开发者提供稳定、高效的API调用服务
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400 font-mono">Node.js</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400 font-mono">Express</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400 font-mono">API</span>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5">
                  <span className="text-xs text-gray-500 font-mono">GitHub：【你的GitHub链接】</span>
                </div>
              </div>
            </div>
          </section>

          {/* 联系方式 */}
          <section id="contact" className="py-32">
            <div className="glass-panel rounded-3xl p-12 text-center max-w-3xl mx-auto">
              <h2 className="font-display text-3xl font-bold mb-6 text-gradient">联系我</h2>
              <p className="text-gray-400 mb-10">有合作意向或技术交流，欢迎通过以下方式联系</p>

              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <a href="https://github.com/rafairu" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-indigo-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  <span className="text-gray-300 font-mono">rafairu</span>
                </a>
                <a href="mailto:1074582030@qq.com" className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                  <span className="text-gray-300 font-mono">1074582030@qq.com</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="relative z-10 border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gray-500 text-sm font-mono">
            © 2026 亢奔腾
          </div>
          <div className="text-gray-600 text-xs">
            Crafted with React & Tailwind
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
