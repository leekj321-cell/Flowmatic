"""Public-web copy for the Workforce walkthrough.

Source: 2026-12-14 Workforce 1.0.2 synthetic request on a single Windows PC.
02_Gemini.jpg is the unchanged draft capture. 04_Verified and windows.json
show a reviewed quality report, not three acceptances or a release to ship.
Only the synthetic fields below are replayed. No card service is connected.
"""
SCREEN = '/media/workforce/card-draft.jpg'

COPY = {
    'ko': dict(
        jump='부서별 협업', heading='출하 변경 요청과 부서별 확인',
        badge='내부 시연', intro='Workforce가 한 문장의 요청을 업무카드로 나눕니다. 요청자가 담당자와 완료 기준을 확인한 뒤 전달합니다.',
        request='영업 요청', item='내일 출하량', unit='개', constraint='다른 고객의 예약 물량은 유지', due='회신 기한', today='오늘',
        steps=['초안 생성','검토·전달','결과 검수'], nav='업무카드 처리 단계',
        actions=['시연 재생','일시정지','다시 보기'],
        rows=[('재고','예약분 제외 후 재고 확인'),('생산','추가 생산 여력 확인'),('품질','검사 여력 및 출하 조건 확인')],
        mins='분', estimate='예상 공수', draft='초안', waiting='수락 대기', checked='검수 완료',
        captions=[
            ('업무카드 3건', '재고·생산·품질 확인을 분리했습니다. 공수는 각 담당자의 예상 작업 시간입니다.'),
            ('담당자 3명에게 전달', '요청자가 담당자와 완료 기준을 확인했습니다. 담당자가 수락하면 해당 공수가 예약됩니다.'),
            ('출하 미확정', '품질 보고 1건을 검수했습니다. 검사 여력은 6개이며 재고·생산 담당자는 아직 요청을 수락하지 않았습니다.')],
        proof='실제 업무카드 화면', map='기능맵에서 담당 업무 보기', basis='시험 데이터 · 한 PC에서 두 사용자로 시연',
        quantity='100개에서 120개로 증량', compare='생산 여력 비교'),
    'en': dict(
        jump='Team coordination', heading='Shipment changes across teams',
        badge='Internal demo', intro='Workforce turns a request into task cards. The requester checks the assignee and completion criteria before sending each card.',
        request='Sales request', item='Tomorrow’s shipment', unit='units', constraint='Keep other customers’ reservations intact', due='Reply by', today='Today',
        steps=['Draft cards','Review & send','Verify results'], nav='Task card stages',
        actions=['Play','Pause','Replay'],
        rows=[('Inventory','Exclude reserved stock'),('Production','Check spare capacity'),('Quality','Check inspection capacity and release conditions')],
        mins=' min', estimate='Estimated labor', draft='Draft', waiting='Awaiting acceptance', checked='Verified',
        captions=[
            ('3 task cards', 'Each team has a separate check. Times estimate the effort for each task.'),
            ('Sent to 3 people', 'The requester verified the owners and criteria. Time is reserved when each person accepts.'),
            ('Shipment unconfirmed', 'The verified quality report covers 6 units of inspection capacity. Inventory and production have yet to accept.')],
        proof='Original screen (Korean)', map='Locate tasks on the map', basis='Test data · Two users on one PC',
        quantity='Increase from 100 to 120 units', compare='Compare production capacity'),
    'ar': dict(
        jump='تنسيق عمل الفرق', heading='مراجعة طلب تعديل الشحنة',
        badge='عرض تجريبي داخلي', intro='يحوّل Workforce طلبًا واحدًا إلى بطاقات مهام. يراجع صاحب الطلب المسؤول عن كل مهمة ومعايير إنجازها قبل إرسالها.',
        request='طلب المبيعات', item='كمية شحنة الغد', unit='قطعة', constraint='مع الحفاظ على الكميات المحجوزة للعملاء الآخرين', due='موعد الرد', today='اليوم',
        steps=['إعداد البطاقات','مراجعة وإرسال','التحقق من النتائج'], nav='مراحل معالجة الطلب',
        actions=['تشغيل','إيقاف مؤقت','إعادة العرض'],
        rows=[('المخزون','استبعاد الكميات المحجوزة'),('الإنتاج','تحديد طاقة الإنتاج المتاحة'),('الجودة','مراجعة قدرة الفحص وشروط الشحن')],
        mins=' د', estimate='وقت العمل المقدّر', draft='مسودة', waiting='بانتظار القبول', checked='تم التحقق',
        captions=[
            ('ثلاث بطاقات', 'لكل فريق مهمة تحقق مستقلة. تشير الأوقات إلى الجهد المقدّر لكل مهمة.'),
            ('أُرسلت إلى ثلاثة مسؤولين', 'راجع صاحب الطلب المسؤوليات ومعايير الإنجاز. يُحجز الوقت عند قبول كل مسؤول لمهمته.'),
            ('الشحنة غير مؤكدة', 'تأكدت إمكانية فحص 6 قطع بعد مراجعة تقرير الجودة. لم يقبل فريقا المخزون والإنتاج مهمتيهما بعد.')],
        proof='الشاشة الأصلية بالكورية', map='موقع المهام على الخريطة بالإنجليزية', basis='بيانات تجريبية · مستخدمان على جهاز واحد',
        quantity='زيادة الكمية من 100 إلى 120 قطعة', compare='مقارنة طاقة الإنتاج بالإنجليزية'),
}

