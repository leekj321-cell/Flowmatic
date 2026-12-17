"""Scoped evidence for each technical route and a link to the relevant decision."""
from html import escape as e
from content.cowork import copy

STATUS = {
    'quality': ('wf-gap', '한 제조기업이 불량률 모니터를 정규 대시보드로 채택해 인계를 준비하고 있습니다. 검사 판정 대기와 승인 결과의 전달 지연을 구분합니다.', 'A manufacturer selected the defect monitor as its standard dashboard. Handover is in preparation. The review distinguishes a pending inspection from a delay in sharing the result.', 'اختارت شركة تصنيع وحدة رصد العيوب لوحةً قياسية ويجري التحضير لتسليمها. تميّز المراجعة بين انتظار قرار الفحص وتأخّر وصول النتيجة.'),
    'platform': ('cw-supply','본체가 품번별 재고·공장 승인·생산 여력을 대조합니다. Co-work는 예외를 담당자에게 보내고 승인된 배정을 기록합니다. 실제 배차와 출하는 별도 검증 대상입니다.','Factory OS checks stock, approved plants and available shifts. Co-work routes exceptions and records approved allocations. Dispatch and shipping require site validation.', 'يقارن النظام المخزون والمصانع المعتمدة والورديات المتاحة. يحيل Co-work الاستثناءات إلى المسؤولين ويسجّل التوزيع المعتمد. يتطلب النقل والشحن تحققاً ميدانياً.'),
    'machining-intelligence': ('cw-capacity','공구 경로와 지그 후보를 검토한 뒤 초품 판정까지의 전환시간을 더합니다. 실가공과 간섭 여부는 현장에서 확인합니다.','The cell model adds changeover and first-piece review to machining time. Cutting and clearance require shop-floor verification.', 'يضيف نموذج الخلية وقت تغيير التجهيزات وفحص القطعة الأولى إلى زمن التشغيل. يجب التحقق من القطع والخلوص في المصنع.'),
    'logistics-intelligence': ('cw-supply','도착 지연이 생산계획에 미치는 영향을 모의 비교합니다. 출하 부족분은 담당자의 대체 운송 검토로 이어집니다.','A simulation compares the effect of late arrivals on production. A remaining shortfall prompts a logistics review.', 'تقارن المحاكاة أثر تأخّر الوصول في الإنتاج. يُحال أي عجز متبقٍ إلى فريق اللوجستيات لمراجعة البدائل.'),
    'operations-intelligence': ('wf-assignment','구매 요청에서 수량과 기한을 정리합니다. 담당자가 검토한 결과와 업무 기여도는 분리해서 기록합니다.','Purchase requests identify quantities and deadlines. The reviewed outcome and each person’s contribution are recorded separately.', 'يُحدَّد في طلب الشراء كل من الكمية والموعد. وتُسجَّل نتيجة المراجعة ومساهمة كل شخص بشكل منفصل.'),
    'nc': ('cw-capacity','공구 경로로 계산한 이론시간과 실제 사이클은 다를 수 있습니다. 설비 전환과 초품 승인에 쓰는 시간도 함께 검토합니다.','Theoretical toolpath time can differ from the production cycle. The capacity example includes changeover and first-piece approval.', 'قد يختلف زمن مسار الأداة النظري عن زمن الدورة الفعلي. يشمل مثال الطاقة وقت تغيير التجهيز واعتماد القطعة الأولى.'),
    'ct': ('wf-gap','영상에서 사이클과 대기 구간을 나눕니다. 반복되는 확인 요청과 실제 설비 대기를 별도로 측정합니다.','Video analysis separates work and waiting intervals. Measure repeated checks separately from machine downtime.', 'يفصل تحليل الفيديو بين فترات العمل والانتظار. يُقاس وقت التحقّق المتكرر بمعزل عن توقّف الآلة.'),
    'work-standard': ('wf-assignment','가공 순서와 조건을 작업표준서로 내보냅니다. 현장 적용 전 담당자가 개정 내용과 승인 범위를 확인합니다.','The export records machining order and conditions. A reviewer checks revisions and approvals before shop-floor use.', 'يتضمّن المستند تسلسل التشغيل وشروطه. يراجع المسؤول التعديلات والموافقات قبل الاستخدام في المصنع.'),
    'amr': ('cw-supply','운반 대기와 설비 대기를 구분합니다. 실제 운행 조건과 안전 검증은 현장별로 진행합니다.','The model separates transport queues from machine waits. Travel conditions and safety require on-site verification.', 'يميّز النموذج بين انتظار النقل وانتظار الآلات. تتطلب ظروف الحركة والسلامة تحققاً في الموقع.'),
    'tms': ('cw-capacity','공구 교체와 준비 시간을 생산능력 검토에 반영합니다. 실제 수명과 교체 기준은 현장에서 검증합니다.','Tool preparation and changes affect available capacity. Tool life and replacement thresholds require on-site verification.', 'يؤثر تجهيز الأدوات وتبديلها في الطاقة المتاحة. يجب التحقق من عمر الأداة وحدود استبدالها في المصنع.'),
}

def continuity(lang, slug):
    if slug not in STATUS:
        return ''
    dest, *values = STATUS[slug]
    body=values[('ko','en','ar').index(lang)]
    label=copy(lang)['tabs'].split('/')[('cw-supply','cw-capacity','wf-gap','wf-assignment').index(dest)]
    review={'ko':'적용 범위','en':'Application scope','ar':'نطاق التطبيق'}[lang]
    return f'<aside class="fm-continuity"><b>{review}</b><p>{e(body)}</p><a href="/{lang}/#{dest}"><bdi>Co-work</bdi> · {label} ↗</a></aside>'
