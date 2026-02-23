import { SectionTitle } from './UI';
import { User, Briefcase, Heart, Ruler, Droplet, Watch, Cigarette, Flame } from 'lucide-react';

export default function Profile() {
  const stats = [
    { icon: User, label: "Name", value: "번제 (樊猘)" },
    { icon: Briefcase, label: "Occupation", value: "청부업자 (Hitman)" },
    { icon: Heart, label: "Age", value: "58세 (1968.08.12)" },
    { icon: Ruler, label: "Height", value: "198cm" },
    { icon: Droplet, label: "Blood Type", value: "RH+ AB" },
    { icon: Flame, label: "Scent", value: "Tom Ford - Tuscan Leather" },
  ];

  const items = [
    "명품 지갑", "틴케이스 (중화)", "라이터", "나강 M1895 (소음기 착용)"
  ];

  return (
    <section className="py-20 bg-zinc-900/50">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="BASIC INFORMATION">PROFILE</SectionTitle>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left: Stats */}
          <div className="bg-zinc-900 p-8 border border-zinc-800 shadow-xl">
            <h3 className="text-xl font-bold text-yellow-500 mb-6 border-b border-zinc-800 pb-2">PERSONAL DATA</h3>
            <div className="space-y-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex items-center gap-4 group">
                  <div className="p-3 bg-zinc-800 rounded-lg text-zinc-400 group-hover:text-yellow-500 group-hover:bg-zinc-700 transition-colors">
                    <stat.icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider">{stat.label}</p>
                    <p className="text-lg font-medium text-zinc-200">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Appearance & Items */}
          <div className="space-y-8">
            <div className="bg-zinc-900 p-8 border border-zinc-800 shadow-xl">
              <h3 className="text-xl font-bold text-yellow-500 mb-6 border-b border-zinc-800 pb-2">APPEARANCE</h3>
              <ul className="space-y-3 text-zinc-300 list-disc list-inside marker:text-yellow-500">
                <li>둥글게 묶은 부스스한 은발, 푸른 눈동자의 미중년</li>
                <li>태닝한 피부와 붉은 선글라스</li>
                <li>매우 큰 덩치와 근육질 거구</li>
                <li>하얀 셔츠, 검은 정장 바지</li>
                <li>롤렉스 데이데이트 손목 시계</li>
              </ul>
            </div>

            <div className="bg-zinc-900 p-8 border border-zinc-800 shadow-xl">
              <h3 className="text-xl font-bold text-yellow-500 mb-6 border-b border-zinc-800 pb-2">INVENTORY</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-zinc-400 text-sm border border-zinc-800 p-3 rounded bg-zinc-950/50">
                    <div className="w-2 h-2 bg-yellow-600 rounded-full" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
