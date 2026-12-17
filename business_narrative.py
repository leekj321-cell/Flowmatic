"""Business-first static website composition. Original animation/viewer code is reused."""
from html import escape as e
from bs4 import BeautifulSoup
# Detail pages retain their last approved release marker until their content changes.
# The product-first homepage has an independent brand-copy release.
RELEASE = '2026.12.18-r1-cowork'
from content.product_cases import render_cases, COPY as CASE_COPY
from content.review_scope import render_review_scope
from content.cowork_detail import continuity
from pathlib import Path
import json
DECLARATION='|'.join(json.loads((Path(__file__).parent/'homepage-declaration.json').read_text())['lines'])
COPY={k:{} for k in ('ko','en','ar')}
def text(key,ko,en,ar):
    for lang,value in zip(COPY,(ko,en,ar)): COPY[lang][key]=value
text('hero','보유설비와 데이터로,|제조업무를 시스템화합니다.','Systematize manufacturing work.|Use the equipment and data you have.','نُنظّم أعمال التصنيع،|بالمعدات والبيانات المتاحة لديك.')
text('promise','반복 확인을 줄이고,|경험이 회사에 남게.','Less repeated checking.|Experience that stays with the business.','تكرار أقل في التحقق،|وخبرة تبقى داخل الشركة.')
text('note','사용 가능한 설비와 자료는 살리고, 사람이 이어오던 생산·품질·관리 업무에 필요한 프로그램을 더합니다.','Keep usable equipment and information. Add software that helps people prepare, review and manage production.','نستفيد من المعدات والمعلومات القابلة للاستخدام، ونضيف برامج تدعم العاملين في الإنتاج والجودة والإدارة.')
text('explore','제품 살펴보기','Explore the products','تعرّف على المنتجات')
text('consult','파일럿 문의','Discuss a pilot','مناقشة تجربة تطبيقية')
text('run','공구 경로 3D로 보기','View the toolpath in 3D','اعرض مسار الأداة ثلاثي الأبعاد')
text('nav',['제품', '제품 시연', '플랫폼', '회사', '데모 요청'],['Products', 'Demos', 'Platform', 'Company', 'Request a demo'],['المنتجات', 'العروض', 'المنصة', 'الشركة', 'اطلب عرضًا'])
text('problem','자료가 있어도, 업무를 이어받으려면 다시 확인해야 합니다.','The files exist. Taking over the work still means asking again.','الملفات موجودة، لكن تسلّم العمل لا يزال يتطلب السؤال من جديد.')
text('problem_body','최신 자료를 찾고, 이전 판단을 묻고, 진행 상태를 다시 정리하는 일. 자료와 실제 업무 사이의 빈칸을 몇 사람의 기억과 수작업이 메우고 있습니다.','Finding the latest information, understanding past decisions and checking progress still depend on a few people. They bridge the gap between stored information and the work that needs to happen.','البحث عن أحدث المعلومات وفهم القرارات السابقة والتحقق من التقدم يعتمد على عدد قليل من الأشخاص. فهم يسدّون الفجوة بين المعلومات المخزنة والعمل المطلوب.')
text('people',[('“최신 도면이 어느 것입니까?”','새 담당자는 작업을 시작하기 전에 자료를 다시 찾아보고 묻습니다.'),('“이 조건은 왜 바꿨습니까?”','숙련자는 사람에게 남아 있는 판단 근거를 반복해서 설명합니다.'),('“검사는 어디까지 했습니까?”','관리자는 담당자마다 연락해 진행 상태를 모읍니다.')],[('“Which drawing is current?”','A new team member searches and asks again before work can begin.'),('“Why was this setting changed?”','Experienced staff repeat the reasoning when it was never recorded.'),('“How far has inspection progressed?”','Managers contact each person to assemble the current status.')],[('«أي رسم هو الأحدث؟»','يبحث الموظف الجديد ويسأل قبل أن يبدأ العمل.'),('«لماذا تغيّر هذا الإعداد؟»','يكرر أصحاب الخبرة شرح أسباب القرارات التي لم تُسجّل.'),('«إلى أين وصل الفحص؟»','يتواصل المدير مع كل مسؤول لجمع حالة التقدم.')])
text('problem_end','담당자 변경이나 물량·사업장 확대가 있을 때 확인·교육·조정 부담도 함께 커집니다.','Staff changes, higher volumes and more sites increase the burden of checking, training and coordination.','يزداد عبء التحقق والتدريب والتنسيق مع تغيّر الموظفين أو زيادة الإنتاج أو توسّع المواقع.')
text('workflow','자료·판단·처리 결과의 업무 간 연결','Information, decisions and outcomes across workflows','ربط المعلومات والقرارات والنتائج بين مسارات العمل')
text('workflow_body','자료를 읽고 필요한 결과를 정리한 뒤, 담당자가 검토하고 처리할 업무로 연결합니다. 무엇을 근거로 판단했고 어떻게 처리했는지 다음 담당자가 활용하도록 설계합니다.','Review information and analysis a person needs to review a task. Record what informed the decision and what happened next, so the next person can use it.','نجهّز المعلومات والتحليل اللازمين لمراجعة المهمة، ونحفظ أساس القرار وما جرى بعده ليستفيد منه المسؤول التالي.')
text('workflow_steps',[('검토 자료 정리','도면·NC·영상·검사기록에서 검토할 정보와 계산 결과를 준비합니다.'),('담당자 판단과 책임','담당자는 근거를 보고 필요한 조치와 책임 범위를 결정합니다.'),('결과와 변경 이력의 연결','처리 결과와 변경 이유를 다시 참고할 기준과 이력으로 남깁니다.')],[('Review information','Organize drawings, NC, video and inspection records for review.'),('Human judgment and responsibility','The responsible person reviews the evidence and decides the next action.'),('Outcome and change history','Retain the outcome and the reason for a change for the next task.')],[('تجهيز المعلومات','تنظيم الرسومات وNC والفيديو وسجلات الفحص للمراجعة.'),('دعم الحكم البشري','يراجع المسؤول الأدلة ويقرر الإجراء التالي.'),('نقل النتيجة إلى العمل التالي','حفظ النتيجة وسبب التغيير للرجوع إليهما لاحقًا.')])
text('principle','업무가 시작되는 조건','What triggers the work','ما الذي يطلق المهمة')
text('principle_note','생산 조건이 기준을 벗어나면 확인할 일이 생깁니다. 현장 신호에 필요한 조치와 담당자를 연결합니다.','When production drifts from the standard, the team needs to act. Link the signal to a task and its owner.','عندما يبتعد الإنتاج عن المعيار تظهر حاجة إلى إجراء. اربط الإشارة بالمهمة والمسؤول عنها.')
text('products','필요한 업무부터 선택하세요.','Choose the workflow you need.','اختر العمل الذي تحتاج إليه.')
text('products_body','필요한 업무부터 적용하고, 입력 자료·담당자의 판단·처리 결과를 기준으로 적용 범위를 정합니다.','Start with the workflow that matters. Define its inputs, the decisions people make and the results they need.','نبدأ بالعمل المهم، ونحدد مدخلاته والقرارات التي يتخذها الفريق والنتائج المطلوبة.')
text('demos','실제 제품을 먼저 확인하세요.','See the software in action.','شاهد البرامج أثناء العمل.')
text('demos_body','NC 경로는 직접 조작하고, 작업시간 분석은 실제 프로그램 녹화로 확인할 수 있습니다.','Explore the NC toolpath in your browser and watch a recording of the work-time analysis application.','استكشف مسار NC في المتصفح وشاهد تسجيلًا لتطبيق تحليل وقت العمل.')
text('nc_title','NC 코드를 공구 경로로 검토','Review NC as a toolpath','مراجعة NC كمسار للأداة')
text('nc_body','샘플의 공구별 경로를 선택하고 회전·확대하며 검토합니다. 가공 준비·검토 제품의 일부 기능을 체험할 수 있습니다.','Select a sample toolpath, rotate the view and zoom in to try one part of machining preparation and review.','اختر مسار أداة من العينة ودوّر العرض وكبّره لتجربة جزء من إعداد التشغيل ومراجعته.')
text('ct_title','작업 영상을 시간 기록으로 분석','Analyze work video as a time record','تحليل فيديو العمل كسجل زمني')
text('ct_body','한 사이클을 동작과 대기로 나누고, 시간이 늘어난 바로 그 순간을 영상에서 다시 봅니다.','Separate motion from waiting and replay the moment a cycle grew longer.','افصل وقت الحركة عن الانتظار وأعد مشاهدة اللحظة التي طالت فيها الدورة.')
text('capability','한 사람의 경험이, 회사가 반복해서 활용할 수 있는 역량이 됩니다.','Make individual experience reusable across the business.','اجعل خبرة الفرد قابلة لإعادة الاستخدام داخل الشركة.')
text('capability_body','분석·계산·검토로 담당자의 업무 수행을 돕고, 공통 자료와 기준·이력으로 다른 담당자가 이어받을 수 있는 업무를 만듭니다.','Analysis, calculation and review support the person doing the work. Shared information, standards and history help another person take it over.','يدعم التحليل والحساب والمراجعة أداء المسؤول، وتساعد المعلومات والمعايير والسجلات المشتركة شخصًا آخر على تسلّم العمل.')
text('benefits',[('신규 담당자의 업무 적응','필요한 자료와 이전 판단 근거를 찾아보고 업무를 시작합니다.'),('숙련자의 전문역량 활용','반복 정리와 설명보다 검토와 개선에 집중하도록 돕습니다.'),('업무 연속성과 성장 대응','사람이 바뀌고 일이 늘어도 기준과 처리 경험을 조직에 남기는 것이 목표입니다.')],[('Help new team members get started','Find relevant information and reasons for previous decisions.'),('Use expertise for improvement','Focus on review and improvement rather than repeated organization and explanation.'),('Maintain continuity as work grows','Keep standards and experience available when people change or workloads increase.')],[('مساعدة الموظفين الجدد','الوصول إلى المعلومات وأسباب القرارات السابقة.'),('توجيه الخبرة إلى التحسين','التركيز على المراجعة والتحسين بدل تكرار التنظيم والشرح.'),('استمرارية العمل والنمو','إبقاء المعايير والخبرة متاحة عند تغيّر الموظفين أو زيادة العمل.')])
text('benefit_note','원가·품질·납기의 일관성과 업무 부담 개선은 고객 현장의 기존 방식과 비교해 확인할 도입 효과입니다.','Effects on work effort and cost, quality and delivery consistency are deployment goals to compare against the customer’s current process.','تحسين عبء العمل واتساق التكلفة والجودة والتسليم أهداف تُقارن بطريقة العمل الحالية لدى العميل.')
text('assembly','공통 분석 기능과 제조업무 모듈의 조합','Shared capabilities across manufacturing workflows','إعادة استخدام القدرات المشتركة في أعمال تصنيع متعددة.')
text('assembly_body','Flowmatic이 공통 분석 기능과 업무 모듈을 조합합니다. 고객은 개선할 업무를 정하고, 현장별 설정과 추가 연결 범위를 함께 확인합니다.','Flowmatic combines analysis capabilities and workflow modules. The target workflow determines site-specific configuration and the required connections.','تجمع Flowmatic قدرات التحليل ووحدات العمل. يحدد مسار العمل المستهدف إعدادات الموقع والروابط الإضافية المطلوبة.')
text('assembly_steps',[('01 · 흩어진 자료와 기능','설비·제품·공구의 기준과 분석 기능이 따로 놓여 있습니다.'),('02 · 같은 기준으로 연결','공통 기준 위에서 필요한 분석 기능을 연결합니다.'),('03 · 업무 프로그램 구성','담당자가 사용할 작업표준·공구·품질 업무로 구성합니다.'),('04 · 적용 업무 확장','같은 기반을 가공·품질·운영·물류에 활용합니다.')],[('01 · Separate information and tools','Equipment, product and tool references sit apart from analysis capabilities.'),('02 · Shared reference','Connect the required capabilities using the same manufacturing context.'),('03 · Workflow applications','Compose the work standards, tool review and quality tasks people use.'),('04 · Broader use','Apply the same foundation across machining, quality, operations and logistics.')],[('01 · معلومات وأدوات متفرقة','مراجع المعدات والمنتجات والأدوات منفصلة عن قدرات التحليل.'),('02 · مرجع مشترك','ربط القدرات المطلوبة باستخدام سياق التصنيع نفسه.'),('03 · تطبيقات العمل','تكوين معايير العمل ومراجعة الأدوات ومهام الجودة.'),('04 · استخدام أوسع','تطبيق الأساس نفسه على التشغيل والجودة والإدارة واللوجستيات.')])
text('growth','한 업무의 도입에서, 지속 이용과 후속 현장으로.','From a first workflow to recurring use and further sites.','من تطبيق أول إلى استخدام مستمر ومواقع أخرى.')
text('growth_body','기존에 연결한 기능과 설치 절차를 다음 라인에서 다시 씁니다. 새 라인에 맞춰 바꿀 것은 설비와 품목, 작업 기준입니다.','Reuse proven connections and installation steps on the next line. Configure its machines, parts and operating standards.','أعد استخدام الروابط وخطوات التركيب في الخط التالي ثم اضبط المعدات والقطع ومعايير التشغيل الخاصة به.')
text('growth_steps',[('첫 업무','한 라인·한 업무의 유료 적용과 사용 정착'),('관련 업무·인접 라인','같은 기준과 이력을 활용할 업무 확대'),('다른 공장·다음 고객','공통 제품을 재사용하되 설치·지원 공수는 현장에서 확인')],[('First workflow','A paid deployment for one workflow on one line'),('Related work and adjacent lines','Extend the use of shared standards and history'),('Further sites and customers','Reuse the product while measuring actual deployment and support effort')],[('العمل الأول','تطبيق مدفوع لعمل واحد في خط واحد'),('أعمال مرتبطة وخطوط مجاورة','توسيع استخدام المعايير والسجلات المشتركة'),('مواقع وعملاء آخرون','إعادة استخدام المنتج مع قياس جهد التطبيق والدعم الفعلي')])
text('growth_note','사업모델은 업무 도입비와 지속 이용료, 적용 확대에 따른 추가 구축입니다. 반복 설치의 경제성은 후속 현장에서 검증합니다.','The model combines deployment fees, recurring usage fees and additional implementation as scope expands. Repeat-deployment economics require field validation.','يجمع النموذج رسوم التطبيق والاستخدام المستمر والتنفيذ الإضافي عند التوسع. وتتطلب جدوى تكرار التطبيق التحقق الميداني.')
text('pilot','한 업무에서 도입 가치를 확인하고, 필요한 범위로 넓힙니다.','Verify the value in one workflow, then expand where it helps.','تحقّق من القيمة في عمل واحد، ثم توسّع حيث يفيد.')
text('pilot_body','한 품목, 한 라인을 대상으로 8주간 진행하는 US$10,000 유료 파일럿입니다. 같은 물량에서 공수와 품질을 비교합니다.','A paid US$10,000 pilot covers one part on one line for eight weeks. Compare labor and quality at the same output.','تجربة مدفوعة بقيمة 10,000 دولار لقطعة واحدة على خط واحد طوال ثمانية أسابيع. نقارن وقت العمل والجودة عند حجم الإنتاج نفسه.')
text('contact','우리 현장에 맞는|데모를 요청하세요.','Request a demo|for your workflow.','اطلب عرضًا توضيحيًا|لعملك.')
text('contact_body','확인하고 싶은 업무와 보유 자료를 알려주세요. 적합한 제품과 적용 범위를 검토해 데모 일정을 협의합니다. 투자·사업협력 문의도 받습니다.','Tell us about your workflow and available information. We will review the product fit and scope, then arrange a demo with you. Investment and partnership inquiries are also welcome.','أخبرنا عن عملك والمعلومات المتاحة. سنراجع ملاءمة المنتج ونطاقه، ثم نتفق معك على موعد العرض. نرحب أيضًا باستفسارات الاستثمار والشراكة.')
text('brief','현재 어려운 업무 또는 문의 내용','Current workflow problem or inquiry','صعوبة العمل الحالية أو موضوع الاستفسار')
text('company','현장 경험이 기업의 운영역량으로 남도록.','Keep field experience inside the business.','إبقاء الخبرة الميدانية داخل الشركة.')
text('company_body','Flowmatic은 제조 현장의 반복 확인·정리·전달 업무에서 출발했습니다. 보유설비와 자료를 활용해 담당자의 판단을 돕고, 처리 경험이 회사에 남는 제조 운영 플랫폼을 만듭니다.','Flowmatic started with repeated checking, organization and handoffs in manufacturing. The manufacturing operations platform uses existing equipment and information to support human review and retain work experience.','انطلقت Flowmatic من أعمال التحقق والتنظيم والتسليم المتكررة في التصنيع. تستخدم منصة عمليات التصنيع المعدات والمعلومات المتاحة لدعم المراجعة البشرية والاحتفاظ بخبرة العمل.')
text('example','현장 신호에서 다음 작업까지','From a shop-floor signal to the next task','من إشارة المصنع إلى المهمة التالية')
text('technical','기술 구조·세부 적용 조건','Technical structure and detailed conditions','البنية التقنية وشروط التطبيق التفصيلية')
text('input','사용할 자료','Information used','المعلومات المستخدمة')
text('output','담당자가 받는 결과','What the team receives','النتائج التي يحصل عليها الفريق')
text('scope','운반 순서를 결정하는 조건','What sets the delivery sequence','ما الذي يحدّد ترتيب التوصيل')
text('mach','도면의 한 면이 바뀌면|가공 기준도 달라집니다.','When a surface changes,|the process changes with it.','عندما يتغيّر سطح القطعة|تتغيّر طريقة تشغيلها')
text('mach_body','바뀐 면에 닿는 공구와 가공 순서를 찾고 NC, 공구 조건, 작업표준을 대조합니다. 설계 변경이 영향을 미치는 곳부터 검토합니다.','Find the tools and operations that touch the changed face. Compare the NC path, tooling and work instructions where the design change matters.','حدّد الأدوات والعمليات التي تمس السطح المعدل. قارن مسار NC وشروط الأدوات وتعليمات العمل في مواضع تأثير التغيير.')
text('nc_hero','같은 부품도 공구가 가는 길에 따라|가공 시간이 달라집니다.','The toolpath changes|how long a part takes.','يتغيّر زمن تشغيل القطعة|بتغيّر مسار الأداة')
text('back','가공 준비·검토 제품으로 돌아가기','Back to machining preparation and review','العودة إلى إعداد التشغيل ومراجعته')
text('quality','불량 한 건의 무게는|공정마다 다릅니다.','The same defect can cost more|at a different stage.','تختلف كلفة العيب نفسه|من مرحلة إلى أخرى.')
text('quality_body','공정을 거칠수록 부품 한 개에 들어간 시간과 비용이 쌓입니다. 불량이 생긴 공정과 발견한 공정을 추적하고, 손실과 재발 빈도로 개선 순서를 정합니다.','Each operation adds time and cost to a part. Trace where a defect started and where it surfaced, then prioritize fixes by loss and recurrence.','تضيف كل عملية وقتًا وكلفة إلى القطعة. تتبّع موضع نشوء العيب وموضع اكتشافه ثم رتّب التحسينات حسب الخسارة والتكرار.')
text('quality_steps',[('불량과 손실 확인','기간·품목·공정별 기록을 대조'),('우선 업무 선정','반복 발생과 영향도를 기준으로 검토'),('조치와 담당자 연결','대상·담당·다음 조치를 정리'),('결과와 재발 확인','처리 결과와 이후 발생을 확인')],[('Review defects and losses','Compare records by period, product and process'),('Prioritize the work','Review recurrence and impact'),('Connect the action and assignee','Organize the subject, responsible person and next action'),('Verify and revisit','Check the outcome and subsequent recurrence')],[('مراجعة العيوب والخسائر','مقارنة السجلات حسب الفترة والمنتج والعملية'),('تحديد الأولويات','مراجعة التكرار والأثر'),('ربط الإجراء والمسؤول','تنظيم الموضوع والمسؤول والخطوة التالية'),('التحقق والمتابعة','مراجعة النتيجة وتكرار العيوب لاحقًا')])
text('quality_scope','검사 기록에서 품목과 공정을 찾고, 같은 원인으로 되풀이되는 손실을 품질 담당자의 개선 과제로 연결합니다.','Use inspection records to identify the part and process, then assign recurring losses to the quality team for action.','حدّد القطعة والعملية من سجلات الفحص ثم أسند معالجة الخسائر المتكررة إلى فريق الجودة.')
text('inspection','검사 기록과 품질 판단 근거','Inspection records and quality evidence','سجلات الفحص وأدلة قرارات الجودة')
text('inspection_body','같은 판정 기준으로 촬영하고 분류한 기록을 모으면 어느 공정에서 불량이 반복되는지 보입니다.','Consistent inspection and classification reveal where defects keep recurring.','يكشف توحيد معايير الفحص والتصنيف أين تتكرر العيوب.')
text('ops','같은 요청을 다시 쓸 때마다|누군가의 시간이 듭니다.','Every time a request is retyped,|someone pays in time.','كل إدخال متكرر للطلب|يستهلك وقت شخص آخر')
text('ops_body','한 줄의 요청에서 품목과 수량, 납기를 분리합니다. 담당자는 빠진 조건을 확인하고 발주 요청으로 이어갑니다.','Extract the item, quantity and due date from one note. The buyer fills the gaps and prepares a purchase request.','استخرج الصنف والكمية والموعد من ملاحظة واحدة. يستكمل المسؤول البيانات الناقصة ويُعِدّ طلب الشراء.')
text('ops_example','한 줄의 메모가 발주 요청이 되는 과정','From a note to a purchase request','من ملاحظة إلى طلب شراء')
text('memo','M8 볼트 30개, 금요일까지 필요','Need 30 M8 bolts by Friday','نحتاج إلى 30 مسمار M8 بحلول الجمعة')
text('fields',[('품목','M8 볼트'),('수량','30개'),('요청 납기','금요일 · 날짜 확인 필요')],[('Item','M8 bolt'),('Quantity','30'),('Requested delivery','Friday — confirm the date')],[('الصنف','مسمار M8'),('الكمية','30'),('موعد التسليم المطلوب','الجمعة — يجب تأكيد التاريخ')])
text('ops_scope','납기와 수량을 대조한 담당자가 거래처와 단가를 확인하고 구매를 승인합니다.','The buyer checks quantity and due date, verifies the supplier and price, then approves the purchase.','يراجع المسؤول الكمية والموعد ويتحقّق من المورّد والسعر ثم يعتمد الشراء.')
text('resources','생산량이 달라지면 비용의 기준도 달라집니다.','Costs make sense against output','تتضح دلالة الكلفة عند مقارنتها بالإنتاج')
text('resources_body','같은 수량을 만드는 데 든 공구·소모품·공수 비용을 대조하면 어디서 비용이 새는지 좁힐 수 있습니다.','Compare tooling, consumables and labor for the same output to find where costs are rising.','قارن تكاليف الأدوات والمستهلكات والعمل لإنتاج الكمية نفسها لتحديد مواضع ارتفاع الكلفة.')
text('logistics','창고에 있는 자재도|제때 도착해야 생산이 이어집니다.','Stock keeps a line moving|only when it arrives on time.','استمرار الإنتاج مرهون بوصول المواد|إلى الخط في موعدها')
text('logistics_body','자재 요청과 배차, 도착과 투입 시각을 나란히 보면 라인이 기다린 이유가 보입니다.','Compare request, dispatch, arrival and loading times to see why the line waited.','قارن أوقات الطلب والإرسال والوصول والتغذية لتعرف لماذا انتظر الخط.')
text('logistics_scope','생산 순서와 자재가 필요한 시각에서 출발합니다. 운반 거리, 통로 제약과 현장 안전 기준을 반영해 배차 순서를 검토합니다.','Start with the production sequence and when each part is needed. Compare dispatch options against distance, aisle restrictions and site safety rules.','ابدأ بتسلسل الإنتاج وموعد الحاجة إلى المواد. قارن خطط الإرسال حسب المسافة وقيود الممرات وقواعد السلامة.')
text('platform','한 번 바뀐 기준이|다음 작업까지 이어져야 합니다.','A change in the plan must reach|the next operation.','يجب أن يصل تعديل الخطة|إلى العملية التالية')
text('standard','공정 지식을 작업 기준으로 정리합니다.','Turn process knowledge into usable work standards.','نحوّل معرفة العملية إلى معايير عمل قابلة للاستخدام.')
text('standard_page','3D 작업표준서','3D work instructions','تعليمات العمل ثلاثية الأبعاد')
text('detail_titles',
     {'quality':'품질 기록과 개선 업무','operations-intelligence':'발주 요청과 운영비용 검토','logistics-intelligence':'자재 요청과 운반 업무','nc':'NC 3D 경로 검토'},
     {'quality':'Quality records and follow-up work','operations-intelligence':'Purchase requests and operating costs','logistics-intelligence':'Material requests and transport workflows','nc':'3D NC toolpath review'},
     {'quality':'سجلات الجودة ومهام التحسين','operations-intelligence':'طلبات الشراء ومراجعة تكاليف التشغيل','logistics-intelligence':'طلبات المواد وأعمال النقل','nc':'مراجعة مسارات NC ثلاثية الأبعاد'})
text('standard_body','공정 순서·조건·도면과 확인 항목을 작업자가 참고할 기준으로 정리합니다.','Organize the process sequence, conditions, drawings and checkpoints people need.','تنظيم تسلسل العملية وظروفها ورسوماتها ونقاط التحقق التي يحتاج إليها العاملون.')

text('watch','제품 시연 보기','Explore the demos','شاهد العروض')
text('preview','제품 화면 · NC 경로 검토','Product view · NC toolpath review','شاشة المنتج · مراجعة مسار NC')
text('preview_note','샘플 공구 경로 · 브라우저 체험 제공','Sample toolpath · available to try in your browser','مسار أداة من العينة · متاح للتجربة في المتصفح')
text('roles_title','담당 업무에서 무엇이 달라질까요?','What changes in your day-to-day work?','ما الذي يتغير في عملك اليومي؟')
text('roles_body','사람이 같은 정보를 다시 묻는 지점부터 연결합니다. 담당자는 확인이 끊긴 항목에 시간을 씁니다.','Connect the points where people keep asking for the same information so teams can focus on exceptions.','اربط المواضع التي تتكرر فيها الأسئلة عن المعلومات نفسها ليركّز الفريق على الاستثناءات.')
text('before','현재 업무','Current task','العمل الحالي')
text('after','적용 방향','With Flowmatic','مع Flowmatic')
text('roles',[['생산기술', '도면·NC·공구 정보를 각각 찾아 대조', '공구 경로와 가공 정보를 한 검토 흐름으로 확인', 'machining-intelligence'], ['라인 운영', '작업 영상을 되돌려 보며 시간과 사용량 정리', '작업시간 분석과 자원 사용량 검토를 필요한 업무부터 적용', 'operations-intelligence'], ['품질', '검사기록을 모아 불량과 후속 조치를 정리', '불량·손실 추세를 검토하고 조치 우선순위와 이력 관리', 'quality']],[['Production engineering', 'Find and compare drawings, NC and tool information separately.', 'Review toolpaths and machining information in a common review workflow.', 'machining-intelligence'], ['Line operations', 'Replay work footage and organize time and resource usage.', 'Start with work-time analysis or resource-usage review where needed.', 'operations-intelligence'], ['Quality', 'Collect inspection records and organize defects and follow-up actions.', 'Review defect and loss trends, action priorities and history.', 'quality']],[['هندسة الإنتاج', 'البحث عن الرسومات وNC ومعلومات الأدوات ومقارنتها كلٌّ على حدة.', 'مراجعة مسارات الأدوات ومعلومات التشغيل ضمن سير مراجعة مشترك.', 'machining-intelligence'], ['تشغيل الخط', 'إعادة مشاهدة فيديو العمل وتنظيم الوقت واستخدام الموارد.', 'البدء بتحليل وقت العمل أو مراجعة استخدام الموارد حسب الحاجة.', 'operations-intelligence'], ['الجودة', 'جمع سجلات الفحص وتنظيم العيوب وإجراءات المتابعة.', 'مراجعة اتجاهات العيوب والخسائر وأولويات الإجراءات وسجلها.', 'quality']])
text('role_link','관련 제품 보기','View related product','عرض المنتج المرتبط')
text('connect_title','보유 자료에서 시작해, 필요한 업무로 연결합니다.','Start with your information. Connect the work you need.','ابدأ بمعلوماتك واربط الأعمال التي تحتاج إليها.')
text('connect_body','도면·NC·영상·검사기록을 검토할 정보로 정리하고, 담당자의 판단과 처리 결과가 다음 업무에 남도록 연결합니다.','Organize drawings, NC, video and inspection records for review, then carry human decisions and outcomes into the next task.','نظّم الرسومات وNC والفيديو وسجلات الفحص للمراجعة، ثم انقل قرارات المسؤولين والنتائج إلى المهمة التالية.')
text('connect_steps',[['자료 정리', '보유설비·도면·NC·영상·검사기록'], ['담당자 검토', '분석 결과와 판단 근거 확인'], ['업무 연결', '가공·품질·운영·물류에 단계적 적용']],[['Prepare information', 'Equipment, drawings, NC, video and inspection records'], ['Human review', 'Analysis results and the basis for a decision'], ['Connect workflows', 'Phased use across machining, quality, operations and logistics']],[['تنظيم المعلومات', 'المعدات والرسومات وNC والفيديو وسجلات الفحص'], ['مراجعة المسؤول', 'نتائج التحليل وأساس القرار'], ['ربط الأعمال', 'تطبيق تدريجي في التشغيل والجودة والإدارة واللوجستيات']])
text('platform_more','플랫폼 구조와 확장 방식 보기','Explore the platform and expansion approach','استكشف بنية المنصة وطريقة التوسع')
text('availability','희망 일정·시간대 (선택)','Preferred date, time and time zone (optional)','التاريخ والوقت والمنطقة الزمنية المفضلة (اختياري)')
text('schedule_note','요청하신 공정과 자료를 확인한 뒤 담당자가 연락해 일정을 정합니다.','A specialist will review the process and contact you to schedule the session.','يراجع المختص العملية ثم يتصل بك لتحديد الموعد.')
text('sent','요청이 접수되었습니다. 남겨주신 연락처로 데모 일정 또는 문의 내용을 안내드리겠습니다.','Your request has been received. We will contact you about a demo time or your inquiry.','تم استلام طلبك. سنتواصل معك بشأن موعد العرض أو استفسارك.')

def action(url,label,primary=True):
    return f'<a class="fm-button{" primary" if primary else ""}" href="{url}">{e(label)}</a>'
def cards(items,cols=3):
    cls={2:'two',3:'three',4:'four'}[cols]
    return f'<div class="wr-grid wr-grid-{cls}">'+''.join(f'<article class="wr-card"><span class="bn-number">{i+1:02}</span><h3>{e(a)}</h3><p>{e(b)}</p></article>' for i,(a,b) in enumerate(items))+'</div>'
def section(ident,title,body='',content='',note=''):
    return f'<section class="wr-section bn-section" id="{ident}" aria-labelledby="{ident}-title"><div class="wr-section-head"><h2 id="{ident}-title">{e(title)}</h2><p>{e(body)}</p></div>{content}<p class="wr-footnote">{e(note)}</p></section>'
def subhero(title,body,label,cta=''):
    lead=f'<p class="body-large">{e(body)}</p>' if body else ''
    return f'<section class="bn-subhero" aria-labelledby="page-title"><p class="eyebrow">{e(label)}</p><h1 id="page-title">{e(title).replace("|","<br>")}</h1>{lead}{cta}</section>'

def configure(site):
    wr=site['web_release'];wr.RELEASE=RELEASE
    original_product=site['product_page'];original_intelligence=site['intelligence_page'];original_quality=site['quality_status_section']
    for lang,t in COPY.items():
        assert set(t)==set(COPY['ko'])
        x=wr.TEXT[lang]
        x.update(nav=t['nav'],run=t['run'],consult=t['consult'],work_title=t['problem'],work_body=t['problem_body'],people=t['people'],goal=t['problem_end'],products_title=t['products'],products_body=t['products_body'],demos_title=t['demos'],demos_body=t['demos_body'],nc_demo=t['nc_title'],nc_body=t['nc_body'],ct_demo=t['ct_title'],ct_body=t['ct_body'],pilot_title=t['pilot'],pilot_body=t['pilot_body'],example=t['example'],engineering=t['technical'])
        if lang=='ko':x['intro']=x['intro'].replace('기존 설비','보유설비')
        site['HOME'][lang].update(h1=DECLARATION,primary=t['consult'],secondary=t['watch'],contact_title=t['contact'],contact_body=t['contact_body'])
        site['CONTACT_FORM'][lang].update(brief=t['brief'],brief_template='',submit=t['consult'],sent=t['sent'])
        site['HOME_COMPOSITION_COPY'][lang].update(kicker='Flowmatic',title=t['assembly'],body=t['assembly_body'],steps=t['assembly_steps'])
        site['PRODUCTS']['work-standard']['hero'][lang]=t['standard']
        site['PRODUCTS']['work-standard']['hero_body'][lang]=t['standard_body']
        site['PRODUCTS']['work-standard']['description'][lang]=t['standard_body']
    def document(lang,slug,path,body,description=None,extra=''):
        t=COPY[lang];x=wr.TEXT[lang]
        page_title = t['detail_titles'].get(slug) or (CASE_COPY[lang]['standard']['title'] if slug=='work-standard' else t['platform'] if slug=='platform' else t['mach'] if slug=='machining-intelligence' else t['hero'])
        head=site['meta_head'](lang,slug,'Flowmatic | '+page_title.replace('|',' '),description or x['intro'],path)
        head=head.replace('</head>',f'<link rel="stylesheet" href="/business-narrative.css?v={RELEASE}"><link rel="stylesheet" href="/product-cases.css?v={RELEASE}"></head>')
        if slug=='nc':head=head.replace('</head>','<link rel="stylesheet" href="/nc-viewer-3d.css?v=2.1"></head>')
        body = body.replace('</section>', '</section>'+continuity(lang,slug),1)
        return f'<!doctype html><html lang="{lang}" dir="{site["LANGS"][lang]["dir"]}">{head}<body class="bn-page" data-lang="{lang}" data-static-lang="true">{site["header"](lang,slug)}<main id="main">{body}</main>{site["footer"](lang)}<script src="{site["SCRIPT_SRC"]}"></script>{extra}</body></html>'
    def workflow(lang):
        t=COPY[lang]
        steps=''.join(f'<li><strong>{e(a)}</strong><span>{e(b)}</span></li>' for a,b in t['workflow_steps'])
        return section('workflow',t['workflow'],t['workflow_body'],cards(t['workflow_steps']))
    def operations_motion(lang):
        t=COPY[lang]
        html=site['operations_story_section'](lang).replace('class="field-flow section-grid"','class="field-flow section-grid bn-workflow"')
        visual=site['field_story'](lang)
        return html.replace(visual+'</div>',visual+f'<p class="wr-label">{e(t["principle"])}</p><p class="wr-footnote">{e(t["principle_note"])}</p></div>')
    def composition(lang):
        html=site['home_composition_section'](lang)
        pairs={'ko':('설비상태 · Cycle · 손실 · 예방보전 · 운영판단','발주 요청 · 소모품 · 공수 · 운영비용'),'en':('Machine state · cycle · loss · maintenance · operating decisions','Purchase requests · consumables · labor · operating costs'),'ar':('حالة الآلة · الدورة · الخسارة · الصيانة · القرار','طلبات الشراء · المستهلكات · العمل · التكاليف التشغيلية')}
        a,b=pairs[lang];return html.replace(a,b)
    def growth(lang):
        t=COPY[lang];return section('growth',t['growth'],t['growth_body'],cards(t['growth_steps']),t['growth_note'])
    def demos(lang):
        t=COPY[lang];x=wr.TEXT[lang]
        nc=f'<article class="wr-card wr-demo"><a class="wr-preview" href="/{lang}/nc/"><img src="/media/web-release/nc-{lang}.webp" alt="{e(x["nc_alt"])}" width="960" height="600" loading="lazy"></a><div class="wr-demo-copy"><p class="wr-label">{e(x["live"])}</p><h3>{e(t["nc_title"])}</h3><p>{e(t["nc_body"])}</p>{action(f"/{lang}/nc/",t["run"])}</div></article>'
        ct=f'<article class="wr-card wr-demo"><video controls playsinline preload="none" poster="/media/web-release/ct-program.webp" aria-label="{e(t["ct_title"])}"><source src="/flowmatic_ct_demo.mp4" type="video/mp4"></video><div class="wr-demo-copy"><p class="wr-label">{e(x["recorded"])}</p><h3>{e(t["ct_title"])}</h3><p>{e(t["ct_body"])}</p>{action(f"/{lang}/ct/",x["ct_run"],False)}</div></article>'
        return section('demos',t['demos'],t['demos_body'],'<div class="wr-grid wr-grid-two">'+nc+ct+'</div>')
    def end(lang,slug):
        t=COPY[lang];return '<div class="bn-end-actions">'+action(f'/{lang}/?interest={slug}#contact',t['consult'])+action(f'/{lang}/#products',t['explore'],False)+'</div>'
    def role_changes(lang):
        t=COPY[lang]
        items=''.join(f'<article class="wr-card bn-role"><h3>{e(role)}</h3><dl><div><dt>{e(t["before"])}</dt><dd>{e(before)}</dd></div><div><dt>{e(t["after"])}</dt><dd>{e(after)}</dd></div></dl><a class="bn-text-link" href="/{lang}/{slug}/">{e(t["role_link"])}</a></article>' for role,before,after,slug in t['roles'])
        aliases='<span id="field-problem" class="bn-anchor"></span><span id="workflow" class="bn-anchor"></span><span id="capability" class="bn-anchor"></span>'
        return section('work-changes',t['roles_title'],t['roles_body'],aliases+'<div class="wr-grid wr-grid-three">'+items+'</div>')
    def platform_summary(lang):
        t=COPY[lang]
        aliases='<span id="preprocessing" class="bn-anchor"></span><span id="growth" class="bn-anchor"></span>'
        steps='<ol class="bn-connect-steps">'+''.join(f'<li><span class="bn-number">{i+1:02}</span><h3>{e(title)}</h3><p>{e(body)}</p></li>' for i,(title,body) in enumerate(t['connect_steps']))+'</ol>'
        return section('architecture',t['connect_title'],t['connect_body'],aliases+steps+action(f'/{lang}/platform/',t['platform_more'],False))
    def contact(lang):
        t=COPY[lang]
        doc=BeautifulSoup(site['contact_section'](lang).replace('rows="8"','rows="4"'),'html.parser')
        field=BeautifulSoup(f'<div class="contact-field contact-field-wide"><label for="contact-availability">{e(t["availability"])}</label><input id="contact-availability" name="availability" type="text" maxlength="200" aria-describedby="contact-schedule-note"></div>','html.parser')
        doc.select_one('.contact-form-grid').append(field)
        note=BeautifulSoup(f'<p class="bn-schedule-note" id="contact-schedule-note">{e(t["schedule_note"])}</p>','html.parser')
        doc.select_one('.contact-submit').insert_before(note)
        return str(doc)
    def home(lang,path):
        t=COPY[lang];x=wr.TEXT[lang]
        preview=f'<div class="cell blue span-5 bn-promise bn-product-preview"><h2>{e(t["preview"])}</h2><a class="bn-preview-frame" href="#demos"><img src="/media/web-release/nc-{lang}.webp" alt="{e(x["nc_alt"])}" width="960" height="600" fetchpriority="high"></a><p>{e(t["preview_note"])}</p></div>'
        hero=f'<section id="hero" class="hero section-grid bn-hero" aria-labelledby="hero-title"><div class="cell span-7 hero-copy"><p class="eyebrow">Flowmatic</p><h1 id="hero-title" class="hero-title semantic-copy brand-hero-title" lang="en" dir="ltr" data-brand-contract="WEB-019">{site["lines"](DECLARATION)}</h1><p class="body-large bn-definition">{e(x["intro"])}</p><div class="hero-actions">{action("#contact",t["consult"])}{action("#demos",t["watch"],False)}</div></div>{preview}</section>'
        body=hero+demos(lang)+role_changes(lang)+wr.products_section(lang)+platform_summary(lang)+wr.pilot_section(lang)
        body+=section('company',t['company'],t['company_body'])+contact(lang)
        return document(lang,'home',path,body)
    def intelligence(lang,slug,path):
        t=COPY[lang];x=wr.TEXT[lang]
        if slug=='machining-intelligence':
            old=BeautifulSoup(original_intelligence(lang,slug,path),'html.parser');deep=old.select_one('details.wr-technical')
            if deep:
                deep.append(BeautifulSoup(render_review_scope(lang,'machining'),'html.parser'))
            body=subhero(t['mach'],t['mach_body'],'Machining Intelligence')+render_cases(lang,('standard',),True)+wr.machining_overview(lang)+(str(deep) if deep else '')+end(lang,slug)
            return document(lang,slug,path,body,t['mach_body'])
        if slug=='operations-intelligence':
            fields=''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a,b in t['fields'])
            example=f'<div class="wr-grid wr-grid-two"><article class="wr-card"><h3>{e(t["input"])}</h3><blockquote>{e(t["memo"])}</blockquote></article><article class="wr-card"><h3>{e(t["output"])}</h3><dl class="bn-request">{fields}</dl></article></div>'
            body=subhero(t['ops'],t['ops_body'],'Operations Intelligence')+section('request-example',t['ops_example'],'',example,t['ops_scope'])+section('operating-resources',t['resources'],t['resources_body'])+operations_motion(lang)+end(lang,slug)
            return document(lang,slug,path,body,t['ops_body'])
        if slug=='logistics-intelligence':
            body=subhero(t['logistics'],t['logistics_body'],'Logistics Intelligence')+section('material-work',t['scope'],'','',t['logistics_scope'])
            body+=f'<section class="bn-media-section"><p class="wr-label">{e(t["example"])}</p>{site["tech_visual"]("amr",lang)}{action(f"/{lang}/amr/","AMR",False)}</section><details class="wr-technical"><summary>{e(t["technical"])}</summary>{render_review_scope(lang,"logistics")}</details>'+end(lang,slug)
            return document(lang,slug,path,body,t['logistics_body'])
        if slug=='platform':
            body=subhero(t['platform'],t['assembly_body'],'Flowmatic Platform')+render_cases(lang,('change',),True)+composition(lang)+growth(lang)+workflow(lang)+wr.reuse_section(lang)+end(lang,slug)
            return document(lang,slug,path,body,t['assembly_body'])
        return original_intelligence(lang,slug,path)
    def product(lang,slug,path):
        t=COPY[lang];x=wr.TEXT[lang]
        if slug=='work-standard':
            case=CASE_COPY[lang]['standard']
            body=subhero(t['standard_page'],'','Machining Intelligence')+render_cases(lang,('standard',),True)+end(lang,'machining-intelligence')
            return document(lang,slug,path,body,case['body'])
        if slug=='nc':
            back=action(f'/{lang}/machining-intelligence/',t['back'],False)
            body=subhero(t['nc_hero'],t['nc_body'],'Machining Intelligence · 3D',back)+wr.sample_banner(lang)+site['nc_browser_demo_section'](lang)
            body+=section('product-scope',x['scope_title'],'',cards(x['scopes']),x['limits'])+f'<section class="detail-demo section-grid" aria-labelledby="demo-title">{site["demo_panel"](site["PRODUCTS"]["nc"],"nc",lang)}</section>'+end(lang,'machining-intelligence')
            return document(lang,slug,path,body,t['nc_body'],f'<script src="{site["NC_DEMO_SRC"]}"></script><script type="module" src="/nc-viewer-3d.js?v=2.1"></script>')
        if slug=='quality':
            body=subhero(t['quality'],t['quality_body'],'Quality Intelligence')+section('quality-work',t['output'],'',cards(t['quality_steps'],4),t['quality_scope'])
            body+=f'<section class="bn-media-section" id="inspection-evidence"><h2>{e(t["inspection"])}</h2><p>{e(t["inspection_body"])}</p><p class="wr-label">{e(t["example"])}</p>{site["tech_visual"]("quality",lang)}</section><details class="wr-technical"><summary>{e(t["technical"])}</summary>{original_quality(lang)}{render_review_scope(lang,"quality")}</details>'+end(lang,slug)
            return document(lang,slug,path,body,t['quality_body'])
        html=original_product(lang,slug,path).replace('</head>',f'<link rel="stylesheet" href="/business-narrative.css?v={RELEASE}"><link rel="stylesheet" href="/product-cases.css?v={RELEASE}"></head>')
        soup=BeautifulSoup(html,'html.parser')
        for node in soup.select('.component-context'):node.decompose()
        for node in soup.select('.detail-animation-head .eyebrow'):node.string={'ko':'작동 원리','en':'How it works','ar':'آلية العمل'}[lang]
        first = soup.select_one('main > section')
        if first: first.insert_after(BeautifulSoup(continuity(lang,slug),'html.parser'))
        return str(soup)
    site['home_page']=home;site['intelligence_page']=intelligence;site['product_page']=product
    site['notes']=lambda: '# Website release '+RELEASE+'\n\nOwner-selected B: square Mondrian section frames, 12px content cards and 8px controls. Home sequence: company declaration and actual product preview -> actual demos -> role-specific work examples -> four product domains -> compact platform summary -> pilot -> company -> demo request. Full original scroll composition remains on the platform detail page. Legacy home fragment links remain available.\n\nNC is a scoped machining component, not the company proposition. WEB-019 / RT-022: canonical first-screen English declaration is the primary three-line H1 in all locales. WEB-020 / RT-023: original operational animation belongs only to the Operations page, with an illustrative integration boundary. Original animation scripts, render functions, viewer and video bytes are unchanged.\n\nRequest a demo uses the existing contact endpoint with optional preferred time/time zone. No owner booking-calendar URL was supplied or found; submission requests follow-up and does not confirm a reservation.\n\nValidation expectations changed only for the owner-approved home order, contact CTA, Korean term and relocation of the complete assembly to the platform page. Review: author content review and browser regression, not independent Strategy Office sign-off or native Arabic proofreading.\n'
