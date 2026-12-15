"""Public, synthetic examples, separate from the original workflow capture."""
SCREEN = '/media/workforce/card-draft.jpg'

COPY = {
 'ko': dict(
    jump='업무 요청과 기여율', heading='부서 간 업무 요청과 개인 실적',
    badge='설계 시뮬레이션', intro='타 부서에 요청한 시간과 수행자의 기여를 기록합니다. 반복되는 요청에서 시스템의 빈틈을 찾아 개선합니다.',
    route='품질대응팀의 요청', task='불량 개선대책서', effort='타 부서에 요청한 공수', units='시간',
    detail='가공기술 4시간 · 품질검증 2시간',
    steps=['요청 전','일정 조정','검수 후'], nav='요청과 검수 단계', play=['시연 재생','일시정지','다시 보기'],
    people=['가공기술 A','품질검증 B','요청자 R'],
    rows=[['6시간 + 요청 4시간','4시간 + 요청 2시간'],['3시간 + 요청 4시간','4시간 + 요청 2시간'],['원인 분석·대책서 작성','효과 검증','요청·전달']],
    message=['오늘 처리하면 A의 업무가 2시간 초과됩니다. 하루 가용 시간은 8시간입니다.','내일로 옮기면 두 담당자 모두 처리할 수 있습니다. 수락 후 일정에 반영합니다.','합의한 작업별 비중을 검수 결과에 따라 반영합니다. 단순 전달에는 수행 실적이 붙지 않습니다.'],
    labels=['오늘 예상 부하율','내일 예상 부하율','결과물별 기여율'],
    proof='기존 업무카드 원본', scope='현재 구현 범위 · 업무 배정, 수락, 완료 보고, 검수',
    map='기능맵', compare='생산 여력 비교', go=['생산 현황 취합','업무 요청 5가지 체험','시스템의 빈틈 찾기']),
 'en': dict(
    jump='Workload and credit',heading='Cross-team requests and individual credit',
    badge='Design simulation',intro='See how much time a request takes and who did the work. Trace recurring requests to gaps in factory systems and fix them.',
    route='Quality team request',task='Corrective action report',effort='Time requested from other teams',units='h',
    detail='Engineering 4 h · Verification 2 h',
    steps=['Request','Reschedule','Review'],nav='Request stages',play=['Play example','Pause','Replay'],
    people=['Engineer A','Inspector B','Requester R'],
    rows=[['6 h booked + 4 h','4 h booked + 2 h'],['3 h booked + 4 h','4 h booked + 2 h'],['Analysis and report','Effectiveness check','Forwarded request']],
    message=['A would exceed today’s 8 available hours by 2 hours.','Both contributors have time tomorrow. Time is reserved after they accept.','Credit follows agreed weights for verified work. Forwarding alone earns no delivery credit.'],
    labels=['Projected load today','Projected load tomorrow','Share of verified work'],
    proof='Original task card (KO)',scope='Current features · Assign, accept, report and review tasks',
    map='Function map',compare='Compare capacity',go=['Shift briefing','Try 5 requests','Find system gaps']),
 'ar': dict(
    jump='عبء العمل والمساهمة',heading='طلبات الفرق وتوثيق المساهمة الفردية',
    badge='محاكاة مقترحة',intro='يتضح الوقت المطلوب ومن أنجز العمل. تكشف الطلبات المتكررة ثغرات النظام وتساعد على معالجتها.',
    route='طلب من فريق الجودة',task='تقرير الإجراءات التصحيحية',effort='الوقت المطلوب من الفرق الأخرى',units='ساعات',
    detail='الهندسة ٤ ساعات · التحقق ساعتان',
    steps=['الطلب','تعديل الموعد','المراجعة'],nav='مراحل الطلب',play=['تشغيل المثال','إيقاف مؤقت','إعادة العرض'],
    people=['المهندس A','الفاحص B','مقدم الطلب R'],
    rows=[['٦ ساعات محجوزة + ٤','٤ ساعات محجوزة + ٢'],['٣ ساعات محجوزة + ٤','٤ ساعات محجوزة + ٢'],['التحليل وإعداد التقرير','التحقق من الفعالية','إحالة الطلب']],
    message=['يتجاوز عمل المهندس A الساعات الثماني المتاحة اليوم بساعتين.','لدى الطرفين وقت كافٍ غداً. يُحجز الوقت بعد قبولهما الطلب.','تتبع المساهمة الأوزان المتفق عليها للعمل المعتمد. لا تُحتسب إحالة الطلب وحدها مساهمة في التنفيذ.'],
    labels=['العبء المتوقع اليوم','العبء المتوقع غداً','نسبة المساهمة المعتمدة'],
    proof='بطاقة سابقة بالكورية',scope='الوظائف الحالية · الإسناد والقبول وتقرير الإنجاز والمراجعة',
    map='خريطة الوظائف بالإنجليزية',compare='مقارنة طاقة الإنتاج بالإنجليزية',go=['ملخص الوردية','محاكاة خمسة طلبات','كشف ثغرات النظام'])
}
