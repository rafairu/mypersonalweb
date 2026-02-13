import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Resume = () => {
  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    window.print(); // Browser's print dialog allows saving as PDF
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Print-specific styles */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .resume-container {
            max-width: 100% !important;
            padding: 0 !important;
            background: white !important;
            color: black !important;
          }
          body { background: white !important; }
          .glass-panel {
            background: white !important;
            border: 1px solid #e5e7eb !important;
            box-shadow: none !important;
          }
          .section-title {
            color: #1f2937 !important;
            border-bottom: 2px solid #6366f1 !important;
          }
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>

      {/* Navigation Bar - No Print */}
      <nav className="no-print fixed top-0 w-full z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="font-display font-bold text-xl tracking-tight flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                <span className="text-white text-sm font-bold">S</span>
              </div>
              <span className="text-white">返回主页</span>
            </Link>

            <div className="flex gap-4">
              <button
                onClick={handleDownloadPDF}
                className="px-6 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300"
              >
                下载 PDF
              </button>
              <button
                onClick={handlePrint}
                className="px-6 py-2 rounded-full border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-500/50 transition-all duration-300 font-medium"
              >
                打印
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Resume Content */}
      <div className="resume-container pt-32 pb-20 px-6 max-w-5xl mx-auto">
        <div className="glass-panel rounded-2xl p-12 bg-white/5">

          {/* Header */}
          <header className="mb-12 text-center border-b border-white/10 pb-8">
            <h1 className="font-display text-5xl font-bold text-white mb-4">亢奔腾</h1>
            <div className="flex flex-wrap justify-center gap-6 text-gray-400 text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <span>1074582030@qq.com</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                <span>github.com/rafairu</span>
              </div>
            </div>
          </header>

          {/* Education */}
          <section className="mb-10">
            <h2 className="section-title text-2xl font-display font-bold text-white mb-6 pb-2 border-b border-indigo-500/30">
              教育背景
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-1">西安科技大学</h3>
                  <p className="text-gray-400">智能科学与技术专业 · 本科</p>
                </div>
                <span className="text-indigo-400 font-mono text-sm">2022 - 至今</span>
              </div>
              <div className="pl-4 border-l-2 border-indigo-500/20">
                <p className="text-gray-400 text-sm leading-relaxed">
                  专注于人工智能基础、模式识别与前端开发，具备扎实的计算机科学基础和编程能力
                </p>
              </div>
            </div>
          </section>

          {/* Skills */}
          <section className="mb-10">
            <h2 className="section-title text-2xl font-display font-bold text-white mb-6 pb-2 border-b border-indigo-500/30">
              专业技能
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">前端开发</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>• HTML5 / CSS3 / JavaScript (ES6+)</li>
                  <li>• React 19 / Vite 开发工具链</li>
                  <li>• Tailwind CSS / 响应式设计</li>
                  <li>• Git 版本控制</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">人工智能</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>• 机器学习基础理论</li>
                  <li>• 模式识别与图像处理</li>
                  <li>• Python 数据分析</li>
                  <li>• 算法设计与分析</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">后端开发</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>• Node.js / Express 框架</li>
                  <li>• RESTful API 设计</li>
                  <li>• 数据库基础（SQL/NoSQL）</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">语言能力</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>• 日语：JLPT N2 证书</li>
                  <li>• 英语：技术文档阅读</li>
                  <li>• 中文：母语</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="mb-10">
            <h2 className="section-title text-2xl font-display font-bold text-white mb-6 pb-2 border-b border-indigo-500/30">
              项目经验
            </h2>
            <div className="space-y-6">

              {/* Project 1 */}
              <div className="border-l-2 border-indigo-500/30 pl-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-white">个人作品集网站</h3>
                  <span className="text-indigo-400 font-mono text-sm">2026</span>
                </div>
                <div className="mb-2 flex flex-wrap gap-2">
                  <span className="px-2 py-1 rounded bg-indigo-500/10 text-indigo-300 text-xs font-mono">React</span>
                  <span className="px-2 py-1 rounded bg-indigo-500/10 text-indigo-300 text-xs font-mono">Vite</span>
                  <span className="px-2 py-1 rounded bg-indigo-500/10 text-indigo-300 text-xs font-mono">Tailwind CSS</span>
                </div>
                <ul className="space-y-1 text-gray-400 text-sm">
                  <li>• 使用 React + Vite 构建现代化单页应用，展示个人项目与技能</li>
                  <li>• 实现粒子动画背景、自定义光标等交互特效，提升用户体验</li>
                  <li>• 采用玻璃态设计（Glassmorphism）和渐变配色，打造科技感视觉风格</li>
                  <li>• 响应式布局设计，适配多种设备尺寸</li>
                </ul>
              </div>

              {/* Project 2 */}
              <div className="border-l-2 border-indigo-500/30 pl-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-white">企业年会展示网站</h3>
                  <span className="text-indigo-400 font-mono text-sm">2026</span>
                </div>
                <div className="mb-2 flex flex-wrap gap-2">
                  <span className="px-2 py-1 rounded bg-cyan-500/10 text-cyan-300 text-xs font-mono">React</span>
                  <span className="px-2 py-1 rounded bg-cyan-500/10 text-cyan-300 text-xs font-mono">本地存储</span>
                  <span className="px-2 py-1 rounded bg-cyan-500/10 text-cyan-300 text-xs font-mono">响应式</span>
                </div>
                <ul className="space-y-1 text-gray-400 text-sm">
                  <li>• 开发企业/校园年会专属展示网站，集成节目单、签到统计等功能</li>
                  <li>• 实现抽奖互动模块，支持实时抽奖与中奖名单展示</li>
                  <li>• 使用本地存储技术管理用户数据，无需后端服务器</li>
                  <li>• 优化移动端体验，确保在不同场景下流畅运行</li>
                </ul>
              </div>

              {/* Project 3 */}
              <div className="border-l-2 border-indigo-500/30 pl-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-white">清云API网络平台</h3>
                  <span className="text-indigo-400 font-mono text-sm">2025</span>
                </div>
                <div className="mb-2 flex flex-wrap gap-2">
                  <span className="px-2 py-1 rounded bg-purple-500/10 text-purple-300 text-xs font-mono">Node.js</span>
                  <span className="px-2 py-1 rounded bg-purple-500/10 text-purple-300 text-xs font-mono">Express</span>
                  <span className="px-2 py-1 rounded bg-purple-500/10 text-purple-300 text-xs font-mono">RESTful API</span>
                </div>
                <ul className="space-y-1 text-gray-400 text-sm">
                  <li>• 构建聚合多种实用功能接口的云服务平台，为开发者提供API调用服务</li>
                  <li>• 设计并实现 RESTful API 架构，确保接口稳定性与可扩展性</li>
                  <li>• 处理API请求路由、数据验证与错误处理逻辑</li>
                  <li>• 部署上线并进行性能优化，保障服务可用性</li>
                </ul>
              </div>

            </div>
          </section>

          {/* Certifications */}
          <section className="mb-10">
            <h2 className="section-title text-2xl font-display font-bold text-white mb-6 pb-2 border-b border-indigo-500/30">
              证书与荣誉
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">日语能力考试（JLPT）N2</h3>
                  <p className="text-gray-400 text-sm">可无障碍阅读日文技术文档、前沿资料与行业文献</p>
                </div>
                <span className="text-indigo-400 font-mono text-sm">2025</span>
              </div>
            </div>
          </section>

          {/* Personal Statement */}
          <section>
            <h2 className="section-title text-2xl font-display font-bold text-white mb-6 pb-2 border-b border-indigo-500/30">
              个人陈述
            </h2>
            <div className="text-gray-400 text-sm leading-relaxed space-y-3">
              <p>
                我是一名专注于智能科学与前端开发的在读学生，具备扎实的编程基础和持续学习能力。
                在学习过程中，我注重理论与实践的结合，通过多个项目积累了从需求分析到部署上线的完整开发经验。
              </p>
              <p>
                我热衷于探索人工智能技术与Web交互界面的融合，追求编写高效、严谨、可维护的代码。
                具备跨语言学习能力（日语N2），能够快速获取前沿技术信息。保持对新技术的好奇心，
                持续迭代个人技能栈，期待在技术领域创造更多价值。
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Resume;
