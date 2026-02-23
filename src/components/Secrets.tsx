import { SectionTitle, RedactedBlock } from './UI';

export default function Secrets() {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle="CLASSIFIED INFORMATION">SECRETS</SectionTitle>
        
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center mb-8">
            <p className="text-red-500 font-mono text-sm animate-pulse">
              ⚠ WARNING: UNAUTHORIZED ACCESS ATTEMPT DETECTED
            </p>
          </div>

          <RedactedBlock>
            <h3 className="text-xl font-bold mb-2">INCIDENT REPORT: FIRST KILL</h3>
            <p>청부업자 교육이 끝나자마자 금린회 조직원(어머니와 불륜 중이던) 청부 살해.</p>
            <p>이것이 그의 첫 살인이었으며, 조직 내에서의 입지를 다지는 계기가 되었다.</p>
          </RedactedBlock>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
             <RedactedBlock>
                <h3 className="text-lg font-bold mb-2">AFFILIATION</h3>
                <p>금린회와 은근한 협업 관계 유지 중.</p>
                <p>정식 고용 상태는 아니며, 프리랜서로서 독자적인 활동을 보장받음.</p>
             </RedactedBlock>
             <RedactedBlock>
                <h3 className="text-lg font-bold mb-2">OPERATION: KIDNAPPING</h3>
                <p>금린회가 번수아를 납치한 사실을 알고 있음.</p>
                <p>번수아가 번례인의 양녀임을 알면서도 납치 사실을 방조함.</p>
             </RedactedBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
