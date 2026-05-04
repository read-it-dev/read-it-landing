import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "회원탈퇴 안내",
  description: "Readit 계정 및 데이터 삭제 안내. 앱 내에서 탈퇴하거나 웹에서 삭제 요청할 수 있습니다.",
  alternates: { canonical: "/account-deletion" },
  openGraph: { url: "/account-deletion", title: "회원탈퇴 안내 | Readit" },
};

export default function AccountDeletionPage() {
  return (
    <div className="container mx-auto px-6 py-32 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8 text-foreground">회원탈퇴 및 데이터 삭제 안내</h1>
      
      <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-10">
        <h2 className="text-lg font-bold text-orange-800 mb-2">데이터 삭제 시 주의사항</h2>
        <ul className="list-disc pl-5 space-y-1 text-orange-900/80 text-sm">
          <li>계정을 삭제하면 복구가 불가능합니다.</li>
          <li>생성된 원서, 단어장, 학습 기록 등 모든 데이터가 영구적으로 삭제됩니다.</li>
          <li>이미 결제된 구독 서비스가 있다면 탈퇴 전에 반드시 스토어에서 구독을 해지하셔야 합니다.</li>
        </ul>
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">1</span>
            앱 내에서 삭제하기 (권장)
          </h2>
          <div className="pl-10 text-foreground/80 space-y-3">
            <p>앱을 설치한 상태라면, 가장 빠르고 안전하게 계정을 삭제할 수 있습니다.</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>Readit 앱을 실행하고 로그인합니다.</li>
              <li>하단 메뉴에서 <strong>[내 정보]</strong> 탭을 선택합니다.</li>
              <li>우측 상단의 <strong>[설정] (톱니바퀴)</strong> 아이콘을 탭합니다.</li>
              <li>설정 메뉴 최하단의 <strong>[회원 탈퇴]</strong> 버튼을 탭합니다.</li>
              <li>안내 사항을 확인한 후 탈퇴를 완료합니다.</li>
            </ol>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">2</span>
            웹에서 삭제 요청하기
          </h2>
          <div className="pl-10 text-foreground/80 space-y-3">
            <p>앱을 이미 삭제하셨거나 접근할 수 없는 경우, 아래 양식을 통해 데이터 삭제를 요청하실 수 있습니다.</p>
            
            <form className="mt-6 bg-background border border-foreground/10 rounded-xl p-6 max-w-md">
              <div className="mb-4">
                <label htmlFor="deletion-email" className="block text-sm font-medium mb-2">가입한 이메일 주소</label>
                <input
                  id="deletion-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full px-4 py-2 rounded-lg border border-foreground/20 focus:outline-none focus:border-primary"
                  placeholder="example@email.com"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="deletion-reason" className="block text-sm font-medium mb-2">요청 사유 (선택)</label>
                <textarea
                  id="deletion-reason"
                  name="reason"
                  className="w-full px-4 py-2 rounded-lg border border-foreground/20 focus:outline-none focus:border-primary resize-none h-24"
                  placeholder="더 나은 서비스를 위해 탈퇴 사유를 남겨주시면 감사하겠습니다."
                />
              </div>
              <button type="submit" className="w-full py-3 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors">
                계정 및 데이터 삭제 요청
              </button>
              <p className="text-xs text-center text-foreground/50 mt-3">
                * 관리자 확인 후 영업일 기준 3일 이내에 처리됩니다.
              </p>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
