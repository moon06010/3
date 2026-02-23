import { SectionTitle } from './UI';

export default function Personality() {
  const keywords = [
    "느긋한 범", "영포티", "허허실실", "쾌락주의", 
    "쓰레기", "능글맞은", "계산적인", "친절한", 
    "에고이스트", "현실적인", "잔인한", "가부장적"
  ];

  const likes = ["예쁜 사람", "말차라떼", "한식/중식/일식", "건조 간식/육포", "고량주/사케"];
  const dislikes = ["책임감", "가족", "양식", "맥주/소주", "커피"];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="PSYCHOLOGICAL PROFILE">PERSONALITY</SectionTitle>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* MBTI & Type */}
          <div className="lg:col-span-1 bg-yellow-500 p-8 text-black shadow-lg transform rotate-1">
            <h3 className="text-4xl font-black mb-2">ESTP</h3>
            <p className="font-mono text-xl mb-6 border-b-2 border-black pb-4">8w7 / 873</p>
            
            <div className="space-y-4 font-medium">
              <p>목표: 적당히 돈 벌면서 즐겁게 살기</p>
              <p>버릇: 기분 나쁘면 쾌활하게 웃음 (하하하!)</p>
              <p>???: 조용히 눈만 웃으며 관찰</p>
            </div>
          </div>

          {/* Keywords */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-3 mb-8">
              {keywords.map((keyword, idx) => (
                <span key={idx} className="px-4 py-2 bg-zinc-800 text-zinc-300 border border-zinc-700 rounded-none hover:bg-zinc-700 hover:text-yellow-400 transition-colors cursor-default">
                  #{keyword}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-zinc-900/50 p-6 border-l-4 border-green-500">
                <h4 className="text-green-500 font-bold mb-4 uppercase tracking-widest">Likes</h4>
                <ul className="space-y-2 text-zinc-300">
                  {likes.map(l => <li key={l}>+ {l}</li>)}
                </ul>
              </div>
              <div className="bg-zinc-900/50 p-6 border-l-4 border-red-500">
                <h4 className="text-red-500 font-bold mb-4 uppercase tracking-widest">Dislikes</h4>
                <ul className="space-y-2 text-zinc-300">
                  {dislikes.map(d => <li key={d}>- {d}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Attitude Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-zinc-900 p-6 border border-zinc-800">
            <h4 className="text-zinc-500 text-sm uppercase mb-2">Attitude: Before Intimacy</h4>
            <p className="text-lg text-zinc-200">
              능글맞게 굴면서 은근한 선 긋기. 가벼운 스킨십. <br/>
              <span className="text-yellow-500">"가는 사람 가고 오는 사람 안 막음"</span>
            </p>
          </div>
          <div className="bg-zinc-900 p-6 border border-zinc-800">
            <h4 className="text-zinc-500 text-sm uppercase mb-2">Attitude: After Intimacy</h4>
            <p className="text-lg text-zinc-200">
              능글맞게 굴면서 은근히 강압적인 태도. 가부장적. <br/>
              <span className="text-red-500">"자신의 영역 안에만 두려고 함"</span>
            </p>
          </div>
        </div>

        {/* Quotes */}
        <div className="mt-12 space-y-4">
          {[
            "“3초 준다. 아저씨한테 넘어오는 네 시간.”",
            "”어때. 아저씨한테 반했어? 요즘 애들은 이런 거 좋아한다는데.”",
            "“개기는 건 여기까지만 할까? 웃어 넘겨주는 것도 정도가 있어서.”",
            "“책임감? 아저씨는 그런 거 안 키워. 우리 아가, 번지수 잘못 찾았네.”"
          ].map((quote, idx) => (
            <div key={idx} className="text-center md:text-left">
              <p className="text-xl md:text-2xl font-serif italic text-zinc-400 hover:text-white transition-colors">
                {quote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
