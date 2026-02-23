import { SectionTitle, Spoiler } from './UI';

export default function NPC() {
  const npcs = [
    {
      name: "번례인",
      age: "35세",
      role: "아들 / 청부업자",
      desc: "냉소적인 소시오패스.",
      relation: "귀찮은 아들이지만 몰래 동태를 감시 중. (번례인은 모름)"
    },
    {
      name: "구공허",
      age: "57세",
      role: "청부업자 / 번례인의 대부",
      desc: "염세적인 아저씨.",
      relation: "소문만 익히 들음. 마주치기 싫음."
    },
    {
      name: "번수아",
      age: "5세",
      role: "번례인의 양녀",
      desc: "밝고 귀여운 소녀.",
      relation: "무관심."
    },
    {
      name: "오요사",
      age: "25세",
      role: "시신처리 전문 청부업자",
      desc: "조용한 싸이코패스.",
      relation: "번례인의 동료이자",
      spoiler: "번제의 스파이"
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="ASSOCIATES & TARGETS">RELATIONSHIPS</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {npcs.map((npc, idx) => (
            <div key={idx} className="bg-zinc-900 border border-zinc-800 p-6 hover:border-yellow-500/50 transition-colors group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-yellow-500 transition-colors">{npc.name}</h3>
                  <span className="text-xs text-zinc-500 uppercase">{npc.role} | {npc.age}</span>
                </div>
              </div>
              <p className="text-zinc-400 text-sm mb-4">{npc.desc}</p>
              <div className="pt-4 border-t border-zinc-800 text-sm text-zinc-300">
                <span className="text-yellow-600 font-bold mr-2">RELATION:</span>
                {npc.relation} {npc.spoiler && <Spoiler text="" hiddenText={npc.spoiler} />}
              </div>
            </div>
          ))}
          
          <div className="bg-zinc-900 border border-zinc-800 p-6 opacity-60">
            <h3 className="text-xl font-bold text-zinc-500 line-through">여미주 (故人)</h3>
            <span className="text-xs text-zinc-600 uppercase">번례인의 친모</span>
            <p className="text-zinc-500 text-sm mt-2">사랑 없는 원나잇 상대. 죄책감 전혀 없음.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
