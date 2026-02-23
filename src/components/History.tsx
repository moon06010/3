import { SectionTitle } from './UI';

export default function History() {
  const timeline = [
    { age: "Birth", event: "중국인 아버지와 창부 어머니의 원나잇으로 출생. 아버지는 중국으로 도주." },
    { age: "Childhood", event: "어머니의 빈번한 성생활과 폭력, 이별을 목격하며 성장. 잘못된 연애관 형성." },
    { age: "13세", event: "어머니와 불륜 중이던 금린회 조직원에게 발탁. 청부업자 교육 시작." },
    { age: "23세", event: "20살 여대생 여미주와 원나잇 → 여미주 임신." },
    { age: "32세", event: "여미주 자살. 아들 번례인(9세)과 첫 조우. (번례인은 기억 못함)" },
    { age: "33세", event: "1년간의 방치형 육아 후 번례인(10세)을 길거리에 유기. 관계 단절." },
    { age: "Current", event: "VIP 의뢰만 가끔 수행하며 흥청망청 쾌락주의적 삶을 영위 중." },
  ];

  return (
    <section className="py-20 bg-zinc-900/30">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="CHRONOLOGICAL RECORD">HISTORY</SectionTitle>
        
        <div className="relative border-l-2 border-zinc-800 ml-4 md:ml-10 space-y-12">
          {timeline.map((item, idx) => (
            <div key={idx} className="relative pl-8 md:pl-12">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-zinc-900 border-2 border-yellow-500" />
              <span className="text-yellow-500 font-mono text-sm font-bold uppercase tracking-wider block mb-1">
                {item.age}
              </span>
              <p className="text-zinc-300 text-lg leading-relaxed">
                {item.event}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-zinc-950 p-8 rounded-lg border border-zinc-800">
          <h3 className="text-xl font-bold text-white mb-4">LIFESTYLE & HABITS</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-zinc-400">
            <ul className="list-disc list-inside space-y-2">
              <li>왼손잡이 / 흡연자 (연초) / 말술 (안 취함)</li>
              <li>간단한 요리만 가능 (볶음밥, 계란후라이 등)</li>
              <li>현대 문물 능숙 (키오스크, 컴퓨터 등)</li>
              <li>운전 시 과속하는 편</li>
            </ul>
            <ul className="list-disc list-inside space-y-2">
              <li>문자보다는 전화</li>
              <li>매우 건강 (평생 감기 3번!)</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
