export default function CrimsonDesertMVP() {
  const bossCards = [
    {
      title: '血刃骑士',
      tag: 'Boss Guide',
      desc: '高压近战 Boss，重点处理红光突刺与二阶段范围斩击。',
      image:
        'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200',
    },
    {
      title: '沙暴巨兽',
      tag: 'World Boss',
      desc: '开放世界大型 Boss，需要利用地形与骑乘机制。',
      image:
        'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200',
    },
    {
      title: '黑鸦审判者',
      tag: 'Elite Enemy',
      desc: '高速移动敌人，推荐使用远程爆发 Build。',
      image:
        'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200',
    },
  ]

  const builds = [
    {
      name: '双剑暴击流',
      role: '近战爆发',
    },
    {
      name: '长弓游侠流',
      role: '远程输出',
    },
    {
      name: '重甲反击流',
      role: '高容错坦克',
    },
  ]

  const categories = [
    'Boss攻略',
    'Build推荐',
    '地图探索',
    '武器装备',
    '主线流程',
    '隐藏收集',
  ]

  return (
    <div className="min-h-screen bg-[#09090c] text-white overflow-hidden">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl bg-black/40">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-wider text-yellow-400">
              CRIMSON DESERT
            </h1>
            <p className="text-sm text-zinc-400 mt-1">中文攻略资料站 MVP</p>
          </div>

          <nav className="hidden md:flex gap-8 text-sm text-zinc-300">
            <a className="hover:text-yellow-400 transition cursor-pointer">Boss</a>
            <a className="hover:text-yellow-400 transition cursor-pointer">Build</a>
            <a className="hover:text-yellow-400 transition cursor-pointer">地图</a>
            <a className="hover:text-yellow-400 transition cursor-pointer">装备</a>
            <a className="hover:text-yellow-400 transition cursor-pointer">主线</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative min-h-[78vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2000')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/60 to-[#09090c]" />

        <div className="relative max-w-7xl mx-auto px-6 w-full py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-sm text-yellow-300 mb-6">
              OPEN WORLD ACTION RPG
            </div>

            <h2 className="text-5xl md:text-7xl font-black leading-[0.95] mb-6">
              Crimson Desert
              <span className="block text-yellow-400 mt-3">
                中文攻略站
              </span>
            </h2>

            <p className="text-zinc-300 text-lg md:text-xl leading-relaxed max-w-2xl mb-10">
              Boss 打法、Build 推荐、地图探索、隐藏装备、全收集路线、版本更新分析。
            </p>

            <div className="flex flex-col md:flex-row gap-4">
              <input
                placeholder="搜索 Boss / Build / 武器 / 地图..."
                className="flex-1 rounded-2xl bg-white/10 border border-white/10 px-6 py-5 outline-none focus:border-yellow-400"
              />

              <button className="bg-yellow-400 text-black font-black px-8 py-5 rounded-2xl hover:scale-105 transition">
                搜索攻略
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-3xl font-black">快速导航</h3>
          <span className="text-zinc-500 text-sm">MVP Version</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((item) => (
            <div
              key={item}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 hover:border-yellow-400/40 hover:bg-yellow-400/5 transition cursor-pointer"
            >
              <div className="text-xl font-bold mb-3 group-hover:text-yellow-400 transition">
                {item}
              </div>

              <div className="text-sm text-zinc-500 leading-relaxed">
                查看 {item} 内容合集
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOSS SECTION */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-4xl font-black mb-2">热门 Boss 攻略</h3>
            <p className="text-zinc-500">当前玩家最常搜索的高难 Boss</p>
          </div>

          <button className="hidden md:block border border-white/10 rounded-xl px-5 py-3 hover:border-yellow-400 transition">
            查看全部
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {bossCards.map((boss) => (
            <article
              key={boss.title}
              className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] hover:border-yellow-400/30 transition"
            >
              <div className="overflow-hidden">
                <img
                  src={boss.image}
                  alt={boss.title}
                  className="h-64 w-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-7">
                <div className="text-yellow-400 text-sm mb-3">{boss.tag}</div>

                <h4 className="text-3xl font-black mb-4">{boss.title}</h4>

                <p className="text-zinc-400 leading-relaxed mb-6">
                  {boss.desc}
                </p>

                <button className="w-full rounded-2xl bg-yellow-400 text-black font-black py-4 hover:scale-[1.02] transition">
                  查看攻略
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BUILD */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-4xl font-black mb-2">Build 推荐</h3>
            <p className="text-zinc-500">当前版本热门玩法</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {builds.map((build) => (
            <div
              key={build.name}
              className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-8 hover:border-yellow-400/30 transition"
            >
              <div className="text-yellow-400 text-sm mb-4">META BUILD</div>

              <div className="text-3xl font-black mb-3">{build.name}</div>

              <div className="text-zinc-400 mb-8">{build.role}</div>

              <button className="border border-white/10 rounded-2xl px-5 py-3 hover:border-yellow-400 transition">
                查看详情
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* NEWS */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-4xl font-black mb-2">最新资讯</h3>
            <p className="text-zinc-500">版本更新与试玩情报</p>
          </div>
        </div>

        <div className="space-y-5">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:border-yellow-400/20 transition"
            >
              <div>
                <div className="text-sm text-zinc-500 mb-2">
                  Patch Notes · 2026
                </div>

                <h4 className="text-2xl font-bold leading-tight">
                  Crimson Desert 新版本内容与技能平衡调整分析
                </h4>
              </div>

              <button className="border border-white/10 rounded-2xl px-5 py-3 hover:border-yellow-400 transition whitespace-nowrap">
                阅读详情
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-zinc-500 text-sm">
        Crimson Desert Guide Site MVP © 2026
      </footer>
    </div>
  )
}
