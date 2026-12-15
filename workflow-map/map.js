'use strict';

const levels = [
  null,
  {name:['Identify & check','식별 및 점검'], short:['Identify','식별·점검'], desc:['Standard work and basic records establish what was made and where. People still move most information and material between systems.','표준작업과 기본 실적을 기록합니다. 시스템 간 정보 전달과 자재 이동의 대부분을 사람이 처리합니다.'], stack:['ERP or digital logs · barcodes · stand-alone CNC','ERP 또는 디지털 실적표 · 바코드 · 독립 CNC']},
  {name:['Measure & monitor','측정 및 확인'], short:['Monitor','측정·확인'], desc:['Machines and transactions start reporting in near real time. Planners and operators still interpret most signals and decide what to do.','설비와 실적 데이터가 실시간에 가깝게 수집됩니다. 신호 해석과 조치 판단은 주로 계획 담당자와 작업자가 맡습니다.'], stack:['ERP · basic MES/POP · sensors and machine signals','ERP · 기초 MES/POP · 센서 및 설비 신호']},
  {name:['Analyze & control','분석 및 제어'], short:['Control','분석·제어'], desc:['MES dispatch, traceability and equipment interlocks connect planning to execution. Process redesign and cross-system exceptions still require engineering and coordination.','MES 작업지시·추적성과 설비 인터록이 계획과 생산을 잇습니다. 공정 재설계와 시스템 간 예외 처리는 담당자가 조율합니다.'], stack:['ERP, such as SAP S/4HANA · MES/MOM · SCADA · PLC','ERP(SAP S/4HANA 등) · MES/MOM · SCADA · PLC']},
  {name:['Optimize & integrate','최적화 및 통합'], short:['Optimize','최적화·통합'], desc:['Integrated master data and digital twins let teams compare routings, capacity and material flow before releasing changes.','기준정보와 디지털트윈을 연계해 공정·생산능력·물류 대안을 비교하고 변경을 승인합니다.'], stack:['ERP/MES/QMS/WMS integration · APS · digital twin','ERP·MES·QMS·WMS 연동 · APS · 디지털트윈']},
  {name:['Adapt & operate autonomously','맞춤 및 자율'], short:['Adapt','맞춤·자율'], desc:['Approved policies drive routine replanning and device execution. People own product and safety releases and resolve exceptions outside approved limits.','승인된 정책으로 정형 재계획과 장비 실행을 처리합니다. 제품·안전 승인과 허용 범위를 벗어난 예외는 사람이 책임집니다.'], stack:['Policy-based planning and replenishment · robotics · exception management','정책 기반 계획·보충 · 로보틱스 · 예외관리']}
];

const modes = {
  reference:{name:['Existing systems','기존 시스템'], note:['The plant uses its existing systems without Flowmatic. A Level 5 plant with existing systems can already reschedule production under approved rules.','Flowmatic을 도입하지 않고 해당 레벨의 기존 시스템만 사용합니다. 도입 전부터 L5라면 기존 시스템만으로도 승인 규칙에 따라 생산계획을 조정할 수 있습니다.']},
  software:{name:['Flowmatic Software','Flowmatic Software'], note:['Flowmatic adds process and layout design, production monitoring and draft NC corrections using mapped files or machine signals. Engineers approve changes.','기존 시스템에 Flowmatic 소프트웨어를 추가합니다. 도면과 설비 신호를 연결해 공정·배치를 설계하고 생산을 모니터링하며 NC 보정 초안을 만듭니다. 변경은 생산기술 담당자가 승인합니다.']},
  full:{name:['Flowmatic Full','Flowmatic Full'], note:['Full includes Software and extends it to planning, inventory and robot transfers. The model enables planning and inventory links from L2 and robot transfers from L3, subject to verified interfaces and operating rules.','소프트웨어 기능에 생산계획·재고 관리와 로봇 이송까지 연동하는 풀버전입니다. 이 모델은 설비 인터페이스와 운영 규칙의 검증을 전제로 L2부터 계획·재고 연동을, L3부터 로봇 이송을 반영합니다.']}
};

const groups = [
  {icon:'orders', name:['Business','경영·수주']},
  {icon:'design', name:['Engineering','생산기술']},
  {icon:'calendar', name:['Plan & supply','계획·조달']},
  {icon:'machine', name:['Production','생산운영']},
  {icon:'check', name:['Quality','품질·개선']},
  {icon:'truck', name:['Delivery','납품·고객']}
];

const teams = {
  engineering:{name:['Manufacturing engineering','생산기술']},
  operations:{name:['Plant operations','현장운영']},
  supply:{name:['Supply chain & delivery','공급망·납품']},
  quality:{name:['Quality & improvement','품질·지속개선']},
  business:{name:['Commercial & finance','영업·경영지원']}
};

const desks = {
  planning:{name:['Production control desk','생산관리 전담'], remit:['Schedule updates, stock reconciliation and replenishment','계획 갱신·재고 대사·보충 발행'], keep:['Delivery priorities and stock discrepancies','납기 우선순위·재고 차이']},
  documents:{name:['Engineering preparation desk','생산기술 준비 지원'], remit:['Routing drafts, fixture files and NC packaging','공정안·지그 자료·NC 패키지 준비'], keep:['Engineering judgment and revision approval','설계 판단·개정 승인']},
  reporting:{name:['Production reporting desk','생산 실적 집계 전담'], remit:['Event recording, shift reporting and KPI consolidation','설비 이벤트 기록·실적보고·KPI 집계'], keep:['Data validation and loss investigation','데이터 검증·손실 조사']},
  dispatching:{name:['Material dispatch desk','현장 물류 배차 전담'], remit:['Picking, line-side movements and WIP coordination','피킹·라인 공급·재공 이송 조율'], keep:['Shortages, blocked routes and fault response','결품·통로 차단·이송 장애 대응']}
};

const replays = [
  {name:['New part revision','신규 품목 개정'], sequence:[['node:cad',1],['edge:geometry',1],['node:route',1],['edge:routeFixture',1],['node:fixture',1],['edge:toolNC',1],['node:nc',1],['edge:ncRelease',1],['node:release',1]]},
  {name:['Order and stock change','수주·재고 변경'], sequence:[['node:orders',1],['edge:demand',1],['node:raw',1],['edge:inventoryReturn',1],['node:plan',1],['edge:replenish',1],['edge:dispatch',1],['node:mes',1]]},
  {name:['Shift close and loss review','교대 실적·손실 검토'], sequence:[['edge:equipment',3],['node:scada',1],['edge:scadaOEE',1],['edge:qualityOEE',1],['node:kpi',1],['edge:feedback',1]]},
  {name:['Line-side replenishment','라인 소재 보충'], sequence:[['edge:pickRequest',1],['node:supply',1],['edge:linePick',1],['edge:feed',1],['node:cnc',1],['edge:unload',1],['node:wip',1],['edge:sampleMove',1]]}
];

const cases = {
  stable:{name:['Stable repeat production','안정 반복생산'], note:['Fewer product changes and inventory exceptions.','품목 전환과 재고 예외가 적은 조건.'], mix:{engineering:.75,documents:.62,planning:.76,reporting:.94,dispatching:.93,quality:.84}, exception:.64, equipment:{availability:82,performance:89,quality:98.2,wait:4.6,feed:3.5,speed:4.5,scrap:1.3}},
  mixed:{name:['Mixed-model machining','다품종 가공'], note:['12 CNCs, two shifts, 250 days. Mixed part families and normal exceptions.','CNC 12대, 2교대, 연 250일. 다품종과 일반 예외를 가정.'], mix:{}, exception:1, equipment:{availability:78,performance:86,quality:97,wait:5.6,feed:4.4,speed:5.6,scrap:1.7}},
  volatile:{name:['Frequent changes & exceptions','품목 전환·예외 빈번'], note:['More changeovers, planning updates, stock checks and exceptions.','품목 전환·재계획·재고 조사·예외 처리가 자주 발생하는 조건.'], mix:{engineering:1.43,documents:1.62,planning:1.50,reporting:1.14,dispatching:1.18,quality:1.30}, exception:1.65, equipment:{availability:72,performance:82,quality:95.8,wait:7.1,feed:4.9,speed:7.2,scrap:2.4}}
};

const T = (minutes, annual, role, to, grade, floor, upgrade, ready = 1) =>
  ({minutes,annual,role,to,grade,floor,upgrade,ready});
const N = (id,c,r,icon,name,task,desc) => ({id,c,r,icon,name,task,desc});
const nodes = [
  N('orders',0,0,'orders',['Demand &|orders','수요·수주'],T(10,780,'business','business',3,.20),['Review demand, purchase orders, quantities and due dates.','수요·주문·수량·납기를 검토합니다.']),
  N('cad',0,1,'design',['CAD &|specs','CAD·사양'],T(28,230,'engineering','engineering',null,.84,'assist'),['Review part geometry, tolerances, drawings and revisions.','품목 형상·공차·도면·개정 정보를 검토합니다.']),
  N('bom',0,2,'layers',['Item data|& BOM','품목·BOM'],T(19,650,'documents','engineering',4,.12,'assist'),['Maintain item, BOM and tool master data. Approve project BOM updates.','품목·BOM·공구 기준정보를 갱신하고 프로젝트 BOM 변경을 승인합니다.']),
  N('cost',0,3,'cost',['Costing &|finance','원가·회계'],T(32,290,'business','business',3,.28),['Allocate costs, reconcile usage and review budgets.','비용을 배부하고 사용량과 예산을 검토합니다.']),
  N('people',0,4,'people',['People &|safety','인력·안전'],T(20,420,'operations','operations',null,.91),['Set shift skills and approve safe work and access.','교대별 자격·인력을 확인하고 안전 작업과 접근을 승인합니다.']),
  N('route',1,0,'route',['Process|routing','공정 설계'],T(105,230,'documents','engineering',5,.22,'software'),['Draft P01–Pn operations, tool candidates and station cycle times. Engineers review manufacturability.','P01~Pn 공정과 공구 후보, 스테이션별 CT를 작성하고 생산기술이 제조 가능성을 판단합니다.']),
  N('fixture',1,1,'fixture',['Fixtures|& tools','지그·공구'],T(115,195,'documents','engineering',5,.24,'software'),['Prepare fixture assembly, component drawings and tool lists. Review clamping and fit.','지그 조립·부품도와 공구표를 작성하고 체결·안착 조건을 검토합니다.']),
  N('nc',1,2,'code',['CAM &|NC code','CAM·NC'],T(80,310,'documents','engineering',5,.22,'software'),['Generate and check NC candidates, toolpaths and setup data.','NC 후보·공구경로·셋업 정보를 작성하고 검증합니다.']),
  N('layout',1,3,'layout',['Layout &|simulation','배치·시뮬레이션'],T(190,55,'engineering','engineering',4,.20,'software'),['Compare layouts, cell counts, staffing and material routes under common constraints.','같은 제약 아래 배치·설비 수·배치 인원·물류 경로를 비교합니다.']),
  N('release',1,4,'shield',['Work|release','양산 승인'],T(22,290,'engineering','engineering',null,.78,'assist'),['Approve process revisions and release separately to production.','공정 리비전을 승인하고 별도 절차로 양산에 이관합니다.']),
  N('plan',2,0,'calendar',['MRP &|schedule','MRP·일정'],T(36,820,'planning','operations',5,.10,'full',2),['Calculate material requirements and produce a feasible schedule with capacity and changeovers.','자재 소요를 계산하고 생산능력과 전환 시간을 반영해 실행 가능한 일정을 짭니다.']),
  N('buy',2,1,'cart',['Purchasing','구매·발주'],T(8,880,'planning','supply',4,.21,'full',2),['Create routine replenishment orders. Buyers handle shortages, contracts and overrides.','정형 보충을 발행합니다. 구매 담당자가 결품·계약·예외 발주를 처리합니다.']),
  N('receive',2,2,'box',['Receiving','입고'],T(9,1090,'supply','supply',3,.27),['Identify incoming lots and confirm receiving quantity.','입고 LOT를 식별하고 실제 입고 수량을 확인합니다.']),
  N('raw',2,3,'layers',['Raw|inventory','원자재 재고'],T(14,1280,'planning','supply',4,.12,'full',2),['Reconcile stock and investigate count, location and lot discrepancies.','장부와 실물을 대조하고 수량·위치·LOT 차이를 조사합니다.']),
  N('supply',2,4,'truck',['Line-side|supply','라인 공급'],T(6,2640,'dispatching','supply',4,.18,'full',3),['Allocate picks and replenishment missions. The material connections show the move itself.','피킹과 라인 보충 임무를 배정합니다. 실제 이동은 자재 화살표로 표시합니다.']),
  N('mes',3,0,'orders',['MES|dispatch','MES 지시'],T(9,1600,'reporting','operations',3,.16,'full',2),['Sequence work orders and record progress and resource assignment.','작업지시 순서·진도·자원 배정을 관리합니다.']),
  N('cnc',3,1,'machine',['Machining|& assembly','가공·조립'],T(12,2140,'operations','operations',4,.40,'full',3),['Set up, load and monitor CNC or assembly equipment. The time here is operator attention per batch.','CNC·조립 설비를 준비하고 투입합니다. 여기의 시간은 배치당 작업자 투입시간입니다.']),
  N('wip',3,2,'layers',['WIP|tracking','재공 추적'],T(5,2520,'dispatching','operations',3,.16,'full',3),['Identify and register work in process at a transfer point.','공정 인계 지점에서 재공품을 식별하고 등록합니다.']),
  N('scada',3,3,'pulse',['SCADA|& signals','SCADA·신호'],T(16,1450,'reporting','operations',2,.12,'software'),['Collect machine signals and review event evidence such as timestamped video.','설비 신호를 수집하고 시각이 연결된 영상 등 이벤트 근거를 확인합니다.']),
  N('maint',3,4,'tool',['Maintenance','설비 보전'],T(37,660,'operations','operations',4,.71),['Diagnose equipment conditions and assign the intervention. Physical maintenance requires a technician.','설비 상태를 진단하고 조치를 배정합니다. 물리적 정비는 기술자가 수행합니다.']),
  N('inspect',4,0,'inspect',['Inspection','검사·측정'],T(14,2100,'quality','quality',4,.48,'assist'),['Capture dimensions and images, compare with tolerances and document findings.','치수·이미지를 수집하고 공차와 비교해 결과를 남깁니다.']),
  N('qa',4,1,'shield',['Quality|release','품질 판정'],T(11,940,'quality','quality',4,.55),['Clear conforming lots under policy. People authorize deviations and nonconforming lots.','정상 LOT는 정책으로 판정하고 특채와 부적합 처분은 사람이 승인합니다.']),
  N('offset',4,2,'code',['NC correction|draft','NC 보정 초안'],T(38,240,'documents','engineering',5,.24,'software'),['Translate measured deviation into a draft correction and compare against original NC. Release requires a separate approval.','실측 편차로 보정 초안을 생성해 원본 NC와 비교합니다. 적용에는 별도 승인이 필요합니다.']),
  N('kpi',4,3,'pulse',['OEE &|losses','OEE·손실'],T(29,750,'reporting','quality',3,.14,'software'),['Combine schedule, cycle, quantities and quality evidence into OEE and loss analysis.','계획시간·CT·생산량·품질 근거로 OEE를 집계하고 손실을 분석합니다.']),
  N('improve',4,4,'route',['Replan &|improve','재계획·개선'],T(55,230,'engineering','engineering',5,.45,'assist'),['Compare corrective actions, identify constraints and decide which changes to release.','조치 대안을 비교하고 제약을 확인해 적용할 변경을 결정합니다.']),
  N('pack',5,0,'box',['Pack &|label','포장·라벨'],T(10,1650,'supply','supply',4,.55),['Prepare labels, protect parts and verify customer pack specifications.','라벨과 보호 포장을 준비하고 고객 포장사양을 확인합니다.']),
  N('fg',5,1,'layers',['Finished|goods','완제품 재고'],T(8,1330,'planning','supply',4,.12,'full',2),['Record finished goods by lot and reconcile exceptions.','완제품을 LOT별로 기록하고 장부 차이를 조정합니다.']),
  N('ship',5,2,'truck',['Shipping','출하'],T(12,1050,'supply','supply',4,.30),['Stage shipments, validate orders and issue shipping documents.','출하를 준비하고 주문을 확인해 출하 문서를 발행합니다.']),
  N('service',5,3,'alert',['Customer|quality','고객 품질'],T(32,140,'quality','quality',null,.82),['Review complaints, returns and corrective-action evidence.','고객 불만·반품·시정조치 근거를 검토합니다.']),
  N('exceptions',5,4,'alert',['Exceptions|& change','예외·변경 승인'],T(20,300,'operations','operations',null,.92),['Own unusual changes, approval decisions and escalation.','정형 범위를 벗어난 변경 승인과 예외 조치를 책임집니다.'])
];

const E = (id,from,to,type,task,payload,manual,auto,via=[],support=false) =>
  ({id,from,to,type,task,payload,manual,auto,via,support});
const I = 'information';
const M = 'material';
const edges = [
  E('demand','orders','plan',I,T(5,780,'planning','operations',3,.08,'full',2),['Order, quantity and promised date','수주·수량·약속 납기'],['Copy order changes into the plan.','수주 변경을 계획표에 옮깁니다.'],['Order changes feed the planning queue via a validated interface.','검증된 인터페이스로 수주 변경을 계획으로 전달합니다.'],[[133,43],[291,43]]),
  E('volume','orders','route',I,T(4,290,'documents','engineering',2,.06),['Annual volume and delivery targets','연간 물량·납기 목표'],['Send the product mix and targets to engineering.','생산기술에 품목 구성과 목표를 전달합니다.'],['The engineering job receives the released target quantities.','엔지니어링 작업에 확정 목표 물량을 전달합니다.']),
  E('geometry','cad','route',I,T(17,230,'documents','engineering',4,.11,'software'),['STEP, drawing revision and machining requirements','STEP·도면 리비전·가공 조건'],['Package the geometry and enter machining inputs.','형상 파일을 정리하고 가공 입력을 옮깁니다.'],['On import, validated inputs populate the routing draft.','가져오기 후 검증된 입력이 공정 설계 초안에 반영됩니다.']),
  E('engineeringBOM','cad','bom',I,T(6,410,'documents','engineering',4,.17),['Released part revision and design BOM','확정 품목 리비전·설계 BOM'],['Transcribe changed items and quantities.','변경 품목과 수량을 옮겨 적습니다.'],['Publish the approved revision through a mapped BOM interface.','승인된 리비전을 BOM 연동으로 전달합니다.'],[],true),
  E('masterPlan','bom','plan',I,T(5,560,'planning','supply',3,.09),['Item and production BOM data','품목·생산 BOM'],['Check item keys and transfer approved BOM data.','품목 키를 확인하고 승인 BOM을 전달합니다.'],['MRP reads approved item and BOM revisions.','MRP가 승인된 품목·BOM 리비전을 읽습니다.'],[[122,280],[144,280],[144,145],[317,145]],true),
  E('routingPlan','route','plan',I,T(7,345,'planning','operations',4,.13,'full',2),['Routing, CT and machine requirements','공정표·CT·설비 요구조건'],['Rekey routing and time estimates into the scheduler.','일정 시스템에 공정과 예상 시간을 다시 입력합니다.'],['Publish released routing and timing to the scheduler.','확정 공정표와 시간을 일정 시스템으로 전달합니다.']),
  E('routeFixture','route','fixture',I,T(16,215,'documents','engineering',5,.10,'software'),['Datums, clamps and tooling requirements','기준면·클램프·공구 요구사항'],['Transfer station and workholding inputs to fixture design.','공정·고정 조건을 지그설계에 옮깁니다.'],['Reuse station geometry and workholding inputs in the fixture draft.','지그 초안이 공정 형상과 고정 조건을 재사용합니다.']),
  E('toolNC','fixture','nc',I,T(13,300,'documents','engineering',4,.13,'software'),['Tool IDs, setup reference and fixture geometry','공구 ID·셋업 기준·지그 형상'],['Cross-check and copy tooling and setup references.','공구와 셋업 기준을 대조해 옮깁니다.'],['Mapped fixture and tool parameters load into the NC job.','매핑된 지그·공구 조건이 NC 작업에 입력됩니다.']),
  E('routeLayout','route','layout',I,T(25,73,'documents','engineering',4,.11,'software'),['Station CT, equipment and staffing requirements','스테이션 CT·설비·인력 조건'],['Rebuild stations and resource constraints in the layout model.','배치 모델에 스테이션과 자원 제약을 다시 입력합니다.'],['Reuse process data to build layout and capacity alternatives.','공정 데이터를 재사용해 배치·생산능력 대안을 만듭니다.'],[[163,116],[162,387]]),
  E('ncRelease','nc','release',I,T(12,320,'documents','engineering',null,.65,'assist'),['NC candidate and engineering sign-off','NC 후보·생산기술 승인'],['Review the candidate against master data and approve the revision.','후보를 기준정보와 대조하고 리비전을 승인합니다.'],null,[[274,330],[274,491]]),
  E('layoutRelease','layout','release',I,T(11,95,'engineering','engineering',null,.66,'assist'),['Chosen layout and transfer authorization','선택 배치·이관 승인'],['Approve the selected layout and confirm the target workcell.','선택한 배치와 대상 작업장을 확인해 이관을 승인합니다.'],null),
  E('orderRelease','release','mes',I,T(9,370,'documents','engineering',4,.14,'full',3),['Released NC revision and standard work','승인 NC 리비전·표준작업'],['Deliver the approved package and reselect the revision.','승인 패키지를 전달하고 리비전을 재확인합니다.'],['Distribute the released version through a validated interface.','검증된 연동을 통해 승인 버전을 배포합니다.'],[[283,492],[293,492],[293,67],[328,41],[458,41],[486,63]],true),
  E('replenish','plan','buy',I,T(9,940,'planning','supply',5,.08,'full',2),['Approved requisition and reorder quantity','승인 구매요청·보충수량'],['Check stock and open purchase requests.','재고를 확인하고 구매요청을 등록합니다.'],['Policy publishes the replenishment request; exceptions route to a buyer.','정책으로 보충 요청을 발행하고 예외는 구매에 전달합니다.']),
  E('inboundInfo','buy','receive',I,T(5,1090,'supply','supply',3,.09),['Purchase order and arrival notice','발주서·입고 예정 정보'],['Match arrival details to the purchase order.','입고 정보를 발주서와 대조합니다.'],['Match receiving to the order and arrival notice automatically.','발주서·입고 통보를 자동 매칭합니다.']),
  E('putaway','receive','raw',M,T(5,1650,'dispatching','supply',5,.14,'full',3),['Received material lot to storage','입고 LOT의 창고 이동'],['An operator moves accepted lots to assigned stock locations.','작업자가 검수된 LOT를 지정 위치로 운반합니다.'],['A compatible vehicle moves the pallet to the assigned location.','호환 운반 장비가 지정 위치로 팔레트를 옮깁니다.']),
  E('inventoryReturn','raw','plan',I,T(14,920,'planning','supply',4,.07,'full',2),['Inventory balances, reservations and variances','재고잔량·예약수량·차이'],['Reconcile balances and hand the planner a new stock position.','재고 수량을 대사해 계획 담당자에게 전달합니다.'],['Validated warehouse events refresh available and reserved balances.','검증된 창고 이벤트가 가용·예약 재고를 갱신합니다.'],[[424,378],[424,133]]),
  E('linePick','raw','supply',M,T(7,2700,'dispatching','supply',4,.13,'full',3),['Picked lot to line-side staging','피킹 LOT의 라인 대기장 이동'],['Pick and carry the lot to its staging buffer.','LOT를 피킹해 라인 대기장으로 운반합니다.'],['A compatible AMR or conveyor stages the verified lot.','검증된 LOT를 호환 AMR·컨베이어가 라인으로 운반합니다.']),
  E('dispatch','plan','mes',I,T(13,1450,'planning','operations',3,.08,'full',2),['Released orders, quantity and precedence','확정 작업지시·수량·우선순위'],['Release or recreate work orders in MES.','MES에서 작업지시를 등록하거나 재작성합니다.'],['Eligible work orders flow directly into the MES queue.','자동 발행 조건을 충족한 작업지시가 MES 대기열로 전달됩니다.']),
  E('pickRequest','mes','supply',I,T(5,2350,'dispatching','supply',4,.10,'full',2),['Material call and destination buffer','소재 호출·도착 버퍼'],['Call for material and confirm the destination.','소재를 호출하고 목적지를 확인합니다.'],['A verified demand event creates a supply mission.','검증된 수요 이벤트가 공급 임무를 생성합니다.'],[[463,127],[463,480],[423,480]],true),
  E('machineInstruction','mes','cnc',I,T(6,1750,'operations','operations',3,.12,'full',3),['Work order and machine recipe ID','작업지시·설비 레시피 ID'],['Select the job and check the approved program.','작업을 선택해 승인 프로그램을 확인합니다.'],['Fetch the released recipe and validate it against equipment state.','승인 레시피를 불러와 설비 상태와 대조합니다.']),
  E('feed','supply','cnc',M,T(5,2910,'dispatching','operations',5,.12,'full',3),['Staged raw lot to the workcell inlet','라인 소재의 가공셀 입구 이송'],['A handler delivers the lot to the workcell inlet.','작업자가 LOT를 가공셀 입구까지 운반합니다.'],['A compatible AMR executes the cleared transfer.','호환 AMR이 승인된 이송을 수행합니다.'],[[423,516],[437,494],[437,228],[473,207]]),
  E('unload','cnc','wip',M,T(3.5,3150,'dispatching','operations',3,.15,'full',3),['Machined part to the WIP buffer','가공품의 재공 버퍼 이동'],['Unload and move the processed lot to a buffer.','가공품을 배출해 재공 버퍼로 옮깁니다.'],['The guarded cell unloads parts into a ready buffer.','안전 조건이 충족된 셀이 제품을 버퍼로 배출합니다.']),
  E('equipment','cnc','scada',I,T(8,1450,'reporting','operations',2,.08,'software'),['Run state, stop time and event signals','가동 상태·정지 시간·이벤트 신호'],['Observe machine state and record the event.','작업자가 설비 상태를 관찰해 이벤트를 기록합니다.'],['Mapped machine or camera observations record state events.','매핑된 설비 신호 또는 카메라 관측이 이벤트를 기록합니다.'],[[574,222],[574,378]]),
  E('sampleMove','wip','inspect',M,T(5,1700,'dispatching','quality',5,.23,'full',3),['WIP lot or sample to the inspection station','재공 LOT 또는 샘플의 검사실 이동'],['Carry the sample or lot to the inspection station.','작업자가 시료나 LOT를 검사실로 운반합니다.'],['A supported material route delivers the correct sample or lot.','지원되는 물류 경로로 해당 시료나 LOT를 운반합니다.'],[[596,280],[596,119],[620,106]]),
  E('lotProgress','wip','plan',I,T(8,940,'planning','operations',4,.08,'full',2),['WIP reservation, completions and shortages','재공 예약·완료·부족 정보'],['Ask the floor for outstanding jobs and update the planner.','현장 잔여 작업을 파악해 계획에 반영합니다.'],['Update the schedule from validated WIP and completion events.','검증된 재공·완료 이벤트로 계획을 갱신합니다.'],[[463,307],[450,291],[450,104],[425,98]],true),
  E('scadaOEE','scada','kpi',I,T(16,1020,'reporting','quality',3,.10,'software'),['Run/idle events, quantities and quality evidence','가동·비가동 이벤트·생산량·품질 근거'],['Aggregate logs and reconcile them with counts and quality.','이벤트·수량·품질 기록을 수기로 취합·대조합니다.'],['Mapped evidence populates the OEE calculation and flags gaps.','매핑된 근거로 OEE를 집계하고 누락을 표시합니다.']),
  E('maintAlert','scada','maint',I,T(9,490,'reporting','operations',3,.14),['Equipment alarm and condition context','설비 알람·상태 정보'],['Report the alarm and describe the fault to maintenance.','알람과 이상 상태를 보전에 전달합니다.'],['Create a maintenance case with the event evidence.','이벤트 근거와 함께 보전 작업을 발행합니다.']),
  E('inspectQuality','inspect','qa',I,T(10,1200,'quality','quality',3,.10,'software',2),['Inspection readings, tolerances and lot ID','검사 실측값·공차·LOT ID'],['Attach results and match the lot before disposition.','검사 결과를 첨부하고 판정 전에 LOT를 대조합니다.'],['Mapped inspection records populate the quality case.','매핑된 검사 기록이 품질 판정에 반영됩니다.']),
  E('measureNC','inspect','offset',I,T(14,240,'documents','engineering',5,.09,'software'),['Measured deviation and geometry for an NC draft','NC 초안용 실측 편차·가공 형상'],['Match features and enter deviations into an NC change request.','가공 형상과 편차를 대조해 NC 변경요청을 작성합니다.'],['Map measurement inputs to the correction draft and show the NC comparison.','실측 입력을 보정 초안에 연결하고 NC 전후 차이를 표시합니다.'],[[620,128],[620,269]]),
  E('ncApproval','offset','release',I,T(14,240,'engineering','engineering',null,.64,'assist'),['NC candidate, validation evidence and approval','NC 후보·검증근거·승인'],['Approve in a separate revision workflow. Equipment release is checked separately.','별도 리비전 절차에서 승인합니다. 설비 적용은 별도로 확인합니다.'],null,[[629,328],[614,356],[473,356],[473,580],[276,580],[253,551]],true),
  E('inspectionStock','inspect','pack',M,T(4,1480,'dispatching','supply',5,.14,'full',3),['Inspected lot to packing after quality release','품질 승인 후 검사 LOT의 포장 이동'],['Move the cleared lot to packing.','승인된 LOT를 포장 공정으로 옮깁니다.'],['Transfer only when the recorded quality release permits the move.','기록된 품질 승인 조건을 충족한 LOT만 자동 이송합니다.']),
  E('qualityShip','qa','ship',I,T(8,1050,'quality','quality',3,.14),['Lot status, traceability and certificate data','LOT 상태·추적정보·성적서 데이터'],['Check the release status and copy traceability into shipping.','승인 상태를 확인하고 추적정보를 출하에 옮깁니다.'],['Shipping receives traceability and the digital release status.','출하에 추적정보와 품질 승인 상태를 전달합니다.'],[[726,195],[748,243],[768,277]]),
  E('qualityOEE','qa','kpi',I,T(10,780,'reporting','quality',3,.13,'software',2),['Good count, rejects and disposition reference','양품수량·불량수량·판정 근거'],['Send accepted and rejected count totals for reporting.','양품·불량 집계를 실적 담당자에 전달합니다.'],['Mapped quantity and disposition data feed quality metrics.','매핑된 수량·판정 정보가 품질 지표로 전달됩니다.'],[[724,218],[732,244],[732,375],[721,397]],true),
  E('packStock','pack','fg',M,T(5,1660,'dispatching','supply',4,.16,'full',3),['Packaged lot into finished-goods storage','포장 LOT의 완제품 창고 이동'],['Move labeled goods to the booked location.','라벨 부착 제품을 지정 위치로 옮깁니다.'],['A validated movement delivers packed units to the booked location.','검증된 물류 임무로 포장품을 지정 위치에 옮깁니다.']),
  E('outbound','fg','ship',M,T(6,1130,'dispatching','supply',5,.19,'full',3),['Finished-goods pallet to shipping dock','완제품 팔레트의 출하 도크 이동'],['Pick stock and stage it at the dock.','재고를 피킹해 출하 도크에 배치합니다.'],['A verified move stages the pallet at the correct dock.','검증된 이송으로 해당 출하 도크에 팔레트를 배치합니다.']),
  E('deliveryReceipt','ship','orders',I,T(4,1050,'business','business',3,.10),['Shipment confirmation and order closure','출하 확정·수주 마감'],['Update the order with the actual shipped lots and quantities.','실제 출하 LOT·수량을 수주에 입력합니다.'],['The shipment transaction updates the order automatically.','출하 거래가 수주 상태를 자동 갱신합니다.'],[[872,329],[883,343],[883,596],[13,596],[13,114],[21,102]],true),
  E('stockPlan','fg','plan',I,T(9,940,'planning','supply',4,.08,'full',2),['Finished-goods balances and available-to-promise data','완제품 잔량·납기 약속용 가용 정보'],['Reconcile finished stock and communicate what can ship.','완제품 재고를 맞추고 출하 가능량을 전달합니다.'],['Stock events update planning balances and flag exceptions.','재고 이벤트가 계획 잔량을 갱신하고 예외를 표시합니다.'],[[770,178],[753,175],[753,146],[448,146],[423,110]],true),
  E('feedback','kpi','improve',I,T(17,530,'reporting','quality',4,.13,'software'),['Bottleneck evidence and loss baseline','병목 근거·손실 기준값'],['Compile a loss packet and send it to the improvement team.','손실 자료를 취합해 개선 담당자에 전달합니다.'],['Pass matched loss evidence and cycle data to the comparison workflow.','같은 기준의 손실 근거·CT를 개선 대안 비교에 전달합니다.']),
  E('shopReplan','improve','plan',I,T(15,510,'planning','operations',5,.10,'full',2),['Capacity constraints and approved replan policy','생산능력 제약·승인된 재계획 정책'],['Compare options and send a revised schedule for release.','대안을 비교하고 수정 일정의 확정을 요청합니다.'],['Approved policy triggers replanning with live constraints. Out-of-policy cases go to a planner.','승인 범위에서 현장 제약으로 재계획하고 범위 밖은 담당자에게 넘깁니다.'],[[627,538],[596,566],[444,566],[347,566],[313,535],[316,120],[330,111]],true),
  E('qualityCustomer','service','improve',I,T(11,150,'quality','quality',3,.25),['Complaint and corrective-action evidence','고객 불만·시정조치 근거'],['Gather claims and pass corrective actions to engineering.','고객 불만을 취합하고 시정조치를 생산기술에 전달합니다.'],['Link the defect case and traceability to the improvement queue.','불량 건과 추적 근거를 개선 업무로 전달합니다.'],[[764,433],[738,479]]),
  E('exceptionQuality','qa','exceptions',I,T(14,220,'quality','quality',null,.78),['Deviation or nonconforming lot authorization','특채·부적합 LOT 처분 승인'],['An authorized person approves the disposition and records the reason.','권한자가 처분과 사유를 승인·기록합니다.'],null,[[735,211],[769,252],[769,489]],true),
  E('costEvents','kpi','cost',I,T(11,490,'reporting','business',4,.13),['Production quantities and loss allocation','생산량·손실 원가 배부 기준'],['Reconcile production and scrap records to costing.','생산·폐각 실적을 원가자료와 대조합니다.'],['Send reconciled loss and quantities to costing under approved rules.','승인된 규칙에 따라 대사된 손실과 수량을 원가로 전달합니다.'],[[637,447],[614,463],[130,463],[106,440]],true),
  E('operatorTraining','people','release',I,T(11,210,'operations','operations',null,.87),['Operator qualification and safety release','작업자 자격·안전 승인'],['Verify qualifications and obtain a safety release.','자격 조건을 확인하고 안전 승인을 받습니다.'],null),
  E('downtimeReview','maint','improve',I,T(12,350,'operations','operations',4,.34),['Maintenance outcome and unresolved constraint','보전 결과·미해결 제약'],['Hand over the corrective action and remaining risk.','보전 조치와 잔여 위험을 인계합니다.'],['Report the recorded closure status and remaining constraints.','기록된 종결 상태와 잔여 제약을 전달합니다.'],[],true)
];

const iconPaths = {
  orders:'M5 4h11l3 3v13H5z M15 4v5h4 M8 12h8 M8 16h6',
  design:'M4 19L19 4l1 16H4z M11 16l5-5v5z M7 15l2 2 M11 11l2 2',
  layers:'M12 4l8 5-8 5-8-5z M4 13l8 5 8-5 M4 16l8 5 8-5',
  cost:'M4 19h16 M6 16v-4 M12 16V8 M18 16V4',
  people:'M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M7 20v-2a5 5 0 0 1 10 0v2 M5 8a2 2 0 0 0 0 4 M19 8a2 2 0 0 1 0 4',
  route:'M5 6h7a3 3 0 1 1 0 6H8a3 3 0 1 0 0 6h10 M15 15l3 3-3 3 M4 5v2',
  fixture:'M4 7h16v5H4z M6 12v7 M18 12v7 M8 17h8 M9 7V4 M15 7V4',
  code:'M9 6l-6 6 6 6 M15 6l6 6-6 6 M13 5l-2 14',
  layout:'M4 5h16v14H4z M11 5v14 M11 12h9',
  shield:'M12 3l7 3v5c0 4-2 7-7 10-5-3-7-6-7-10V6z M9 12l2 2 4-4',
  calendar:'M4 5h16v15H4z M4 9h16 M8 3v4 M16 3v4 M8 13h2 M14 13h2 M8 16h2',
  cart:'M3 5h3l3 10h9l3-7H7 M10 19h.1 M17 19h.1',
  box:'M4 8l8-4 8 4v9l-8 4-8-4z M4 8l8 4 8-4 M12 12v9 M8 6l8 4',
  truck:'M3 6h11v12H3z M14 10h4l3 4v4h-7 M7 20a2 2 0 1 1 0-4 2 2 0 0 1 0 4z M17 20a2 2 0 1 1 0-4 2 2 0 0 1 0 4z',
  machine:'M4 20V5h16v15 M3 20h18 M8 5v3h8V5 M12 8v5 M8 16h8',
  pulse:'M3 13h4l3-6 4 11 3-5h4',
  tool:'M14 6a4 4 0 0 0-5 5l-5 5a2 2 0 0 0 3 3l5-5a4 4 0 0 0 5-5l-3 2-2-2z',
  inspect:'M8 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 14l6 6 M15 5h5 M17 8h3',
  check:'M4 12l5 5L20 6',
  alert:'M4 5h16v11H9l-4 4v-4H4z M8 9h8 M8 12h5'
};

const copy = {
  storyTitle:['From manual planning to autonomous operations','수기 생산관리에서 자율 운영까지'],
  storyLead:['Flowmatic connects production planning, inventory and machines from receiving to delivery.','Flowmatic은 소재 입고부터 납품까지 생산계획과 재고, 설비를 연결합니다.'],
  sMap:['Explore the full map','전체 기능맵 보기'],
  sNode0:['Materials','소재 입고'],sNode1:['Machining','가공'],sNode2:['Inspection','검사'],sNode3:['Packing','출하 준비'],sNode4:['Delivery','고객 인도'],
  sBefore:['Before Flowmatic','도입 전'],sOptimize:['Optimized planning','통합 최적화'],sAutonomy:['Autonomous operation','자율 운영'],
  sPick:['Compare plant operations','도입 전후 비교'],sOutside:['Customer handover','고객 인도'],
  sQuestion:['A request for earlier delivery','고객의 납기 단축 요청'],
  sEffort:['Estimated staff time per order change','주문 변경 1건당 예상 공수'],
  sAssumption:['This scenario takes an L1 factory toward L4 optimization. L5 autonomy applies only to workflows validated on site.','L1 공장에서 L4 통합 최적화를 목표로 합니다. 현장에서 검증한 업무만 L5 자율 운영으로 확장합니다.'],
  sTest:['See the tasks behind this estimate →','건당 공수 산출 근거 →'],
  sHome:['Overview','도입 전후'],sReturn:['← Overview','← 도입 전후'],
  miniCompare:['Compare levels','레벨 비교'], role1:['Manual plan','사람이 계획'],role4:['Human approval','사람이 승인'],role5:['Auto execution','시스템이 실행'],
  sTech:['Compare levels and scope','레벨·적용 범위 비교'],
  sTrack:['Deployment path','도입 경로'],sLock:['Hold configuration fixed','구성 고정'],
  sModeGuide:['Compare labor hours','공수 비교 방식'],
  sHelp:['Deployment example','도입 시나리오'],
  sDesc:['Each stage depends on verified site data and equipment. Factory maturity is assessed on site.','해당 공장의 실제 수준은 데이터와 설비 연동, 운영 결과를 현장에서 확인해 판단합니다.'],

  process:['Process flow','공정 흐름'], originalMap:['Function network','기능 연결망'],
  plantTitle:['From raw material to the customer','소재에서 고객 인도까지'],
  plantHelp:['Follow the product from left to right. Read each column vertically for decisions, instructions and feedback.','왼쪽에서 오른쪽으로 제품을 따라가세요. 각 공정의 위아래에서 담당 부서와 주고받는 정보를 볼 수 있습니다.'],
  plantMobile:['Select a stage to see what moves, who is responsible and what information they use.','공정을 선택하면 실물 이동과 담당 부서별 업무를 함께 볼 수 있습니다.'],
  processStart:['All stages','전체 공정'], edgeIndex:['Handoffs','연결 내역'],
  external:['Outside the model','산정 제외'], allTrace:['All 44 connections','전체 연결 44개'],
  pProduct:['Material flow','실물 흐름'], pMessage:['Information flow','정보 흐름'],
  currentPhase:['Selected stage','선택 공정'], receivingCustomer:['Customer receipt','고객 인수'],
  techCommon:['Production engineering · shared preparation','생산기술 · 공통 준비'],
  timeDetail:['Time per event','건당 시간'],
  fit:['Fit map','맵 맞춤'], fitClose:['Exit view','맞춤 종료'],
  fixedScenario:['Initial integration · estimated annual impact','초기 연동 사례 · 연간 예상 효과'],
  simTitle:['Manufacturing workflow','제조 공정과 부서별 업무'],
  showTimes:['Show time per task','건당 시간 표시'],
  returnMap:['Back to map','맵으로 돌아가기'],
  summary:['By area','영역별'],
  quick:['Selection and time per event','선택 항목과 건당 투입시간'],
  openDetails:['Details','상세 보기'],
  allSix:['All areas','전체 영역'],
  summaryTip:['Select an area to see its five functions and connections.','영역을 누르면 기능 5개와 연결별 시간을 볼 수 있습니다.'],
  arrowTip:['Sample route · automatic / all outgoing links','대표 경로 · 자동 연결 / 전체 발신 연결'],
  byFunction:['Select a function for its connections.','기능을 누르면 연결별 시간이 표시됩니다.'],
  tapArrows:['Select an arrow to compare times.','화살표를 눌러 시간을 비교하세요.'],
  changeTime:['Time per event','건당 투입시간'],
  currentInputs:['Edited inputs','입력값 수정됨'],
  showMap:['Full map','전체 맵'],
  byLevel:['Level & scope','레벨·구성 설명'],
  reducedLabor:['Total labor hours saved','총 인력공수 절감률'],
  moreTime:['Time per task · minutes','건당 시간 · 분'],
  groupFlow:['Flows','연결'],
  sampleLink:['Example connection','대표 연결'],
  outgoing:['automated outgoing links','자동화된 발신 연결'],
  skip:['Skip to the map','기능 맵으로 이동'], navMap:['Function map','기능맵'], navImpact:['Operating impact','운영 효과'], navPilot:['Pilot scope','파일럿 범위'],
  pageTitle:['Manufacturing Function Map','제조업 기능맵'],
  intro:['A factory turns raw material into finished goods and delivers them to the customer. Follow the product and the teams behind each step.','공장은 소재를 완제품으로 바꾸고 고객에게 전달합니다. 제품을 따라가며 각 부서가 어떤 정보를 주고받는지 확인하세요.'],
  beforePlan:['Manual planning and stock checks','생산계획·재고를 수기로 관리'],
  afterPlan:['Flowmatic links plans, stock and machines','Flowmatic으로 생산계획·재고·설비 연동'],
  navExample:['Savings example','절감 예시'],resetPhase:['All stages ×','전체 공정 ×'],
  plainBefore:['A planner sets the schedule','담당자가 직접 계획 수립'],
  plainL4:['Flowmatic proposes a plan for approval','Flowmatic이 제안하고 담당자가 승인'],
  plainL5:['The system acts within agreed limits','승인 범위 안에서 자동 실행'],
  costContext:['Illustrative annual model for 12 CNCs, two shifts and 250 days. Labor costs, experience requirements and team assignments require site validation.','CNC 12대, 2교대, 연 250일을 가정한 추정치입니다. 실제 인건비와 필요 경력, 업무 통합 범위는 현장에서 검증해야 합니다.'],
  mapContact:['Pilot inquiry ↗','파일럿 문의 ↗'],
  submissionScope:['Modeled mixed-production factory · 12 CNCs · two shifts · 250 production days per year','다품종 가공 시나리오 · CNC 12대 · 2교대 · 연 250일'],
  submissionOpenMap:['Show this example on the map ↑','이 사례를 기능맵에 적용 ↑'],
  submissionLabor:['Total labor hours saved','총 인력공수 절감'],
  submissionExperience:['Experience for routine work','정형 업무 필요 경력'],
  submissionExperienceValue:['5 → 2 years','5년 → 2년'],
  submissionExperienceDelta:['60% lower requirement','필요 경력 60% 저감'],
  submissionLaborCost:['Total labor cost reduction','총 인건비 절감'],
  submissionHoursEffect:['60.0 pp','60.0%p'],
  submissionRateEffect:['4.4 pp','4.4%p'],
  submissionFewerHours:['from fewer labor hours','공수 절감 효과'],
  submissionLowerRate:['from the lower rate on remaining hours','잔여 공수의 직급 단가 효과'],
  submissionRemainingCost:['of baseline labor cost remains','기준 대비 잔여 인건비'],
  submissionCalculation:['Calculation and assumptions','산출 근거와 가정'],
  submissionHoursBasis:['Labor hours','공수 기준'],
  submissionHoursText:['The modeled annual workload falls from about 12,521 to 5,014 hours. This cost calculation rounds the labor reduction to 60.0%, leaving 40.0% of baseline hours.','모델상 연간 공수는 약 12,521시간에서 5,014시간으로 줄어듭니다. 인건비 계산에 공수 절감률을 60.0%로 반올림해 적용하면 기준 공수의 40.0%가 남습니다.'],
  submissionPayBasis:['Experience and hourly pay','경력과 시간당 단가'],
  submissionPayText:['The routine-work experience target drops from 5 to 2 years. The pay example uses an entry index of 81.8% and a five-year index of 100%. Straight-line interpolation sets the two-year index at 89.1%, a 10.9% lower hourly labor rate at the same paid hours.','정형 업무의 독립 수행에 필요한 경력은 5년에서 2년으로 가정합니다. 급여 지수는 신입 81.8%, 5년 차 100%입니다. 선형 보간한 2년 차 지수는 89.1%로, 동일 유급시간 기준 시간당 인건비가 10.9% 낮아집니다.'],
  submissionCostBasis:['Cost calculation','인건비 계산'],
  submissionCostText:['Apply the modeled rate to all remaining hours. The rate effect is 40.0% × 10.9% ≈ 4.4 percentage points. Post-deployment cost is 40.0% × 89.1% ≈ 35.6% of baseline, so 100% − 35.6% = 64.4%.','잔여 공수 전체에 가정한 단가를 적용합니다. 직급 단가 효과는 40.0% × 10.9% ≈ 4.4%p입니다. 도입 후 인건비는 40.0% × 89.1% ≈ 기존 대비 35.6%이며, 총 절감률은 100% − 35.6% = 64.4%입니다.'],
  submissionValidation:['This estimate uses the map’s default mixed-production inputs at Level 1 and the integrated full configuration at Level 3. It assumes validated live data and compatible planning, inventory and cell automation. Site validation is planned. Qualified staff own engineering, quality and safety approvals.','맵의 다품종 기본값에서 도입 전 L1 공장과 Flowmatic Full로 생산을 연동한 L3 공장을 비교한 추정치입니다. 검증된 실시간 데이터와 계획·재고·가공셀 자동화 연동을 전제로 합니다. 현장 검증은 별도 진행하며 생산기술·품질·안전 승인은 자격과 권한을 가진 담당자가 맡습니다.'],
  levels:['Smart factory maturity','스마트공장 성숙도'], basis:['Levels ↗','근거 ↗'], configuration:['Flowmatic scope','Flowmatic 적용 범위'],
  factoryMaturity:['Factory automation','공장 자동화 수준'], maturityIntro:['Estimated labor savings','예상 공수 절감률'], prevLong:['vs. previous level','직전 레벨 대비'], prevShort:['vs. prior','직전 대비'], vL1:['vs. L1','L1 대비'],
  productionCase:['Production scenario','생산 시나리오'], flowMap:['Factory flow map','제조 기능과 흐름'],
  mapInstruction:['Select a function or an arrow to compare the time per event.','원이나 화살표를 누르면 건당 투입시간을 비교할 수 있습니다.'],
  feedback:['Supporting flows','보조 연결'], sort:['Sort rows','정렬'], top:['Back to top ↑','맨 위로 ↑'],
  impactTitle:['Where the hours go','남은 업무는 어디로 가는가'],
  impactIntro:['Routine work shrinks. Remaining decisions can move to the teams that own the outcome.','반복 업무가 줄면 남은 판단과 예외 대응을 실제 결과를 책임지는 팀이 맡을 수 있습니다.'],
  editAssumptions:['Model assumptions ↓','모델 가정 ↓'], progression:['Five levels, one workload','같은 물량에서 레벨별 비교'],
  
  equipmentTitle:['Equipment efficiency','설비 효율'], equipmentHint:['Scenario OEE at the same planned production time and ideal rate.','계획 가동시간과 이상 생산속도를 고정해 산정한 시나리오 OEE.'],
  sensitivityTitle:['Test three operating conditions','세 가지 생산 조건 비교'],
  sensitivityHint:['Each condition has its own Level 1 baseline. Select a card to run it on the map.','각 생산 조건의 레벨 1이 비교 기준입니다. 카드를 누르면 시나리오가 맵에 적용됩니다.'],
  pilotTitle:['Digital twin pilot','디지털트윈 파일럿'],
  pilotIntro:['Comparison of output and delivery dates with one fewer active machining cell on a shared CNC line.','공용 CNC 라인에서 가공 셀을 한 개 줄였을 때의 생산량과 납기 충족 여부를 비교합니다.'],
  methodTitle:['Definitions and assumptions','기준과 계산 가정'], assumptionsTitle:['Edit the operating assumptions','운영 가정 수정'],
  nFunctions:['functions','개 기능'], nFlows:['flows','개 연결'], allAreas:['All areas','전체 영역'],
  map:['Diagram','다이어그램'], time:['Time ledger','공수 내역'], flows:['Connections','연결'], functions:['Functions','기능'], appear:['Map order','맵 순서'], benefit:['Most hours saved','절감 공수 순'],
  allFlows:['All flows','전체 흐름'], info:['Information','정보'], material:['Material','자재'], automatic:['Automatic','자동'], manual:['Manual','수동'], overlayNew:['Added automation','추가 자동화'],
  level:['Level','레벨'], term:['Technology example','적용 기술 예시'], changed:['New automated handoffs','새로 자동화된 연결'], connection:['Connection','연결'],
  noneNew:['This configuration adds no newly automated handoffs at this level.','이 레벨에서는 새로 자동화되는 연결이 없습니다.'],
  plus:['Change vs. existing systems at this level','같은 레벨의 기존 공장 대비 효과'], delta:['Change from the prior level','직전 레벨에서 달라진 흐름'],
  role:['Receiving or accountable team','인수·책임 팀'], routineRole:['Modeled team at Level 1','레벨 1 업무 조직'],
  currentReceipt:['Applies after inputs are mapped and required releases are completed.','필요한 입력 매핑과 승인 후 적용되는 시나리오입니다.'],
  apply:['Apply inputs','입력 적용'],
  edits:['Edit event assumptions','건당 시간·횟수 수정'], baseMin:['Level 1 minutes / event','레벨 1 분/건'], annualRuns:['Annual events in mixed case','다품종 기준 연간 건수'],
  caseEvents:['Annual events in this case','현재 조건의 연간 건수'], savedTime:['Annual hours recovered','연간 확보 공수'], close:['Clear selection','선택 해제'],
  eventTime:['Human time / event','사람 투입 분/건'], annualHours:['Manual hours / year','사람 투입시간/년'],
  autoLinks:['Automated connections','자동화 연결'], laborSaved:['Estimated labor hours recovered','예상 확보 공수'], perPerson:['Workload per person','1인 처리능력'], equipmentOEE:['Equipment OEE','설비종합효율 OEE'],
  comparedL1:['vs. pre-deployment (L1)','도입 전(L1) 대비'], modeled:['Modeled','시나리오'], nonClaims:['Illustrative scenario · fixed work mix','예시 시나리오 · 동일 업무 구성'], remaining:['Remaining','잔여'], ftEquivalent:['FTE equivalent','인력 환산'],
  currently:['Current','현재'], selected:['Selected','선택'], previous:['Prior level','직전 레벨'], differences:['Flowmatic change','Flowmatic 변화'],
  hours:['h','시간'], hoursYear:['h/yr','시간/년'], mins:['min','분'], minutesSaved:['saved / event','절감/건'], occasions:['events/yr','건/년'],
  coreWork:['Remaining work and receiving team','잔여 업무와 인수 팀'], desk:['Dedicated work at Level 1','레벨 1 전담 업무'], workSaved:['Hours recovered and retained','확보·잔여 공수'], residual:['Residual scope','잔여 업무'],
  reassignYes:['Fits allocated team capacity','인수 팀의 배정 여력 내'], reassignNo:['Needs dedicated coverage or more capacity','전담 운영 또는 인수 여력 보강'], reserveRule:['Capacity test uses the total residual hours from all four desks against each receiving team’s allocated reserve. Validate peak load, shift coverage and authority before changing staffing.','네 전담 업무의 잔여 공수를 인수 팀별로 합산해 배정 여력과 대조합니다. 실제 인력 운영을 변경하기 전에 피크 부하·교대 커버리지·권한을 검증해야 합니다.'],
  play:['Play levels 1–5','레벨 1~5 재생'], pause:['Pause','정지'],
  avail:['Availability','가동률'], performance:['Performance','성능가동률'], yield:['Quality rate','양품률'], equipmentPools:['Recovered loss pools','회복하는 설비 손실'],
  wait:['Setup and coordination stops','셋업·조율 대기'], feed:['Material starvation and handling stops','자재 결품·취급 정지'], speed:['Cycle and bottleneck speed loss','사이클·병목 속도 손실'], scrap:['First-pass quality loss','초도 양품률 손실'],
  to:['to','→'], unitsFTE:['Productive hours / FTE-year','1인 연간 실투입 가능시간'], capacityHeader:['Receiving team reserve (hours/year)','인수 팀별 배정 여력(시간/년)'], reset:['Reset scenario inputs','입력값 초기화'],
  replayTitle:['Replay sample workflows','업무 흐름 시나리오 테스트'],
  replayHint:['Compare active human minutes for the same sequence of events, excluding machine run time.','같은 업무 순서를 처리할 때 사람이 투입한 시간만 비교합니다. 기계 가공시간은 별도입니다.'],
  coverage:['desks fit shared coverage','개 전담 업무를 인수 여력 내 흡수'],
  standard:['Existing plant at this level','같은 수준의 기존 공장'], 
  hoursAverted:['hours recovered','시간 확보'], noRows:['No flows match the current filters.','현재 필터에 해당하는 흐름이 없습니다.'],
  supportNote:['The overview shows the main paths. Supporting flows include replenishment feedback, approved NC release, finished-goods stock updates and escalation. All are included in the time model.','기본 화면은 주요 경로를 표시합니다. 보조 흐름에는 재계획 피드백, 승인 NC 배포, 완제품 재고 갱신, 예외 등록 등이 있으며 공수 계산에는 모두 포함됩니다.']
};

const pilotCards = [
  {title:['Decision and comparable inputs','의사결정과 비교 입력'], body:['Compare dedicated cells with one shared layout. Use the same neutral part family, order mix, shift calendar, changeover assumptions and floor envelope. Define STEP geometry and tolerances in mm, cycle times in seconds, lot sizes, stations, work rules and buffer limits.','전용 셀 구성과 공용 셀 배치를 비교합니다. 같은 비식별 품목군, 주문 구성, 교대 캘린더, 전환 가정, 공장 외곽을 적용합니다. STEP 형상·공차(mm), CT(초), LOT 크기, 설비, 작업 규칙과 버퍼 용량을 입력으로 정의합니다.']},
  {title:['Interfaces and simulation scope','인터페이스와 시뮬레이션 범위'], body:['Exchange approved routing, NC revision, station and I/O state, inventory events and throughput logs. Evaluate an OpenUSD scene for geometry and transforms, and Isaac Sim for robot reach, transfer and sensor cases. Check units, axes, collision geometry and signal parity before comparing layouts.','확정 공정표·NC 리비전·설비 및 I/O 상태·재고 이벤트·실적 로그를 교환합니다. 형상·좌표 변환은 OpenUSD 장면으로, 로봇 도달·이송·센서 사례는 Isaac Sim으로 검토합니다. 단위·축·충돌 형상·신호 일치부터 확인합니다.']},
  {title:['Success measures','판정 지표'], body:['Check geometry and CT accuracy first. Compare engineering preparation hours separately. In a site pilot measure good parts per hour, OEE, missed due dates, queue or idle minutes, and manual hours by task against matched baseline shifts.','먼저 형상과 CT의 정확도를 확인하고 설계 준비 시간을 별도로 비교합니다. 현장 파일럿에서는 조건을 맞춘 기준 교대와 비교해 시간당 양품, OEE, 납기 미준수, 대기·유휴시간, 업무별 사람 투입시간을 측정합니다.']}
];

const proofCards = [
  {title:['Process and layout','공정·배치'], text:['In one test workspace, 10 layout alternatives were reviewed and 6 passed schedule and vehicle checks.','시험 작업장의 배치 대안 10개 중 6개가 일정·운반차량 검증을 통과했습니다.']},
  {title:['Measurement to NC draft','측정에서 NC 초안으로'], text:['The V30 test created a correction candidate and checked a separate NC approval path.','V30 시험에서 보정 후보를 생성하고 별도 NC 승인 경로를 확인했습니다.']},
  {title:['Virtual cell and AMR','가상 셀·AMR'], text:['A modeled cell completed 100 cycles. Loopback tests exercised abnormal CNC/PLC signals and duplicate AMR instructions.','모델 셀이 100사이클을 완료했습니다. 루프백에서 CNC·PLC 이상 신호와 AMR 중복 지시를 시험했습니다.']}
];

const methodCopy = [
  ['Deployment path. L1 describes the plant before adoption. The example gradually connects planning, inventory and equipment. L4 is a target for integrated decisions. L5 is a goal for autonomous control of validated workflows within approved limits. An individual implementation requires on-site assessment.', '도입 경로. L1 공장에서 시작해 생산계획·재고·설비를 차례로 연결합니다. L4는 대안을 비교하는 통합 최적화가 목표입니다. L5에서는 검증한 업무에 한해 승인 범위 내에서 자율 운전을 목표로 합니다. 실제 공장 수준은 현장 평가가 필요합니다.'],
  ['Order change. The example totals staff minutes for eight tasks and handoffs for the selected production scenario. The annual labor and cost example separately compares manual planning at L1 with connected production at L3 using the default mixed-model workload.','주문 변경 사례. 선택한 생산 조건에서 수주·재고 변경 1건에 필요한 업무와 인계 8개에 사람이 투입하는 시간을 합산합니다. 초기 연동 사례의 연간 공수와 인건비는 다품종 가공 기본 조건에서 수기로 관리하는 공장(L1)과 생산을 연동한 공장(L3)을 비교합니다.'],
  ['Comparison bases. L1–L5 describe the factory’s automation capabilities. Existing systems denotes the factory without Flowmatic. Software and Full show how far Flowmatic is integrated. The selected level determines which functions can run. Each pairing models a possible deployment.','비교 기준. L1~L5는 공장의 자동화 수준입니다. ‘기존 시스템’은 Flowmatic을 도입하지 않은 공장이고, Software와 Full은 Flowmatic의 적용 범위를 뜻합니다. 선택한 수준에 따라 연동 가능한 업무가 달라집니다. 각 조합은 시뮬레이션을 위한 가정이며 제품 인증 등급과는 별개입니다.'],
  ['Labor savings. Savings (%) = (base hours − current hours) ÷ base hours × 100. The bases are the previous step in the selected comparison, the original L1 plant for total savings, and the same level without Flowmatic for extra savings. Each rate has its own denominator. Do not add the rates.','공수 절감률. 절감률은 (기준 공수 − 현재 공수) ÷ 기준 공수 × 100입니다. 직전 대비는 선택한 비교 방식에서 한 단계 전의 공장, L1 대비는 Flowmatic을 도입하지 않은 L1 공장, 추가 절감률은 같은 레벨의 미도입 공장이 기준입니다. 기준 공수가 다르므로 비율을 합산하지 않습니다.'],
  ['Maturity. The Korean Smart Factory Level Assessment supplies the Level 1–5 labels. ISA-95 informs the ERP, MES/MOM and control interfaces. This map assigns illustrative automation thresholds per handoff. Actual vendor deployments can span several levels.','성숙도. 국내 스마트공장 수준확인의 레벨 1~5를 적용했습니다. ERP·MES/MOM·설비제어 인터페이스는 ISA-95를 참고했습니다. 각 연결의 자동화 시점은 예시이며, 같은 제품이라도 구축 범위에 따라 수준이 달라집니다.'],
  ['Timing. Functions are the work itself; connections are transfer-only actions such as copying a file, confirming a handoff or carrying a lot. Each has a Level 1 time and an annual event count. The model applies digital-assistance and automation factors plus a residual exception share. Blue is an automatic routine path after its setup or release; exceptions can still require people.','시간. 노드는 실제 업무, 연결은 파일 복사·전달 확인·LOT 운반 같은 인계 작업입니다. 각각 레벨 1 건당 시간과 연간 건수를 두고 디지털 보조·자동화 계수와 예외 잔여분을 적용합니다. 파란색은 설정·승인 이후의 정형 자동 경로이며 예외에는 사람이 개입할 수 있습니다.'],
  ['Productivity. Annual task hours = minutes × annual events ÷ 60. Workload per person = Level 1 reference hours ÷ current hours for the same task mix. FTE is a capacity equivalent based on an editable productive-year assumption. Flowmatic uplift is calculated against the reference factory at the same maturity.','생산성. 연간 업무시간 = 건당 분 × 연간 건수 ÷ 60. 1인 처리능력 배수는 동일 업무 구성의 레벨 1 일반 공장 공수를 현재 공수로 나눕니다. FTE는 수정 가능한 1인 연간 공수 기준의 환산치입니다. Flowmatic 순효과는 같은 레벨의 미도입 공장과 비교해 산출합니다.'],
  ['Equipment. OEE = availability × performance × first-pass quality. The model recovers distinct slices of wait, feed, speed and scrap losses. These pools are estimated independently from office or operator labor, with no automatic conversion of labor savings to equipment gains.','설비. OEE = 가동률 × 성능가동률 × 초도 양품률. 셋업 대기·자재 공급 정지·속도 손실·폐각 중 회복 가능한 부분을 합산합니다. 설비 손실 풀은 인력 공수와 독립적으로 가정합니다.'],
  ['Evidence. Estimates use synthetic workloads for a representative machining plant. Flowmatic V30 acceptance covers software and virtual tests described above. Verify the labor and OEE estimates in a site pilot.','근거. 대표 가공공장의 합성 업무량으로 효과를 추정했습니다. Flowmatic V30의 확인 범위는 위에 표시한 소프트웨어·가상 시험입니다. 인력과 OEE 효과는 현장 파일럿에서 검증할 항목입니다.']
];

const sources = [
  {label:['Korean Smart Factory assessment · levels','국내 스마트공장 수준확인 · 등급표'], url:'https://shiheungcci.korcham.net/file/dext5uploaddata/2021/2021%20%EC%8A%A4%EB%A7%88%ED%8A%B8%EA%B3%B5%EC%9E%A5%20%EC%88%98%EC%A4%80%ED%99%95%EC%9D%B8%20%EC%A7%80%EC%9B%90%20%EC%82%AC%EC%97%85%20%EC%95%88%EB%82%B4%EB%AC%B8.pdf#page=4'},
  {label:['MSS 2026 assessment notice','중기부 2026 수준확인 공고'], url:'https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1065126&cbIdx=310&parentSeq=1065126'},
  {label:['ISA-95 system boundaries','ISA-95 시스템 계층'], url:'https://www.isa.org/standards/isa-95-series-of-standards'},
  {label:['NVIDIA Omniverse developer resources','NVIDIA Omniverse 개발자 자료'], url:'https://developer.nvidia.com/omniverse'},
  {label:['NVIDIA Isaac Sim documentation','NVIDIA Isaac Sim 문서'], url:'https://docs.isaacsim.omniverse.nvidia.com/latest/'}
];

const defaultReserve = {engineering:570, operations:620, supply:700, quality:380, business:150};
const state = {
  lang:'en', level:4, mode:'full', guided:true, savedInputs:null, case:'mixed', domain:null, filter:'all',
  supporting:false, view:'process', phase:null, compactMap:false, area:null, areaNode:null, times:false, timeTab:'flows', sort:'map', selection:null,
  annualFte:1600, reserve:{...defaultReserve}, overrides:{}
};
try {
  const userLang=localStorage.getItem('flowmatic-map-language');
  if (userLang==='ko'||(!userLang&&typeof navigator!=='undefined'&&navigator.language?.startsWith('ko'))) state.lang='ko';
} catch {}

const mapEntry = new URLSearchParams(location.search);
if (['en','ko'].includes(mapEntry.get('lang'))) state.lang=mapEntry.get('lang');
const nodeById = Object.fromEntries(nodes.map(n => [n.id,n]));
const edgeById = Object.fromEntries(edges.map(e => [e.id,e]));
const items = [...nodes,...edges];
const clamp = (x,min,max) => Math.max(min,Math.min(x,max));
const keyOf = item => (item.from ? 'edge:' : 'node:') + item.id;

function hasAuto(item, level, mode) {
  const task = item.task;
  const occursInReference = task.grade !== null && level >= task.grade;
  const hasProduct = task.upgrade === 'software' && mode !== 'reference'
    || task.upgrade === 'full' && mode === 'full';
  return occursInReference || (hasProduct && level >= task.ready);
}

function inputsFor(item) {
  const {minutes,annual} = item.task;
  return {...{minutes,annual},...state.overrides[keyOf(item)]};
}

function workFor(item, level, mode, caseId) {
  const {task} = item;
  const {minutes,annual} = inputsFor(item);
  const scenario = cases[caseId];
  const count = Math.round(annual * (scenario.mix[task.role] ?? 1));
  const floor = Math.min(.99,task.floor * (.75 + .25 * scenario.exception));
  const tooling = [0,0,.04,.09,.17,.24][level];
  let controllable = 1 - tooling;
  const auto = hasAuto(item,level,mode);
  if (auto) {
    const levelTail = [.0,.24,.20,.17,.14,.11][level];
    const productLayer = task.upgrade === 'software' && mode !== 'reference'
      || task.upgrade === 'full' && mode === 'full';
    const tighterTail = productLayer ? .68 : 1;
    controllable = Math.min(controllable,levelTail * tighterTail * scenario.exception);
  } else if (mode !== 'reference' && task.upgrade === 'assist') {
    controllable *= .52;
  }
  const touch = minutes * (floor + (1 - floor) * controllable);
  return {count,minutes:touch,hours:count*touch/60,auto};
}

const lossCapture = {
  wait:[0,0,.08,.27,.55,.78],
  feed:[0,0,.04,.20,.52,.80],
  speed:[0,0,.09,.26,.58,.80],
  scrap:[0,0,.08,.24,.51,.75]
};
const softwareCapture = {wait:.24,feed:.02,speed:.30,scrap:.24};
const fullCapture = {wait:.38,feed:.67,speed:.23,scrap:.19};

function equipmentFor(level, mode, caseId) {
  const input = cases[caseId].equipment;
  const softwareReadiness = [0,.74,.88,1,1,1][level];
  const fullReadiness = {
    wait:[0,0,.58,1,1,1],
    feed:[0,0,0,1,1,1],
    speed:[0,0,.15,1,1,1],
    scrap:[0,0,.18,1,1,1]
  };
  const recovered = {};
  for (const pool of Object.keys(lossCapture)) {
    let remainingShare = 1 - lossCapture[pool][level];
    if (mode !== 'reference') remainingShare *= 1 - softwareCapture[pool] * softwareReadiness;
    if (mode === 'full') remainingShare *= 1 - fullCapture[pool] * fullReadiness[pool][level];
    recovered[pool] = input[pool] * (1 - remainingShare);
  }
  const availability = Math.min(100,input.availability + recovered.wait + recovered.feed);
  const performance = Math.min(100,input.performance + recovered.speed);
  const quality = Math.min(100,input.quality + recovered.scrap);
  return {availability,performance,quality,oee:availability*performance*quality/10000,recovered};
}

function modelFor(level, mode, caseId) {
  const perItem = Object.fromEntries(items.map(item => [keyOf(item),workFor(item,level,mode,caseId)]));
  const hours = Object.values(perItem).reduce((sum,result) => sum + result.hours,0);
  const count = edges.filter(e => perItem[keyOf(e)].auto).length;
  return {perItem,hours,count,equipment:equipmentFor(level,mode,caseId)};
}

function staffingFor(baseline, active) {
  const reservesNeeded = Object.fromEntries(Object.keys(teams).map(id => [id,0]));
  const desksData = Object.fromEntries(Object.keys(desks).map(id => [id,{base:0,current:0,receivers:{}}]));
  for (const item of items) {
    const desk = desksData[item.task.role];
    if (!desk) continue;
    const current = active.perItem[keyOf(item)].hours;
    const base = baseline.perItem[keyOf(item)].hours;
    const recipient = item.task.to;
    desk.current += current;
    desk.base += base;
    desk.receivers[recipient] = (desk.receivers[recipient] ?? 0) + current;
    reservesNeeded[recipient] += current;
  }
  for (const desk of Object.values(desksData)) {
    desk.fits = desk.current > 0 && Object.keys(desk.receivers).every(team => reservesNeeded[team] <= state.reserve[team]);
  }
  return {desksData,reservesNeeded};
}

function compare(level=state.level, mode=state.mode, caseId=state.case) {
  const baseline = modelFor(1,'reference',caseId);
  const reference = level === 1 ? baseline : modelFor(level,'reference',caseId);
  const active = mode === 'reference' ? reference : modelFor(level,mode,caseId);
  const hoursSaved = Math.max(0,baseline.hours - active.hours);
  const workload = active.hours > 0 ? baseline.hours / active.hours : null;
  return {baseline,reference,active,hoursSaved,workload};
}

function replayFor(sequence,model) {
  return sequence.reduce((minutes,[key,count]) => minutes + model.perItem[key].minutes * count,0);
}

const $ = id => document.getElementById(id);
const tr = pair => pair[state.lang === 'ko' ? 1 : 0];
const c = key => tr(copy[key]);
const num = (value,digits=0) => new Intl.NumberFormat(state.lang === 'ko' ? 'ko-KR' : 'en-US',{
  maximumFractionDigits:digits,minimumFractionDigits:digits
}).format(value);
const decimal = (value,digits=1) => num(value,digits);
const pp = value => (value >= 0 ? '+' : '−') + decimal(Math.abs(value)) + ' pp';
const h = (value,digits=0) => num(value,digits) + ' ' + c('hours');
const m = value => decimal(value) + ' ' + c('mins');
const pct = value => decimal(value) + '%';
const xValue = value => value === null ? '—' : decimal(value,2) + '×';
const plainName = node => tr(node.name).replaceAll('|',' ');
const linkName = edge => plainName(nodeById[edge.from]) + ' → ' + plainName(nodeById[edge.to]);
const nameFor = item => item.from ? linkName(item) : plainName(item);
const escapeHtml = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon = (name,klass='') =>
  '<svg class="' + klass + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + iconPaths[name] + '"/></svg>';
const pressButton = (label,key,value,pressed,klass='') =>
  '<button type="button" class="' + klass + '" data-' + key + '="' + value + '" aria-pressed="' + pressed + '">' + label + '</button>';
const typeName = edge => c(edge.type === I ? 'info' : 'material');
const hoursPerYear = value => num(value) + ' ' + c('hoursYear');
const option = (key,label) => '<option value="' + key + '">' + label + '</option>';

function levelLabel(level) {
  return c('level') + ' ' + level;
}

function labelNode(n) {
  const breakNames = state.lang === 'ko' ? {
    layout:['배치','시뮬레이션'], exceptions:['예외·변경','승인'], offset:['NC 보정','초안'],
    scada:['SCADA','신호'],raw:['원자재','재고'],fg:['완제품','재고'],improve:['재계획','개선']
  } : {offset:['NC correction','draft']};
  if (state.lang === 'en' && n.id === 'offset' && state.times) return ['NC','correction','draft'];
  return breakNames[n.id] || tr(n.name).split('|');
}

function visibleArea(item) {
  if (state.domain === null) return true;
  if (!item.from) return item.c === state.domain;
  return nodeById[item.from].c === state.domain || nodeById[item.to].c === state.domain;
}

function visibleType(edge) {
  return state.filter === 'all' || edge.type === state.filter;
}

function selectedItem() {
  const s = state.selection;
  return s ? (s.kind === 'node' ? nodeById[s.id] : edgeById[s.id]) : null;
}

function setupCopies() {
  document.documentElement.lang = state.lang;
  document.title = 'Flowmatic Factory OS | ' + c('pageTitle');
  const home='/' + (mapEntry.get('from')==='ar' ? 'ar' : state.lang) + '/';
  $('order-home').href=home+'#workflow';
  $('order-home').setAttribute('aria-label',tr(['Return to the order workflow','주문 업무 흐름으로 돌아가기']));
  const back=$('order-back');
  back.href=home+'#workflow';
  const fromArabic=mapEntry.get('from')==='ar';
  back.lang=fromArabic?'ar':state.lang;
  back.dir=fromArabic?'rtl':'ltr';
  back.textContent=fromArabic?'→ العودة إلى سير الطلب بالعربية':tr(['← Back to the order workflow','← 주문 업무 흐름으로 돌아가기']);
  $('map-contact').href=home+'#contact';
  const brand=state.lang==='ko'?'flowmatic-ci-ko-horizontal.png':'flowmatic-ci-global-reverse.svg';
  const brandPath='/assets/branding/canonical/'+brand;
  if ($('map-ci').getAttribute('src')!==brandPath) $('map-ci').setAttribute('src',brandPath);
  document.querySelectorAll('[data-copy]').forEach(el => { el.textContent = c(el.dataset.copy); });
  $('language').textContent = state.lang === 'en' ? '한국어' : 'English';
  $('language').setAttribute('aria-label',state.lang === 'en' ? '한국어로 보기' : 'View in English');
  $('top-nav').setAttribute('aria-label',tr(['Page sections','페이지 메뉴']));
  $('levels').setAttribute('aria-label',c('levels'));
  $('domains').setAttribute('aria-label',tr(['Filter by function area','기능 영역 필터']));
  $('views').setAttribute('aria-label',tr(['View mode','보기 방식']));
  $('time-tabs').setAttribute('aria-label',c('time'));
  $('flow-filter').setAttribute('aria-label',c('allFlows'));
  $('viewport').setAttribute('aria-label',c('flowMap'));
  $('diagram-title').textContent = c('pageTitle');
  $('intro-count').innerHTML = '<span><strong>' + nodes.length + '</strong>' + c('nFunctions') +
    '</span><span><strong>' + edges.length + '</strong>' + c('nFlows') + '</span>';
}

// Level sets the plant's existing capabilities. Scope layers Flowmatic onto that plant.
const stageGuide = [null,
  {read:['People record production and pass on instructions.','작업자가 생산 실적을 기록하고 작업지시를 전달합니다.']},
  {read:['Machines report their status. People decide how to respond.','설비가 가동 상태를 보내고 사람이 조치를 결정합니다.']},
  {read:['MES sends work orders to machines and tracks each lot.','MES가 작업을 지시하고 LOT별 실적을 추적합니다.']},
  {read:['Planners compare schedules and material routes before approval.','생산계획과 자재 이동을 함께 최적화하고 담당자가 변경을 승인합니다.']},
  {read:['The plant replans within approved limits. People handle exceptions.','시스템이 승인 범위 안에서 계획을 바꾸고 예외는 사람이 처리합니다.']}
];
const scopeGuide = {
  reference:{
    caption:['Existing systems only, without Flowmatic','Flowmatic 없이 기존 시스템만 사용'],
    brief:['Existing systems only','기존 시스템만 사용']
  },
  software:{
    caption:['Process design, monitoring and NC drafts','공정 설계·생산 모니터링·NC 보정 초안'],
    brief:['Design and monitoring','설계·모니터링 지원']
  },
  full:{
    caption:['Software plus planning, inventory and robotics','소프트웨어에 계획·재고·로봇 이송 연동'],
    brief:['Planning, inventory and robotics','계획·재고·로봇 연동']
  }
};
function scopeNote(level,n){
  if(state.guided && level===1)return tr([
    'The starting point is the existing L1 plant. Choose a configuration to compare alternatives at L1.',
    '도입 경로의 출발점은 L1 기존 공장입니다. 같은 L1에서 도입 효과를 비교하려면 위에서 구성을 선택하세요.'
  ]);
  if(level===1)return tr([
    'At L1, Software and Full give the same result. This model adds planning and inventory links at L2 and robotic transfers at L3.',
    'L1에서는 Software와 Full의 효과가 같습니다. 이 모델은 L2부터 계획·재고 연동을, L3부터 로봇 이송을 반영합니다.'
  ]);
  if(level===2)return tr([
    'At L2, Full connects planning and stock records. Robotic transfers enter the model at L3.',
    'L2에서 Full은 생산계획과 재고 정보를 연동합니다. 로봇 이송은 L3부터 반영합니다.'
  ]);
  if(level===5)return tr([
    'All three automate '+n+' of '+edges.length+' handoffs at L5. The other '+(edges.length-n)+' require human approval. Savings come from less review and coordination time.',
    'L5에서는 세 구성 모두 '+edges.length+'개 연결 중 '+n+'개를 자동화합니다. 나머지 '+(edges.length-n)+'개는 사람이 승인하며, 구성별로 확인·조율에 드는 시간이 달라집니다.'
  ]);
  return tr([
    'Full assumes verified links to the machines and robots. People still approve engineering changes, quality exceptions and safety checks.',
    'Full은 설비·로봇 연동을 검증한 조건입니다. 기술 변경과 품질 예외, 안전 승인은 담당자가 맡습니다.'
  ]);
}
const smallComments=[null,
  ['Staff log output|and stock levels.','생산량과 재고를|사람이 기록합니다.'],
  ['Operators act on|live machine data.','설비 상태를 보고|사람이 조치합니다.'],
  ['MES issues orders|and tracks lots.','MES가 지시하고|LOT를 추적합니다.'],
  ['Teams optimize|schedules and flow.','생산계획과 물류를|함께 최적화합니다.'],
  ['Systems replan|within set limits.','생산계획을|자동 조정합니다.']
];
const milestoneComments=[null,
  ['People record output and pass on stock counts.','생산량과 재고를 작업자가 직접 기록합니다.'],
  ['Machines report live status. Operators decide what to do.','설비가 가동 상태를 보내면 작업자가 조치합니다.'],
  ['MES sends work orders to machines and tracks each lot.','MES가 작업을 지시하고 LOT별 실적을 추적합니다.'],
  ['Teams compare schedules and material routes before approval.','생산 일정과 물류 경로를 함께 최적화합니다.'],
  ['The plant replans within limits. People handle exceptions.','승인 범위 안에서 생산계획을 자동 조정합니다.']
];
// Labor reductions use unrounded hours. The original L1 plant never changes with the selected mode.
function laborRate(base,active){
  if(!base || base.hours<=0) return '—';
  return pct(100*(base.hours-active.hours)/base.hours);
}
function levelComparisons(model) {
  let previous=null;
  return levels.slice(1).map((_,index)=>{
    const level=index+1;
    const data=level===state.level?model:compare(level,atLevel(level),state.case);
    const result={level,active:data.active,reference:data.reference,hoursSaved:data.hoursSaved,workload:data.workload,
      prior:laborRate(previous,data.active),cumulative:laborRate(model.baseline,data.active),
      change:previous?pp(data.active.equipment.oee-previous.equipment.oee):'—'};
    previous=data.active;
    return result;
  });
}
function levelTile(row) {
  const i=row.level, sentence=tr(milestoneComments[i]);
  const label='L'+i+' · '+tr(levels[i].name)+' · '+sentence;
  const prior=i===1?tr(['No previous level','직전 레벨 없음']):tr(['Labor hours saved vs. L'+(i-1)+' '+tr(modes[atLevel(i-1)].name),'L'+(i-1)+' '+tr(modes[atLevel(i-1)].name)+' 대비 공수 절감률'])+' '+row.prior;
  const a11y=label+' · '+prior+' · '+c('comparedL1')+' '+row.cumulative;
  return '<button type="button" data-guide-level="'+i+'" aria-pressed="'+(state.level===i)+
    '" aria-label="'+escapeHtml(a11y)+'" title="'+escapeHtml(a11y)+'">'+
    '<span class="g-level-head"><strong>L'+i+'</strong><b>'+escapeHtml(tr(levels[i].short))+'</b></span>'+
    '<span class="g-level-act"><span class="g-regular">'+escapeHtml(sentence)+'</span><span class="g-terse">'+escapeHtml(tr(smallComments[i])).replace('|','<br>')+'</span></span>'+
    '<span class="g-prior">'+row.prior+'</span><span class="g-cumulative">'+row.cumulative+'</span></button>';
}
function quickOverview(model,detailButton){
  const row=(model.stages||levelComparisons(model))[state.level-1];
  const scope=state.guided ? tr(pathLabels[state.level]) : tr(modes[state.mode].name), level='L'+state.level;
  const prev=state.level>1?'L'+(state.level-1):null;
  const priorName=prev+(state.level===2&&!state.guided&&state.mode!=='reference'?' '+scope.replace('Flowmatic ',''):'');
  const priorLabel=prev?tr(['vs. '+priorName,priorName+' 대비']):tr(['Previous','직전 대비']);
  const totalLabel=compact.matches?tr(['vs. start (L1)','도입 전(L1) 대비']):c('comparedL1');
  const links='<span class="quick-total">'+tr(['Auto','자동'])+' <b>'+model.active.count+' / '+edges.length+'</b></span>';
  return '<div class="quick-overview"><div class="g-current"><strong>'+escapeHtml(scope)+' <span class="level-after">'+level+'</span></strong>'+
    links+'</div><span class="g-read">'+escapeHtml(tr(stageGuide[state.level].read))+'</span>'+
    '<div class="g-pair"><span class="g-labor-lbl">'+tr(['Labor saved','공수 절감'])+'</span>'+
    '<span>'+priorLabel+' <b>'+row.prior+'</b></span><span>'+totalLabel+' <b>'+row.cumulative+'</b></span></div></div>'+
    '<div class="quick-actions">'+detailButton+'</div>';
}

function renderGuide(model){
  const level=state.level;
  const ref=model.reference;
  const title=tr(['L'+level+' without Flowmatic','L'+level+' 기존 공장']);
  const label=tr(['Extra labor hours saved vs. '+title, title+' 대비 추가 공수 절감률']);
  $('level-overview').innerHTML=(model.stages||levelComparisons(model)).map(levelTile).join('');
  $('route-modes').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(state.guided===(b.dataset.track==='path'))));
  const basis=state.guided?tr([
    'Start with existing systems at L1. Full adds planning and inventory at L2 and robot transfers at L3. Select a configuration below to hold it fixed across levels.',
    '도입 전(L1)에서 시작해 Full의 계획·재고 연동을 L2에, 로봇 이송을 L3에 반영합니다. 아래 구성을 누르면 해당 구성을 고정해 비교합니다.'
  ]):tr([
    'Each step uses the same configuration. Total savings always compare with the original L1 plant without Flowmatic.',
    '직전 대비는 같은 구성끼리 비교합니다. 총 절감률은 Flowmatic 도입 전의 L1 공장과 비교합니다.'
  ]);
  $('level-basis').textContent=basis;
  $('progression-desc').textContent=(state.guided?c('sTrack'):tr(modes[state.mode].name))+' · '+tr(cases[state.case].name)+' · '+(state.guided?tr([
    'L1 uses existing systems. L2 to L5 add Full as integrations become available. Select a level to update the map.',
    'L1은 도입 전입니다. L2부터 Full의 기능을 연동 수준에 따라 순차 적용합니다. 레벨을 누르면 맵이 바뀝니다.'
  ]):basis);
  $('scope-base').textContent=label;
  $('modes').innerHTML=Object.entries(modes).map(([id,mode])=>{
    const points = id==='reference' ? ref : id===state.mode ? model.active : modelFor(level,id,state.case);
    const reduction = ref.hours>0 ? pct(100*(ref.hours-points.hours)/ref.hours) : '—';
    const figure = id==='reference' ? tr(['Baseline','비교 기준']) : reduction;
    const name=tr(mode.name), text=tr(scopeGuide[id].caption);
    const a11y = name+' · '+text+' · '+(id==='reference'?figure:label+' '+figure);
    return '<button type="button" data-mode="'+id+'" aria-pressed="'+(state.mode===id)+'" aria-label="'+escapeHtml(a11y)+'">'+
      '<span class="g-name">'+escapeHtml(name)+'</span><span class="g-description">'+escapeHtml(text)+'</span>'+
      '<span class="g-result">'+escapeHtml(figure)+'</span></button>';
  }).join('');
  $('scope-note').textContent=scopeNote(level,ref.count);
  $('sim-status').innerHTML='<b>L'+level+' · '+escapeHtml(tr(levels[level].short))+'</b><strong>'+
    escapeHtml(state.guided?tr(pathLabels[level]):tr(modes[state.mode].name))+'</strong>'+(Object.keys(state.overrides).length ? '<span>'+c('currentInputs')+'</span>' : '');
}

function renderControls(model) {
  $('levels').innerHTML = levels.slice(1).map((level,i) => pressButton(
    '<span class="level-index">L' + (i+1) + '</span><span class="level-label">' + escapeHtml(tr(level.short)).replaceAll('·','<span class="level-join">·</span><wbr>') + '</span>',
    'level',i+1,state.level === i+1,'level-button'
  )).join('');
  $('levels').querySelectorAll('button').forEach((button,i) => {
    const label = levelLabel(i+1) + ' · ' + tr(levels[i+1].name);
    button.title = label + ' · ' + tr(stageGuide[i+1].read);
    button.setAttribute('aria-description',tr(stageGuide[i+1].read));
    button.setAttribute('aria-label',label);
  });
  renderGuide(model);
  const shortLabels={stable:['Repeat runs','반복 생산'],mixed:['Mixed parts','다품종 가공'],volatile:['Frequent changes','잦은 품목 변경']};
  $('case').innerHTML = Object.entries(cases).map(([id,scenario]) => option(id,tr(compact.matches?shortLabels[id]:scenario.name))).join('');
  $('case').title=tr(cases[state.case].name);
  $('case').setAttribute('aria-label',c('productionCase'));
  $('case').value = state.case;
  $('domains').innerHTML = pressButton(c('allAreas'),'domain','all',state.domain === null)
    + groups.map((group,i) => pressButton(tr(group.name),'domain',i,state.domain === i)).join('');
  const areaView = isAreaView();
  const process = state.view === 'process';
  $('fit-button').hidden = state.view === 'time' || compact.matches;
  $('present-meta').textContent = tr(modes[state.mode].name) + ' · ' + tr(cases[state.case].name) + ' · L' + state.level;
  $('views').innerHTML = pressButton(c('process'),'view','process',process)
    + (compact.matches ? pressButton(c('summary'),'view','area',areaView) : '')
    + pressButton(c(compact.matches ? 'showMap' : 'originalMap'),'view','map',state.view === 'map' && !areaView)
    + pressButton(compact.matches ? tr(['Time','공수']) : c('time'),'view','time',state.view === 'time');
  $('process-view').hidden = !process;
  $('process-index').hidden = !process;
  $('process-title').textContent = c('plantTitle');
  document.querySelector('.map-panel').classList.toggle('process-mode',process);
  document.querySelector('.map-workspace').classList.toggle('process-workspace',process);
  document.querySelector('.map-head h3').textContent = c(process ? 'plantTitle':'flowMap');
  if (process) $('domains').innerHTML='';
  $('area-view').hidden = !areaView;
  document.querySelector('.map-tools').hidden = areaView || process;
  const filterHost=process?document.querySelector('.key-filters'):document.querySelector('.filter-controls');
  if($('flow-filter').parentNode!==filterHost)filterHost.prepend($('flow-filter'));
  $('all-phases').hidden=!process||compact.matches||state.phase===null;
  $('open-compare').setAttribute('aria-label',c('sTech'));
  document.querySelector('.key-row').hidden = state.view === 'time';
  $('time-label').hidden = areaView;
  $('show-times').checked = state.times;
  $('network').classList.toggle('with-times',state.times);
  const help = document.querySelector('[data-copy="mapInstruction"]');
  help.textContent = process ? c(compact.matches ? 'plantMobile':'plantHelp') : areaView ? c(state.area === null ? 'summaryTip' : 'byFunction') :
    state.view === 'time' ? tr(['Select a row to inspect the assumptions.','항목을 누르면 건당 시간과 처리 횟수를 확인할 수 있습니다.']) : c('mapInstruction');
  $('quick').setAttribute('aria-label',c('quick'));
  document.querySelector('.map-panel').classList.toggle('area-mode',areaView);
  $('flow-filter').innerHTML = option('all',c('allFlows')) + option(I,c('info')) + option(M,c('material'));
  $('flow-filter').value = state.filter;
  $('include-feedback').checked = state.supporting;
  $('include-feedback').disabled = state.view === 'time';
  $('include-feedback').closest('label').hidden = state.view === 'time' || process;
  $('flow-filter').hidden = (state.view === 'time' && state.timeTab === 'functions') || (process && compact.matches);
  $('viewport').hidden = state.view !== 'map' || areaView;
  $('map-bottom').hidden = state.view !== 'map' || areaView;
  $('time-view').hidden = state.view !== 'time';
  $('time-tabs').innerHTML = pressButton(c('flows'),'time-tab','flows',state.timeTab === 'flows')
    + pressButton(c('functions'),'time-tab','functions',state.timeTab === 'functions');
  $('time-sort').innerHTML = option('map',c('appear')) + option('benefit',c('benefit'));
  $('time-sort').value = state.sort;
  $('legend').innerHTML = [
    ['<i class="legend-arrow"></i>',c('automatic')],
    ['<i class="legend-arrow manual"></i>',c('manual')],
    ['<i class="legend-line data"></i>',c('info')],
    ['<i class="legend-line"></i>',c('material')],
    ['<i class="legend-new"></i>',c('overlayNew')],
    ['<i class="legend-line outside"></i>',c('external')],
    ['<i class="legend-port"></i>',tr(['Task on another row','다른 행의 업무'])]
  ].filter((_,i) => i < 4 || (i===4 && state.mode !== 'reference' && !areaView && !process) || (i===5 && process) || (i===6 && process && !compact.matches && state.filter!==M))
    .map(([shape,label]) => '<span class="legend-item">' + shape + label + '</span>').join('');
}

function renderMetrics(model) {
  const {active,baseline,reference,hoursSaved,workload} = model;
  const added = active.count - reference.count;
  const laborLift = reference.hours - active.hours;
  const percentSaved = baseline.hours ? 100 * hoursSaved / baseline.hours : 0;
  const compareNote=state.guided ? tr(['Of all information and material flows','정보·실물 흐름 전체 기준']) :
    state.mode==='reference'?tr(['All modeled flows','전체 연결 기준']):
    tr(['+'+added+' vs. existing systems at L'+state.level,'L'+state.level+' 기존 공장 대비 +'+added+'개']);
  const cards = [
    [c('autoLinks'),num(active.count) + ' <i>/ ' + edges.length + '</i>',compareNote,false],
    [c('reducedLabor'),pct(percentSaved),c('comparedL1'),true],
    [c('perPerson'),xValue(workload),c('comparedL1'),true],
    [c('equipmentOEE'),pct(active.equipment.oee),pp(active.equipment.oee-baseline.equipment.oee) + ' ' + c('comparedL1'),false]
  ];
  $('metrics').innerHTML = cards.map(([label,value,meta,impact]) =>
    '<article class="metric' + (impact ? ' impact' : '') + '"><div class="metric-label">' + label +
    '</div><div class="metric-value">' + value + '</div><div class="metric-meta">' + meta + '</div></article>'
  ).join('');
  $('metrics').setAttribute('aria-label',c('nonClaims'));
  $('metrics').children[1].title = hoursPerYear(hoursSaved) + ' ' + c('comparedL1') + (state.mode === 'reference' ? '' : ' · ' + c('plus') + ' · ' + hoursPerYear(laborLift));
}

const columnSpacing = 150;
const X = cIndex => 72 + cIndex * columnSpacing;
const Y = rIndex => 92 + rIndex * 106;
const pointOf = n => [X(n.c),Y(n.r)];
const nearPoint = (origin,target,distance) => {
  const dx = target[0] - origin[0];
  const dy = target[1] - origin[1];
  const len = Math.hypot(dx,dy) || 1;
  return [origin[0] + dx * distance / len,origin[1] + dy * distance / len];
};
const coord = point => point.map(value => Math.round(value*10)/10).join(' ');

function pathFor(edge) {
  const start = pointOf(nodeById[edge.from]);
  const end = pointOf(nodeById[edge.to]);
  const points = [start,...edge.via,end];
  points[0] = nearPoint(start,points[1],44);
  points[points.length-1] = nearPoint(end,points[points.length-2],44);
  let path = 'M' + coord(points[0]);
  for (let i=1;i<points.length-1;i++) {
    const [previous,current,next] = points.slice(i-1,i+2);
    const space = Math.min(11,Math.hypot(previous[0]-current[0],previous[1]-current[1])/2,
      Math.hypot(next[0]-current[0],next[1]-current[1])/2);
    path += ' L' + coord(nearPoint(current,previous,space)) + ' Q' + coord(current) + ' ' + coord(nearPoint(current,next,space));
  }
  path += ' L' + coord(points.at(-1));
  const marker = nearPoint(points.at(-1),points.at(-2),13);
  return {path,marker};
}
const edgeRoutes = Object.fromEntries(edges.map(edge => [edge.id,pathFor(edge)]));

function focusedBySelection(edge,s) {
  if (!s) return false;
  if (s.from) return s === edge;
  return s.id === edge.from || s.id === edge.to;
}

function renderMap(model) {
  const selection = selectedItem();
  const drawn = edges.filter(e => visibleArea(e) && visibleType(e)
    && (!e.support || state.supporting || state.domain !== null || focusedBySelection(e,selection)));
  const connected = new Set(drawn.flatMap(e => [e.from,e.to]));
  const neighbors = new Set(drawn.filter(e => focusedBySelection(e,selection)).flatMap(e => [e.from,e.to]));
  $('bands').innerHTML = groups.map((group,i) => {
    const x = X(i);
    return (i ? '<line class="band-divider" x1="' + (x-columnSpacing/2) + '" x2="' + (x-columnSpacing/2) + '" y1="45" y2="559"/>' : '') +
      '<rect class="band-title" x="' + (x-63) + '" y="12" width="126" height="22" rx="5"/>' +
      '<g class="band-icon" transform="translate(' + (x-55) + ' 17) scale(.48)"><path d="' + iconPaths[group.icon] + '"/></g>' +
      '<text class="band-label" x="' + (x+5) + '" y="27">' + escapeHtml(tr(group.name)) + '</text>';
  }).join('');
  const sorted = [...drawn].sort((a,b) => Number(focusedBySelection(a,selection))-Number(focusedBySelection(b,selection)));
  $('wires').innerHTML = sorted.map(edge => {
    const auto = model.active.perItem[keyOf(edge)].auto;
    const added = auto && !model.reference.perItem[keyOf(edge)].auto;
    const focused = focusedBySelection(edge,selection);
    const klass = 'flow-edge ' + edge.type + (auto ? ' auto' : '') + (edge.support ? ' extra' : '') +
      (selection && !focused ? ' dim' : focused ? ' connected' : '') + (selection === edge ? ' selected' : '');
    const before = model.baseline.perItem[keyOf(edge)];
    const after = model.active.perItem[keyOf(edge)];
    const label = linkName(edge) + ' · ' + typeName(edge) + ' · ' + c(auto ? 'automatic' : 'manual') +
      ' · ' + m(before.minutes) + ' → ' + m(after.minutes);
    const {path,marker} = edgeRoutes[edge.id];
    const shaped = ['wire-halo','wire-line','wire-hit'].map(cls => '<path class="' + cls + '" d="' + path + '"/>').join('');
    const changing = added ? '<circle class="flow-change" cx="' + marker[0] + '" cy="' + marker[1] + '" r="3"/>' : '';
    return '<g class="' + klass + '" role="button" tabindex="0" aria-pressed="' + (selection === edge) +
      '" data-pick="edge:' + edge.id + '" aria-label="' + escapeHtml(label) + '"><title>' + escapeHtml(label)
      + '</title>' + shaped + changing + '</g>';
  }).join('');
  $('circles').innerHTML = nodes.map(node => {
    const ref = model.reference.perItem[keyOf(node)];
    const active = model.active.perItem[keyOf(node)];
    const cls = 'map-node' + (ref.minutes-active.minutes > .05 ? ' improved' : '')
      + (selection===node ? ' selected' : '')
      + (selection && neighbors.has(node.id) ? ' neighbor' : '')
      + ((!visibleArea(node) && !connected.has(node.id)) || (selection && selection !== node && !neighbors.has(node.id)) ? ' dim' : '');
    const name = labelNode(node);
    const yy = name.length === 1 ? [13] : name.length === 3 ? [-3,11,25] : [5,20];
    const lines = name.map((line,i) => '<tspan x="0" y="' + yy[i] + '">' + escapeHtml(line) + '</tspan>').join('');
    const label = plainName(node) + ' · ' + m(active.minutes);
    return '<g class="' + cls + '" transform="translate(' + pointOf(node).join(' ') + ')" role="button" tabindex="0" ' +
      'aria-pressed="' + (selection === node) + '" data-pick="node:' + node.id + '" aria-label="' + escapeHtml(label) + '">' +
      '<title>' + escapeHtml(label) + '</title><circle class="node-face" r="42"/>' +
      '<path class="node-glyph" transform="translate(-11 -31) scale(.92)" d="' + iconPaths[node.icon] + '"/>' +
      '<text class="node-name" transform="translate(0 ' + (state.times ? -17 : 0) + ')">' + lines + '</text><text class="node-time" y="23">' + m(active.minutes) + '</text></g>';
  }).join('');
  if (!$('viewport').hidden) fitText();
  const shown = tr([drawn.length + ' of ' + edges.length + ' connections on diagram', '전체 ' + edges.length + '개 중 ' + drawn.length + '개 연결 표시']);
  $('map-bottom').innerHTML = '<span title="' + escapeHtml(c('supportNote')) + '">' + shown + '</span><span>' +
    tr(['All 44 count toward the estimates.','전체 44개 연결을 공수 계산에 반영합니다.']) + '</span>';
}

function renderLedger(model) {
  const table = $('time-table');
  if (state.view !== 'time') return;
  const isFlows = state.timeTab === 'flows';
  const list = (isFlows ? edges.filter(visibleType) : nodes).filter(visibleArea);
  const {baseline,active} = model;
  const saved = item => baseline.perItem[keyOf(item)].hours - active.perItem[keyOf(item)].hours;
  if (state.sort === 'benefit') list.sort((a,b) => saved(b)-saved(a));
  const selected = selectedItem();
  const rows = list.map(item => {
    const before = baseline.perItem[keyOf(item)];
    const after = active.perItem[keyOf(item)];
    const label = item.from ? typeName(item) + ' · ' + c(after.auto ? 'automatic' : 'manual')
      : tr(groups[item.c].name);
    return '<tr class="' + (selected === item ? 'selected-row' : '') + '"><td><button class="text-button" type="button" data-pick="' +
      keyOf(item) + '">' + escapeHtml(nameFor(item)) + '</button><div class="micro">' + label + '</div></td>' +
      '<td class="number">' + decimal(before.minutes) + ' → ' + decimal(after.minutes) + '</td>' +
      '<td class="number">' + num(after.count) + '</td><td class="number">' + num(before.hours) + ' → ' + num(after.hours)
      + '</td><td class="number accent">' + h(saved(item)) + '</td></tr>';
  }).join('');
  table.innerHTML = '<table class="audit-table"><caption class="sr-only">' + c('time') + '</caption><thead><tr><th scope="col">' +
    c(isFlows ? 'connection' : 'functions') + '</th><th scope="col" class="number">' + c('eventTime') + '</th><th scope="col" class="number">' +
    c('caseEvents') + '</th><th scope="col" class="number">' + c('annualHours') + '</th><th scope="col" class="number">' + c('savedTime') +
    '</th></tr></thead><tbody>' + (rows || '<tr><td colspan="5">' + c('noRows') + '</td></tr>') + '</tbody></table>';
}

function statusDot(auto) {
  return '<i class="status-dot' + (auto ? ' auto' : '') + '" aria-hidden="true"></i>';
}

function detailLink(edge,model) {
  return '<li><button type="button" data-pick="edge:' + edge.id + '">' + statusDot(model.active.perItem[keyOf(edge)].auto) +
    '<span>' + escapeHtml(linkName(edge)) + '</span></button></li>';
}

function renderInspector(model) {
  const item = selectedItem();
  const level = levels[state.level];
  const container = $('inspector');
  if (!item) {
    const rates=(model.stages||levelComparisons(model))[state.level-1];
    const comparisonModel = state.mode !== 'reference'
      ? model.reference
      : state.level > 1 ? modelFor(state.level-1,'reference',state.case) : model.baseline;
    const changed = edges.filter(e => model.active.perItem[keyOf(e)].auto && !comparisonModel.perItem[keyOf(e)].auto);
    const gained = comparisonModel.hours - model.active.hours;
    const overview = state.mode === 'reference' ? (state.level===1?tr(['Starting point','비교 시작점']):c('delta')) : c('plus');
    const changeText = changed.length ? '<ul class="detail-list">' + changed.slice(0,4).map(e => detailLink(e,model)).join('') + '</ul>'
      : '<p class="micro">' + c('noneNew') + '</p>';
    let levelChange = '';
    if (state.mode !== 'reference' && state.level > 1) {
      const previous = modelFor(state.level-1,atLevel(state.level-1),state.case);
      const promoted = edges.filter(e => model.active.perItem[keyOf(e)].auto && !previous.perItem[keyOf(e)].auto);
      levelChange = '<h4>' + c('delta') + '</h4><p><b class="accent">+' +
        hoursPerYear(previous.hours-model.active.hours) + '</b> · ' + promoted.length + ' ' + c('changed') + '</p>' +
        (promoted.length ? '<ul class="detail-list">' + promoted.slice(0,2).map(e => detailLink(e,model)).join('') + '</ul>' : '');
    }
    container.innerHTML = '<div class="detail-kicker">' + levelLabel(state.level) + '</div><h3 id="inspect-title">' +
      tr(level.name) + '</h3><p>' + tr(level.desc) + '</p>' +
      '<div class="stack"><b>'+c('maturityIntro')+'</b><br>'+c('prevLong')+' <strong>'+rates.prior+'</strong><br>'+
      c('comparedL1')+' <strong>'+rates.cumulative+'</strong></div><div class="stack"><b>' + c('term') + '</b><br>' +
      tr(level.stack) + '</div><h4>' + tr(modes[state.mode].name) + ' · ' + tr(scopeGuide[state.mode].brief) + '</h4><p>' + tr(modes[state.mode].note) + '</p><h4>' + overview + '</h4>' +
      '<div class="scenario-tag">' + changed.length + ' ' + c('changed') + '</div><p class="detail-note accent">+' +
      hoursPerYear(gained) + ' · ' + pp(model.active.equipment.oee-comparisonModel.equipment.oee) + ' OEE · ' + xValue(model.active.hours ? comparisonModel.hours/model.active.hours : null) + ' ' +
      c('perPerson') + '</p>' + changeText + levelChange;
    return;
  }
  const active = model.active.perItem[keyOf(item)];
  const before = model.baseline.perItem[keyOf(item)];
  const reference = model.reference.perItem[keyOf(item)];
  const target = teams[item.task.to];
  const originalDesk = desks[item.task.role];
  const input = inputsFor(item);
  const editOpen = container.querySelector('.detail-edit')?.dataset.item === keyOf(item) &&
    container.querySelector('.detail-edit').open;
  const difference = before.hours-active.hours;
  const content = item.from
    ? '<span class="scenario-tag ' + (active.auto ? 'auto' : 'manual') + '">' + statusDot(active.auto) +
      typeName(item) + ' · ' + c(active.auto ? 'automatic' : 'manual') + '</span><p><strong>' + tr(item.payload) +
      '</strong></p><p>' + tr(active.auto && item.auto ? item.auto : item.manual) + '</p>'
    : '<p>' + tr(item.desc) + '</p>';
  const connected = item.from ? [] : edges.filter(e => e.from === item.id || e.to === item.id);
  const neighbors = connected.length ? '<h4>' + c('flows') + ' · ' + connected.length + '</h4><ul class="detail-list">' +
    connected.map(e => detailLink(e,model)).join('') + '</ul>' : '';
  const deltaNote = state.mode === 'reference' ? '' : '<p>' + c('plus') + ' · <span class="accent">' +
    m(reference.minutes - active.minutes) + ' ' + c('minutesSaved') + '</span></p>';
  container.innerHTML = '<div class="detail-head"><div><div class="detail-kicker">' +
    (item.from ? c('connection') : tr(groups[item.c].name)) + '</div><h3 id="inspect-title">' + escapeHtml(nameFor(item)) +
    '</h3></div><button class="small-button" type="button" data-clear="true" aria-label="' + c('close') + '" title="' + c('close') +
    '">×</button></div><div style="margin-top:8px">' + content + '</div>' + orgNote(item,model)+filmNote(item) + '<div class="detail-numbers"><div><small>' + c('eventTime') +
    '</small><strong>' + m(before.minutes) + ' → ' + m(active.minutes) + '</strong></div><div><small>' + c('savedTime') +
    '</small><strong class="accent">' + hoursPerYear(difference) + '</strong></div></div>' +
    '<p>' + c('annualHours') + ' · ' + h(before.hours) + ' → ' + h(active.hours) + ' · ' + num(active.count) + ' ' + c('occasions') +
    '</p>' + deltaNote + '<p>' + c('role') + ' · ' + tr(target.name) + '</p>' +
    (originalDesk ? '<p>' + c('routineRole') + ' · ' + tr(originalDesk.name) + '</p>' : '') +
    '<details class="detail-edit" data-item="' + keyOf(item) + '"' + (editOpen ? ' open' : '') + '><summary>' + c('edits') +
    '</summary><form id="event-input-form"><div class="detail-inputs"><label class="num">' + c('baseMin') + '<input type="number" id="item-minutes" data-override="minutes" min="0" max="1440" step="any" inputmode="decimal" required value="' +
    input.minutes + '"></label><label class="num">' + c('annualRuns') + '<input type="number" id="item-annual" data-override="annual" min="0" max="1000000" step="1" inputmode="numeric" required value="' +
    input.annual + '"></label></div><button id="apply-event" class="small-button form-action" type="submit">' + c('apply') +
    '</button></form></details>' + neighbors;
}

let previousShares = {};
let playTimer = null;

function renderStaffing(model) {
  const structure = staffingFor(model.baseline,model.active);
  const shares = {};
  const rows = Object.entries(structure.desksData).map(([id,record]) => {
    const desk = desks[id];
    const removed = Math.max(0,record.base-record.current);
    shares[id] = record.base > 0 ? 100*removed/record.base : 0;
    const receiving = Object.entries(record.receivers).sort((a,b) => b[1]-a[1]).map(([team,hours]) => {
      const load = structure.reservesNeeded[team];
      const title = tr(['Total modeled receiving load / reserve','인수 팀 전체 부담 / 배정 여력']) + ' · ' +
        h(load) + ' / ' + h(state.reserve[team]);
      return '<div title="' + escapeHtml(title) + '"><span>' + tr(teams[team].name) + '</span><b>' + hoursPerYear(hours) + '</b></div>';
    }).join('');
    const capacity = record.current > 0 ? ' · ' + xValue(record.base/record.current) : '';
    const fit = record.current <= 0 ? '—' : c(record.fits ? 'reassignYes' : 'reassignNo');
    return '<div class="staff-row' + (record.fits ? ' fit' : '') + '" data-desk="' + id + '"><div><h4>' + tr(desk.name) + '</h4><div class="micro">' + tr(desk.remit) +
      '</div><div class="micro"><b>' + hoursPerYear(record.base) + '</b></div></div><div class="staff-route"><div class="staff-flow"><span class="accent">−' +
      hoursPerYear(removed) + '</span><span>' + hoursPerYear(record.current) + ' ' + c('remaining') + '</span></div><div class="staff-track" role="img" aria-label="' +
      escapeHtml(pct(shares[id]) + ' ' + c('savedTime')) + '"><div id="staff-bar-' + id + '" class="staff-reduced" style="width:' +
      (previousShares[id] ?? shares[id]) + '%"></div></div><div class="micro">' + tr(desk.keep) + ' · ' +
      decimal(record.current/state.annualFte,2) + ' ' + c('ftEquivalent') + capacity + '</div></div><div class="staff-destination">' + receiving +
      '<span class="staff-status' + (record.fits ? ' fit' : '') + '">' + fit + '</span></div></div>';
  }).join('');
  const countFits = Object.values(structure.desksData).filter(desk => desk.fits).length;
  $('staffing').innerHTML = '<div class="staff-context"><span class="scenario-tag">' + levelLabel(state.level) + ' · ' + tr(modes[state.mode].name) +
    '</span><span class="coverage-summary"><strong>' + countFits + ' / ' + Object.keys(desks).length + '</strong> ' + c('coverage') +
    '</span><button type="button" class="small-button" data-play="true" aria-pressed="' + Boolean(playTimer) + '">' + c(playTimer ? 'pause' : 'play') +
    '</button></div><div class="staffing-head"><span>' + c('desk') + '</span><span>' + c('workSaved') + '</span><span>' + c('coreWork') + '</span></div>' +
    rows + '<p class="footnote">' + c('reserveRule') + '</p>';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    for (const [id,share] of Object.entries(shares)) {
      const bar = $('staff-bar-' + id);
      if (bar) bar.style.width = share + '%';
    }
  }));
  previousShares = shares;
}

function renderImpact(model) {
  const {baseline,active,reference} = model;
  renderStaffing(model);
  renderCapacity(model);
  const rows=(model.stages||levelComparisons(model)).map(row=>{
    const {level,active,reference,change,workload,hoursSaved,prior,cumulative}=row;
    const added=active.count-reference.count;
    const label='L'+level+' · '+tr(levels[level].short);
    return '<tr class="' + (state.level === level ? 'current' : '') + '"><td>' +
      pressButton(label,'pick-level',level,state.level === level) + '</td><td class="number">' + prior +
      '</td><td class="number g-tot">' + cumulative + '<div class="micro">' + hoursPerYear(hoursSaved) + '</div>' +
      '</td><td class="number">' + active.count + ' / ' + edges.length + (atLevel(level) === 'reference'||!added ? '' : '<div class="micro">+' + added + ' Flowmatic</div>') +
      '</td><td class="number accent">' + xValue(workload) +
      '</td><td class="number">' + pct(active.equipment.oee) + '<div class="micro">' + change + '</div></td></tr>';
  }).join('');
  $('progression').innerHTML='<table><caption class="sr-only">'+c('progression')+'</caption><thead><tr><th scope="col">'+c('level')+'</th>'+
      '<th scope="col" class="number">'+c('prevShort')+'</th><th scope="col" class="number">'+c('vL1')+'</th>'+
      '<th scope="col" class="number">'+c('autoLinks')+'</th><th scope="col" class="number">'+c('perPerson')+
      '</th><th scope="col" class="number">OEE<br><span class="micro">'+c('previous')+'</span></th></tr></thead><tbody>'+rows+'</tbody></table>';
  const value = active.equipment;
  const base = baseline.equipment;
  const ref = reference.equipment;
  const terms = [['avail','availability'],['performance','performance'],['yield','quality']];
  const equation = terms.map(([key,prop]) => '<div><small>' + c(key) + '</small><strong>' + pct(value[prop]) +
    '</strong><small>' + pp(value[prop]-base[prop]) + '</small></div>').join('');
  const detail = Object.entries(value.recovered).map(([key,result]) => '<dt>' + c(key) + '</dt><dd>' + pp(result) + '</dd>').join('');
  const wasOpen = Boolean($('equipment').querySelector('details[open]'));
  $('equipment').innerHTML = '<div class="eq-grid">' + equation + '</div>' +
    '<p class="eq-detail">' + c('equipmentOEE') + ' · ' + pct(base.oee) + ' → <strong class="accent">' + pct(value.oee) + '</strong>' +
    (state.mode === 'reference' ? '' : ' · ' + c('plus') + ' ' + pp(value.oee-ref.oee)) + '</p>' +
    '<details class="eq-detail"' + (wasOpen ? ' open' : '') + '><summary>' + c('equipmentPools') + '</summary><dl>' + detail + '</dl></details>';
  $('sensitivity').innerHTML = Object.entries(cases).map(([id,scenario]) => {
    const data = compare(state.level,state.mode,id);
    return pressButton('<span class="case-name">' + tr(scenario.name) + '</span><span class="micro">' + tr(scenario.note) +
      '</span><span class="case-kpi">' + num(data.hoursSaved) + ' ' + c('hoursAverted') + ' · ' + xValue(data.workload) +
      ' · ' + pct(data.active.equipment.oee) + ' OEE</span>','scenario',id,state.case === id,'case-card');
  }).join('');
  const openReplays = new Set([...$('replays').querySelectorAll('details[open]')].map(el => el.dataset.replay));
  const rowsOfTasks = Object.fromEntries(items.map(item => [keyOf(item),item]));
  $('replays').innerHTML = replays.map((replay,i) => {
    const base = replayFor(replay.sequence,baseline);
    const current = replayFor(replay.sequence,active);
    const sameLevel = replayFor(replay.sequence,reference);
    const sequence = replay.sequence.map(([key,count]) => '<span>' +
      escapeHtml(nameFor(rowsOfTasks[key])) + (count > 1 ? ' ×' + count : '') + '</span>').join('');
    return '<details class="replay-tile" data-replay="' + i + '"' + (openReplays.has(String(i)) ? ' open' : '') +
      '><summary>' + tr(replay.name) + '<span class="replay-times">L1 ' + m(base) + ' → <b class="accent">' + m(current) +
      '</b></span></summary><div class="sequence">' + sequence + '</div>' + (state.mode === 'reference' ? '' :
      '<div class="replay-times">' + c('standard') + ' · ' + m(sameLevel) + '</div>') + '</details>';
  }).join('');
}

function renderMethod(model) {
  $('pilot-grid').innerHTML = pilotCards.map(card => '<article class="panel pilot-card"><h3>' + tr(card.title) +
    '</h3><p>' + tr(card.body) + '</p></article>').join('');
  $('evidence').innerHTML = '<h3>' + tr(['Flowmatic V30 prototype evidence','Flowmatic V30 프로토타입 확인 범위']) +
    '</h3><div class="evidence-list">' + proofCards.map(proof => '<div class="proof"><strong>' + tr(proof.title) + '</strong><p>' + tr(proof.text) + '</p></div>').join('') +
    '</div><p>' + tr(['Internal functional tests, 10 December 2026. The pilot above is an evaluation plan.','2026년 12월 10일 내부 기능시험. 위 파일럿은 별도 평가 계획입니다.']) + '</p>';
  $('methodology').innerHTML = methodCopy.map(p => {
    const [heading,...rest] = tr(p).split('. ');
    return '<p><strong>' + heading + '.</strong> ' + rest.join('. ') + '</p>';
  }).join('') + '<div class="source-links">' + sources.map(source => '<a target="_blank" rel="noopener noreferrer" href="' +
    escapeHtml(source.url) + '">' + tr(source.label) + ' ↗</a>').join('') + '</div>';
  const {reservesNeeded} = staffingFor(model.baseline,model.active);
  $('assumptions-body').innerHTML = '<form id="capacity-input-form"><div class="assumption-fields"><label class="num">' + c('unitsFTE') +
    '<input id="fte-assumption" type="number" data-fte="true" min="1" max="3500" step="1" required value="' + state.annualFte +
    '"></label></div><h4 class="micro">' + c('capacityHeader') + '</h4><div class="assumption-fields">' +
    Object.entries(teams).map(([id,team]) => '<label class="num">' + tr(team.name) + ' · ' + num(reservesNeeded[id]) + ' ' +
      c('remaining') + '<input id="reserve-' + id + '" type="number" data-reserve="' + id + '" min="0" max="100000" step="1" required value="' +
      state.reserve[id] + '"></label>').join('') +
    '</div><p class="footnote">' + c('reserveRule') + '</p><div class="form-actions"><button id="apply-capacity" type="submit" class="small-button">' +
    c('apply') + '</button><button type="button" class="small-button" data-reset="true">' + c('reset') + '</button></div></form>';
}

// Use one time model and one selection in the full diagram, compact map and ledger.
const compact = matchMedia('(max-width:959px)');
const isAreaView = () => compact.matches && !state.compactMap && state.view === 'map';
let currentModel, quickReturn = null, lastItem = null;
const itemForKey = key => key.startsWith('edge:') ? edgeById[key.slice(5)] : nodeById[key.slice(5)];
const timeChange = (item,model) => {
  const id = keyOf(item);
  return '<span class="from-time">' + decimal(model.baseline.perItem[id].minutes) +
    '</span><span class="time-arrow"> → </span><b>' + decimal(model.active.perItem[id].minutes) + ' ' + c('mins') + '</b>';
};
function fitText() {
  const labels = Array.from(document.querySelectorAll('#circles .node-name tspan'));
  if (!labels.length) return;
  const sizes = labels.map(el => [el,el.getComputedTextLength(),Number(el.getAttribute('y'))]);
  sizes.forEach(([el,width,y]) => {
    const max = state.times ? (y === 5 ? 63 : y === -3 ? 52 : 70) : (y === 20 ? 65 : 70);
    if (width > max) {
      el.setAttribute('lengthAdjust','spacingAndGlyphs');
      el.setAttribute('textLength',String(max));
    }
  });
}
function renderQuick(item,model,preview=false) {
  const box = $('quick');
  const baseline = state.level===1 && state.mode==='reference' ? tr(['Before Flowmatic','도입 전']) : tr(['Before → L','도입 전 → L'])+state.level;
  const current = model.active;
  const detailButton = '<button class="quick-button" type="button" data-open-item="true">' +
    c(item ? 'openDetails' : 'byLevel') + ' <span aria-hidden="true">↗</span></button>';
  box.classList.toggle('has-item',Boolean(item));
  if (!item) {
    box.innerHTML=quickOverview(model,detailButton);
    return;
  }
  const title=escapeHtml(nameFor(item));
  const auto = item && current.perItem[keyOf(item)].auto;
  const tag = item?.from ? '<span class="quick-status ' + (auto ? 'is-auto' : '') + '">' +
    statusDot(auto) + c(auto ? 'automatic' : 'manual') + '</span>' : '';
  const subtitle = '<span class="compare-key">' + baseline + ' · ' + c('changeTime') +
    '</span><span class="event-value">' + timeChange(item,model) + '</span>';
  box.innerHTML = '<div class="quick-main"><div class="quick-name">' + tag + '<strong>' + title +
    '</strong></div><div class="quick-cost">' + subtitle + '</div></div><div class="quick-actions">' +
    (preview ? '<span class="lock-tip">' + tr(['Click to pin','눌러서 고정']) + '</span>' : detailButton) +
    (item && !preview ? '<button class="clear-quick" type="button" data-clear="true" aria-label="' +
      c('close') + '" title="' + c('close') + '">×</button>' : '') + '</div>';
}
function renderAreas(model) {
  const view = $('area-view'), area = state.area;
  const pick = selectedItem();
  const now = model.active.perItem;
  if (area === null) {
    // Each handoff counts once, in its source area. Five real edges form one readable route.
    const route = ['volume','routingPlan','dispatch','sampleMove','inspectionStock'];
    const positions = ['1 / 1','1 / 3','3 / 3','3 / 1','5 / 1','5 / 3'];
    const arrows = ['1 / 2','2 / 3','3 / 2','4 / 1','5 / 2'];
    const turns = ['east','south','west','south','east'];
    const cards = groups.map((group,i) => {
      const outgoing = edges.filter(e => nodeById[e.from].c === i);
      const count = outgoing.filter(e => now[keyOf(e)].auto).length;
      return '<button class="area-card" data-area="' + i + '" type="button" style="grid-area:' + positions[i] +
        '" aria-label="' + escapeHtml(tr(group.name)) + ' · ' + c('outgoing') + ' ' + count + ' / ' + outgoing.length +
        '"><span class="area-head"><span class="area-index">0' + (i+1) + '</span>' + icon(group.icon,'area-icon') +
        '<span class="area-open" aria-hidden="true">›</span></span><strong>' + tr(group.name) +
        '</strong><span class="area-number"><b>' + tr(['Auto','자동']) + ' ' + count + '</b>/' + outgoing.length +
        '</span><span class="area-track" aria-hidden="true"><i style="width:' + (count*100/outgoing.length) + '%"></i></span></button>';
    }).join('');
    const links = route.map((id,i) => {
      const edge = edgeById[id], auto = now[keyOf(edge)].auto;
      const label = linkName(edge) + ' · ' + c(auto ? 'automatic' : 'manual') + ' · ' + typeName(edge);
      return '<button type="button" style="grid-area:' + arrows[i] + '" class="area-arrow ' + turns[i] +
        ' ' + edge.type + (auto ? ' is-auto' : '') + '" data-pick="' + keyOf(edge) + '" aria-pressed="' +
        (pick === edge) + '" title="' + escapeHtml(label) + '" aria-label="' + escapeHtml(label) +
        '"><svg viewBox="0 0 32 20" aria-hidden="true"><path class="route-stem" d="M2 10H24"/><path d="M21 4 L30 10 21 16Z" fill="currentColor"/></svg></button>';
    }).join('');
    view.innerHTML = '<div class="area-graph">' + cards + links + '</div><div class="area-note">' +
      c('arrowTip') + '</div>';
    return;
  }
  const group = groups[area];
  const team = nodes.filter(n=>n.c===area);
  const focus = team.find(n=>n.id===state.areaNode);
  const list = team.map(node => {
    const index = team.indexOf(node)+1;
    return '<button type="button" data-pick="' + keyOf(node) + '" class="area-function" aria-pressed="' + (node===focus) +
      '"><span class="fn-title">' + icon(node.icon,'area-icon') + '<b>' + escapeHtml(plainName(node)) +
      '</b></span><span class="fn-time">' + timeChange(node,model) + '</span></button>';
  }).join('');
  const linked = focus ? edges.filter(e=>e.from===focus.id||e.to===focus.id) : [];
  const links = linked.map(edge => {
    const incoming = edge.to === focus.id;
    const auto = now[keyOf(edge)].auto;
    const other = nodeById[incoming ? edge.from : edge.to];
    const name = plainName(other);
    const tag = '<span class="link-type ' + (auto ? 'is-auto' : '') + '">' + statusDot(auto) +
      c(auto ? 'automatic':'manual') + ' · ' + typeName(edge) + '</span>';
    const direction = incoming ? tr(['From ','받기 · ']) : tr(['To ','보내기 · ']);
    return '<button type="button" class="area-link" data-pick="' + keyOf(edge) + '" aria-pressed="' + (edge===pick) +
      '"><span class="link-title">' + escapeHtml(direction+name) + '</span>' + tag +
      '<span class="fn-time">' + timeChange(edge,model) + '</span></button>';
  }).join('');
  view.innerHTML = '<div class="area-detail"><div class="area-top"><button type="button" class="text-button" data-area="all" data-previous="' +
    area + '">‹ ' + c('allSix') + '</button><h4>' + tr(group.name) + '</h4></div><div class="area-caption">L1 → L' +
    state.level + ' · ' + c('changeTime') + '</div><div class="area-list">' + list + '</div>' +
    (focus ? '<h4 class="connected-title">' + escapeHtml(plainName(focus)) + ' · ' + c('groupFlow') + ' (' + linked.length +
      ')</h4><div class="connected-list">' + links + '</div>' : '<div class="area-note">' + c('byFunction') + '</div>') + '</div>';
}
function adaptLedger() {
  const table = $('time-table');
  const headings = [...table.querySelectorAll('thead th')].map(el=>el.textContent);
  table.querySelectorAll('tbody tr').forEach(row=>{
    row.querySelectorAll('td').forEach((cell,index)=>{ if(index) cell.dataset.column = headings[index]; });
  });
}
function clearPreview() {
  $('network').classList.remove('previewing');
  document.querySelectorAll('#network .traced').forEach(el=>el.classList.remove('traced'));
}
function previewItem(target) {
  if (state.selection || !currentModel || isAreaView() || state.view !== 'map') return;
  clearPreview();
  const item = target ? itemForKey(target.dataset.pick) : null;
  if (item) {
    $('network').classList.add('previewing');
    const keys = new Set([keyOf(item)]);
    edges.filter(e=>focusedBySelection(e,item)).forEach(e=>{
      keys.add(keyOf(e)); keys.add('node:'+e.from); keys.add('node:'+e.to);
    });
    document.querySelectorAll('#network [data-pick]').forEach(el=>{
      if (keys.has(el.dataset.pick)) el.classList.add('traced');
    });
    if (!item.from) target.classList.add('traced');
  }
  renderQuick(item,currentModel,Boolean(item));
}
$('network').addEventListener('pointerover',event=>{
  if (event.pointerType !== 'mouse') return;
  const target=event.target.closest('[data-pick]');
  if (target === event.relatedTarget?.closest?.('[data-pick]')) return;
  previewItem(target);
});
$('network').addEventListener('pointerleave',event=>{ if (event.pointerType==='mouse') previewItem(null); });
$('network').addEventListener('focusin',event=>{
  if (event.target.matches(':focus-visible')) previewItem(event.target.closest('[data-pick]'));
});
$('network').addEventListener('focusout',event=>{
  if (!$('network').contains(event.relatedTarget)) previewItem(null);
});
$('network').addEventListener('click',event=>{
  if (!event.target.closest('[data-pick]') && state.selection) clearSelection();
});
compact.addEventListener('change',()=>{
  if (compact.matches && $('present').open) $('present').close();
  if (state.view==='process' && compact.matches) state.filter='all';
  if (compact.matches && !state.compactMap && state.view==='map') {
    state.domain=null; state.filter='all'; state.area=null; state.areaNode=null;
  }
  render();
});

// Physical order is independent of the department owning each task.
// Index and drawing refer to the same 30 work items and 44 modeled handoffs.
const productOrder = ['receive','raw','supply','cnc','wip','inspect','pack','fg','ship'];
const productLinks = productOrder.slice(1).map((next,i)=>edges.find(e=>e.type===M && e.from===productOrder[i] && e.to===next));
const stations = [
  {title:['Inbound materials','소재 준비'],short:['Input','소재'],top:['orders','plan','buy'],bottom:[]},
  {title:['Feed & machining','투입·가공'],short:['Make','가공'],top:['people','mes'],bottom:['scada','maint','kpi','improve']},
  {title:['WIP & inspection','재공·검사'],short:['Check','검사'],top:[],bottom:['qa','offset']},
  {title:['Pack & store','포장·보관'],short:['Pack','포장'],top:[],bottom:['exceptions']},
  {title:['Customer delivery','고객 인도'],short:['Ship','납품'],top:['cost'],bottom:['service']}
];
const prepOrder = ['bom','cad','route','fixture','nc','release','layout'];
const pLabels = {
  receive:['Receiving','소재 입고'],raw:['Raw stock','소재 보관'],supply:['Line feed','라인 공급'],
  cnc:['Machining','가공·조립'],wip:['WIP buffer','재공품'],inspect:['Inspection','검사·측정'],
  pack:['Packing','포장·라벨'],fg:['Finished stock','완제품 보관'],ship:['Dispatch','출하'],customer:['Customer','고객 인수'],
  orders:['Sales orders','수요·수주'],people:['Crew & safety','인력·안전'],cost:['Costing','원가·회계'],
  buy:['Buy','구매·발주'],plan:['Schedule','생산계획'],mes:['MES dispatch','MES 작업지시'],
  scada:['SCADA','설비 신호'],maint:['Service','설비 보전'],exceptions:['Exceptions','예외·변경 승인'],
  kpi:['OEE & losses','OEE·손실'],qa:['Lot release','품질 판정'],service:['Customer quality','고객 품질'],
  improve:['Replan & improve','재계획·개선'],offset:['NC correction draft','NC 보정 초안'],
  bom:['Item & BOM','품목·BOM'],cad:['CAD & specs','CAD·사양'],route:['Routing','공정 설계'],
  fixture:['Fixtures & tools','지그·공구'],nc:['CAM & NC','CAM·NC'],release:['Release','양산 승인'],layout:['Layout study','배치 시뮬레이션']
};
const pNotes = {
  orders:['Qty & due dates','수량·납기'],people:['Shift qualifications','교대·작업 자격'],cost:['Production costs','생산원가 배부'],
  buy:['PO','발주서'],plan:['MRP','자재 소요'],mes:['Order & recipe','지시 번호·가공 조건'],scada:['Stops & cycles','가동·정지 이력'],
  maint:['Alarms','알람 조치'],exceptions:['Change control','특채·변경 이력'],kpi:['Loss analysis','손실 원인'],qa:['Pass / hold','합격·보류'],
  service:['Claims & returns','클레임·반품'],improve:['Corrective action','개선 조치'],offset:['Measured deviation','실측 편차 반영'],
  bom:['Part data','기준정보'],cad:['Part revision','도면 리비전'],route:['Process sequence','공정 순서'],fixture:['Datum & tool IDs','기준면·공구 번호'],
  nc:['Toolpaths','공구경로'],release:['Sign-off','기술 승인'],layout:['Capacity & CT','생산능력·CT']
};
const pOwners = [
  {title:['Sales','영업'],items:['orders']},{title:['HR & safety','인사·안전'],items:['people']},
  {title:['Finance','재무'],items:['cost']},{title:['Purchasing','구매'],items:['buy']},
  {title:['Planning','생산관리'],items:['plan','mes']},{title:['Materials','자재'],items:['receive','raw']},
  {title:['Logistics','물류'],items:['supply','pack','fg','ship']},{title:['Production','생산'],items:['cnc','wip','exceptions']},
  {title:['Equipment','설비보전'],items:['scada','maint']},{title:['Quality','품질'],items:['inspect','qa','kpi','service']},
  {title:['Engineering','생산기술'],items:[...prepOrder,'improve','offset']}
];
const ownerName=n=>tr(pOwners.find(row=>row.items.includes(n.id)).title);
const stageOf=id=>{const i=productOrder.indexOf(id);return i>=0?Math.floor(i/2):stations.findIndex(s=>[...s.top,...s.bottom].includes(id));};
const xStage=i=>192+i*116;
const pMid=258;
const titleAt=(id)=>tr(pLabels[id]);
const ptText=(x,y,t,cls,anchor='middle')=>'<text class="'+cls+'" x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+escapeHtml(t)+'</text>';
const ptRect=(x,y,w,h,cls,rx=7)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" class="'+cls+'"/>';
const valueLocations={
  orders:[263,88,176],people:[483,88,186],cost:[1173,88,180],
  buy:[192,168,92],plan:[308,168,96],mes:[472,168,176],
  maint:[416,386,94],scada:[540,386,104],exceptions:[936,386,186],
  kpi:[511,460,162],qa:[815,460,129],service:[1209,460,161],
  improve:[493,534,197],offset:[713,534,193],
  ...Object.fromEntries(prepOrder.map((id,i)=>[id,[221+i*165,651,137]]))
};
const processLanes=[
  [51,126,['Sales & admin','영업·경영'],['Demand','수요·기준']],
  [126,209,['Buy & plan','구매·생산관리'],['Instructions','계획·지시']],
  [209,350,['Product','실물 흐름'],['Material → goods','소재 → 완제품']],
  [350,423,['Shop floor','생산·보전'],['Machine data','설비·예외']],
  [423,497,['Quality','품질관리'],['Results','검사·실적']],
  [497,573,['Engineering','생산기술'],['Feedback','보정·개선']]
];
// Never project an off-column link onto a different stage. Non-local links are listed by name.
const infoSegments={
  demand:[[308,114],[308,140]],replenish:[[258,168],[240,168]],dispatch:[[358,168],[382,168]],
  inboundInfo:[[192,194],[192,223]],inventoryReturn:[[308,223],[308,195]],
  pickRequest:[[424,194],[424,223]],machineInstruction:[[540,194],[540,223]],
  equipment:[[540,338],[540,359]],maintAlert:[[486,386],[465,386]],
  scadaOEE:[[540,412],[540,433]],inspectQuality:[[801,338],[801,433]],measureNC:[[743,338],[743,507]],
  exceptionQuality:[[860,434],[860,412]],feedback:[[540,486],[540,507]],
  qualityShip:[[882,460],[1093,460],[1093,338]],
  operatorTraining:[[578,88],[624,88]],costEvents:[[1035,88],[1081,88]],
  orderRelease:[[581,168],[562,168]],
  lotProgress:[[674,223],[674,188]],stockPlan:[[1004,223],[1004,188]],deliveryReceipt:[[1120,223],[1120,188]],qualityCustomer:[[1209,486],[1209,512]],
  shopReplan:[[392,534],[350,534]],ncApproval:[[812,534],[860,534]],
  engineeringBOM:[[315,651],[292,651]],geometry:[[457,651],[480,651]],routeFixture:[[622,651],[645,651]],
  toolNC:[[787,651],[810,651]],ncRelease:[[952,651],[975,651]],layoutRelease:[[1140,651],[1117,651]]
};
// Tags name remote endpoints. They are references to real links, not extra operations.
const remoteEndpoints={
  operatorTraining:['release',692,88,130],costEvents:['kpi',967,88,130],
  orderRelease:['release',621,168,76],
  lotProgress:['plan',710,168,90],stockPlan:['plan',1001,168,105],deliveryReceipt:['orders',1130,168,128],qualityCustomer:['improve',1209,534,166],
  shopReplan:['plan',281,534,132],ncApproval:['release',928,534,130]
};
const compactDirect = Object.keys(infoSegments);
const pConnections = [...productLinks,...compactDirect.map(id=>edgeById[id])];
const pLines = Object.fromEntries(productLinks.map((e,i)=>[e.id,[[xStage(i)+35,pMid],[xStage(i+1)-35,pMid]]]));
const vLineMap = {...pLines,...infoSegments};
const pOwnerBadge = n=>'<span class="p-dept">'+escapeHtml(ownerName(n))+'</span>';
function streamGroup(item,model,cls,content){
  const key=keyOf(item),held=selectedItem(),active=model.active.perItem[key],original=model.baseline.perItem[key];
  const lab=(item.from?linkName(item)+' · '+tr(item.payload)+' · '+c(active.auto?'automatic':'manual'):ownerName(item)+' · '+plainName(item))+
    ' · '+m(original.minutes)+' → '+m(active.minutes);
  return '<g class="p-pick '+cls+(held===item?' p-selected':'')+'" role="button" data-pick="'+key+'" tabindex="0" aria-pressed="'+(held===item)+
    '" aria-label="'+escapeHtml(lab)+'"><title>'+escapeHtml(lab)+'</title>'+content+'</g>';
}
function streamArrow(edge,model) {
  const active=model.active.perItem[keyOf(edge)];
  const pts=vLineMap[edge.id];
  const shape='M'+pts.map(pt=>pt.join(' ')).join(' L');
  const draw='<path class="p-halo" d="'+shape+'"/><path class="p-stroke" d="'+shape+'"/><path class="p-hit" d="'+shape+'"/>';
  const port=remoteEndpoints[edge.id];
  let endpoint='';
  if(port){
    const [id,x,y,w]=port;
    endpoint=ptRect(x-w/2,y-18,w,36,'p-port',9)+ptText(x,y+5,titleAt(id),'p-port-label');
  }
  return streamGroup(edge,model,'p-line '+edge.type+(active.auto?' automatic':''),draw+endpoint);
}
function streamCell(n,model){
  const [x,y,w]=valueLocations[n.id],active=model.active.perItem[keyOf(n)];
  const desc=state.times?m(active.minutes):tr(pNotes[n.id]);
  const text=ptText(x,y-2,titleAt(n.id),'p-name')+ptText(x,y+17,desc,'p-caption'+(state.times?' p-duration':''));
  return streamGroup(n,model,'p-cell',ptRect(x-w/2,y-24,w,48,'p-cell-face',8)+text);
}
function streamProduct(n,i,model) {
  const x=xStage(i),external=!n,id=external?'customer':n.id;
  const time=state.times&&n;
  const symbol=external?'people':n.icon;
  const inside=time ? ptText(x,pMid+5,m(model.active.perItem[keyOf(n)].minutes),'p-event') :
    '<g transform="translate('+(x-16)+' '+(pMid-16)+') scale(1.333)"><path class="p-glyph" d="'+iconPaths[symbol]+'"/></g>';
  const draw='<circle class="p-disc" cx="'+x+'" cy="'+pMid+'" r="31"/>'+inside+
    ptText(x,312,titleAt(id),'p-product-label')+ptText(x,333,external?tr(['External','외부']):ownerName(n),'p-owner');
  if(external) return '<g class="p-client"><title>'+tr(['Customer receipt is outside the labor model.','고객 인수 구간은 공수와 자동화율 산정에서 제외됩니다.'])+
    '</title>'+draw+'</g>';
  return streamGroup(n,model,'p-product',draw+ptRect(x-54,222,108,114,'p-target',0));
}
function renderBands(){
  let out=ptRect(0,0,1300,706,'p-paper',0);
  processLanes.forEach(([start,stop,lbl,sub],i)=>{
    const y=(start+stop)/2;
    out+=ptRect(0,start,1300,stop-start,i===2?'p-middle':i%2?'p-odd':'p-even',0);
    out+=ptRect(0,start,134,stop-start,i===2?'p-core-key':'p-axis-bg',0);
    out+=ptText(67,y-2,tr(lbl),'p-axis'+(i===2?' p-core-label':''))+ptText(67,y+18,tr(sub),'p-axis-note');
    out+='<line class="p-gridline" x1="0" x2="1300" y1="'+stop+'" y2="'+stop+'"/>';
  });
  out+=ptText(67,31,tr(['Teams','담당 부서']),'p-axis');
  stations.forEach((s,i)=>{
    const x=134+i*232,chosen=i===state.phase;
    out+='<line class="p-divide" x1="'+x+'" x2="'+x+'" y1="2" y2="574"/>';
    if(chosen)out+=ptRect(x+1,51,230,521,'p-column-highlight',0);
    out+=ptRect(x+6,7,220,37,'p-stage'+(chosen?' is-chosen':''),7)+ptText(x+34,31,'0'+(i+1),'p-number')+
      ptText(x+126,32,tr(s.title),'p-stage-name');
  });
  out+='<path class="p-end" d="M1155 258H1200"/>';
  out+=ptText(67,622,tr(['Engineering','생산기술']),'p-axis')+ptText(67,645,tr(['Shared setup','공통 준비']),'p-axis-note')+
    ptText(67,668,tr(['All stages','전 공정']),'p-axis-note');
  out+=ptText(153,606,tr(['Production preparation across all stages','전 공정 공통 업무 · 양산 준비']),'p-prep','start')+
    ptText(1280,606,tr(['The released process feeds MES dispatch.','양산 승인 후 MES에 작업 기준 전달']),'p-prep-note','end');
  return out;
}
function focusSet(item){
  const ids=new Set();
  if(!item)return ids;
  ids.add(keyOf(item));
  edges.filter(e=>focusedBySelection(e,item)).forEach(e=>{
    ids.add(keyOf(e));ids.add('node:'+e.from);ids.add('node:'+e.to);
  });
  return ids;
}
function lightStream(item){
  const keys=focusSet(item);
  const p=$('process-map');
  p.classList.toggle('p-tracing',!!item);
  p.querySelectorAll('[data-pick]').forEach(el=>{
    const n=itemForKey(el.dataset.pick);
    const local=n.from?[stageOf(n.from),stageOf(n.to)]:[stageOf(n.id)];
    const touches=state.phase===null||local.includes(state.phase)||(local.every(v=>v===-1));
    const faded=item?!keys.has(el.dataset.pick):!touches && !(n.from?n.type===M:productOrder.includes(n.id));
    el.classList.toggle('p-faint',faded);
    el.classList.toggle('p-near',!!item&&keys.has(el.dataset.pick));
    el.classList.toggle('p-active',item===n);
  });
}
function clearProcessHover(){
  if(state.view==='process' && !compact.matches)lightStream(selectedItem());
}
function previewProcess(el){
  if(filmState.open||orgOn())return;
  if(state.view!=='process'||compact.matches||state.selection||!currentModel)return;
  const n=el?itemForKey(el.dataset.pick):null;
  lightStream(n);
  renderQuick(n,currentModel,!!n);
}
$('process-map').addEventListener('pointerover',ev=>{
  if(ev.pointerType!=='mouse')return;
  const el=ev.target.closest('[data-pick]');
  if(el!==ev.relatedTarget?.closest?.('[data-pick]'))previewProcess(el);
});
$('process-map').addEventListener('pointerleave',()=>previewProcess(null));
$('process-map').addEventListener('focusin',ev=>{
  if(ev.target.matches(':focus-visible'))previewProcess(ev.target.closest('[data-pick]'));
});
$('process-map').addEventListener('focusout',ev=>{
  if(!$('process-map').contains(ev.relatedTarget))previewProcess(null);
});
$('process-map').addEventListener('click',ev=>{
  if(!ev.target.closest('[data-pick]') && state.selection)clearSelection();
});
function streamNote(){
  return tr(['Customer receipt is outside the model. All 44 in-plant handoffs count.','고객 인수는 산정에서 제외하고 공장 내 연결 44개를 모두 계산합니다.']);
}
function renderProcess(model){
  const mobile=compact.matches;
  const selected=selectedItem();
  const drawn=pConnections.filter(visibleType);
  if(orgOn()){
    if(!mobile)orgMaterial(model);
    renderTransfers(model);
    return;
  }
  $('process-map').setAttribute('viewBox','0 0 1300 706');
  if(!mobile){
    $('p-lanes').innerHTML=renderBands();
    $('p-lines').innerHTML=drawn.map(e=>streamArrow(e,model)).join('');
    $('p-tasks').innerHTML=productOrder.map((id,i)=>streamProduct(nodeById[id],i,model)).join('')+
      streamProduct(null,9,model)+Object.keys(valueLocations).map(id=>streamCell(nodeById[id],model)).join('');
    lightStream(selected);
  } else renderStation(model);
  const count=drawn.length;
  const foot=mobile?'':tr([count+' links shown · select a task to see its handoffs below',count+'개 연결 표시 · 업무를 누르면 아래에 관련 연결이 표시됩니다.']);
  $('p-foot').innerHTML=(foot?'<span>'+foot+'</span>':'')+'<span>'+streamNote()+'</span>';
  renderTransfers(model);
}
function mobileTask(id,model){
  const n=nodeById[id],sel=selectedItem()===n;
  return '<button class="p-mini-task" type="button" data-pick="'+keyOf(n)+'" aria-pressed="'+sel+'">'+
    pOwnerBadge(n)+'<span class="p-mini-copy"><b>'+escapeHtml(titleAt(id))+'</b><small>'+
    (state.times?m(model.active.perItem[keyOf(n)].minutes):escapeHtml(tr(pNotes[id])))+'</small></span><span aria-hidden="true">›</span></button>';
}
function mobileProduct(id,model){
  const n=nodeById[id];
  const text=icon(n?n.icon:'people','area-icon')+'<b>'+escapeHtml(titleAt(id))+'</b><small>'+
    (n?(state.times?m(model.active.perItem[keyOf(n)].minutes):ownerName(n)):c('external'))+'</small>';
  return n?'<button type="button" class="p-mini-part" data-pick="'+keyOf(n)+'" aria-pressed="'+(selectedItem()===n)+'">'+text+'</button>':
    '<div class="p-mini-part p-mini-client">'+text+'</div>';
}
function mobileArrow(e,model){
  if(!e)return '<span class="p-outgoing" aria-hidden="true">→</span>';
  const auto=model.active.perItem[keyOf(e)].auto;
  return '<button type="button" data-pick="'+keyOf(e)+'" class="p-mini-arrow '+(auto?'automatic':'')+
    '" aria-label="'+escapeHtml(linkName(e)+' · '+c(auto?'automatic':'manual'))+'" aria-pressed="'+(selectedItem()===e)+'"><span aria-hidden="true">→</span>'+
    tr(auto?['Auto','자동']:['Manual','수동'])+'</button>';
}
function renderStation(model,phase=state.phase){
  const i=phase??0,stage=stations[i],j=i*2,bridge=productLinks[j+1];
  const keep=$('p-compact').querySelector('.p-mobile-setup')?.open;
  const group=(list,t)=>list.length?'<div class="p-mini-section"><h5>'+t+'</h5>'+list.map(id=>mobileTask(id,model)).join('')+'</div>':'';
  const link=bridge?'<button class="p-mini-next" type="button" data-pick="'+keyOf(bridge)+'">'+
    statusDot(model.active.perItem[keyOf(bridge)].auto)+tr(['To ','다음 · '])+escapeHtml(titleAt(bridge.to))+
    ' →</button>':'';
  const up=group(stage.top,i===4 ? tr(['Cost accounting','원가 정산']):tr(['Inputs & instructions','입력·작업 지시']));
  const down=group(stage.bottom,tr(['Results & feedback','실적·판정·조치']));
  const marker=([id,symbol,en,ko])=>{
    const edge=edgeById[id],auto=model.active.perItem[keyOf(edge)].auto;
    return '<button class="p-info-mini '+(auto?'automatic':'')+'" type="button" data-pick="'+keyOf(edge)+
      '" aria-label="'+escapeHtml(linkName(edge)+' · '+c(auto?'automatic':'manual'))+'" aria-pressed="'+(selectedItem()===edge)+
      '"><span aria-hidden="true">'+symbol+'</span>'+tr([en,ko])+'</button>';
  };
  const infoAbove=[
    [['inboundInfo','↓','PO','발주서'],['inventoryReturn','↑','Stock','재고량']],
    [['pickRequest','↓','Pick list','소재 호출'],['machineInstruction','↓','Order','작업지시']],
    [['lotProgress','↑','WIP → Planning','재공 현황 → 생산관리']],
    [['stockPlan','↑','Stock → Planning','완제품 재고 → 생산관리']],
    [['deliveryReceipt','↑','Dispatch → Sales','출하 확정 → 영업']]
  ];
  const infoBelow=[[],[['equipment','↓','State','가동 상태']],
    [['inspectQuality','↓','Results','측정 결과'],['measureNC','↓','Deviation','편차']],
    [], [['qualityShip','↑','Quality clearance','품질팀 출하 승인']]];
  const marks=a=>a.length?'<div class="p-info-marks">'+a.map(marker).join('')+'</div>':'';
  const route=marks(infoAbove[i])+'<div class="p-mini-core">'+mobileProduct(productOrder[j],model)+mobileArrow(productLinks[j],model)+
     mobileProduct(productOrder[j+1]||'customer',model)+'</div>'+marks(infoBelow[i]);
  const summary='<div class="p-mini-head"><span>0'+(i+1)+' / 05</span><strong>'+tr(stage.title)+'</strong></div>';
  const advance='<div class="p-move">'+(i?'<button type="button" data-phase="'+(i-1)+'">‹ '+tr(stations[i-1].short)+'</button>':'<span></span>')+
      (i<4?'<button type="button" data-phase="'+(i+1)+'">'+tr(stations[i+1].short)+' ›</button>':'<button type="button" data-phase="0">'+tr(['To start','처음으로'])+' ↺</button>')+'</div>';
  $('p-compact').innerHTML=summary+up+route+link+down+advance+
    '<details class="p-mobile-setup" '+(keep?'open':'')+'><summary>'+c('techCommon')+'</summary>'+prepOrder.map(id=>mobileTask(id,model)).join('')+'</details>';
}
function transferList(model,records,selected) {
  return records.map(edge=>{
    const id=keyOf(edge),active=model.active.perItem[id];
    const auto=active.auto,src=nodeById[edge.from],dst=nodeById[edge.to];
    const pair=ownerName(src)+' → '+ownerName(dst);
    return '<button type="button" class="p-transfer '+(auto?'automatic':'')+'" data-pick="'+id+'" aria-pressed="'+(selected===edge)+'">'+
      '<div class="p-transfer-title"><span>'+escapeHtml(pair)+'</span><b>'+escapeHtml(linkName(edge))+'</b></div>'+
      '<span class="p-payload">'+escapeHtml(tr(edge.payload))+'</span>'+
      '<span class="p-kind">'+statusDot(auto)+typeName(edge)+' · '+c(auto?'automatic':'manual')+'</span>'+
      '<span class="p-trans-time">'+timeChange(edge,model)+'</span></button>';
  }).join('');
}
function renderTransfers(model) {
  const index=$('process-index'),item=selectedItem(),area=state.phase;
  const scope=item?nameFor(item):(area===null?c('processStart'):tr(stations[area].title));
  const group=edges.filter(e=>visibleType(e)&&(item?focusedBySelection(e,item):
    (area===null||stageOf(e.from)===area||stageOf(e.to)===area)));
  const expanded = index.querySelector('details')?.open && index.dataset.scope==='all';
  const opened=!!item || (expanded && !item && area===null);
  index.dataset.scope=item?'pick':area===null?'all':'phase';
  const title=tr(['Handoffs by team','부서별 연결 내역'])+' · '+escapeHtml(scope);
  const more=group.length===edges.length?'':'<button class="small-button" type="button" data-all-transfers="yes">'+c('allTrace')+'</button>';
  const noData='<p class="micro">'+c('noRows')+'</p>';
  index.innerHTML='<details '+(opened?'open':'')+'><summary>'+title+' <span class="p-total">'+group.length+'</span></summary>'+
    '<div class="p-index-bar"><span>'+tr(['Source → destination · handoff · L1 vs current time per event','보내는 업무 → 받는 업무 · 전달 내용 · L1 대비 현재 건당 시간'])+'</span>'+more+'</div>'+
    '<div class="p-records">'+(transferList(model,group,item)||noData)+'</div></details>';
}

const casesShown={
  1:['A planner checks stock, calls the shop floor and rewrites the schedule and material requests.','생산관리자가 재고와 설비 여력을 확인하고 작업 순서와 자재 요청을 직접 바꿉니다.'],
  2:['Live stock and machine data help the planner decide which orders to move. The planner still revises the schedule.','시스템에 재고와 설비 현황이 바로 표시됩니다. 담당자는 이 정보를 보고 작업 순서를 조정합니다.'],
  3:['Once the planner revises the schedule, the system sends work orders to the shop floor and updates material requests.','담당자가 생산계획을 바꾸면 시스템이 현장에 작업지시를 전달하고 자재 요청을 갱신합니다.'],
  4:['The system compares schedules against available stock and machine capacity. A planner approves the best feasible option.','시스템이 재고와 설비 여력을 반영해 여러 일정을 비교합니다. 담당자는 납기를 맞출 수 있는 안을 승인합니다.'],
  5:['Within approved limits, the system updates work orders and material requests. People handle exceptions such as shortages.','승인된 범위에서는 시스템이 작업지시와 자재 요청을 자동으로 바꿉니다. 자재 부족 등 예외는 담당자가 처리합니다.']
};
const pathMode = l=>l===1?'reference':'full';
const atLevel = l=>state.guided ? pathMode(l) : state.mode;
function renderStory(model=compare()){
  const l=state.level, pathway=state.guided, example=replays[1].sequence;
  $('s-board').dataset.scene=String(l);
  $('s-tabs').querySelectorAll('button[data-scene]').forEach(b=>{
    const stage=Number(b.dataset.scene);
    b.setAttribute('aria-pressed',String(stage===l && state.mode===pathMode(l)));
    b.title=tr(casesShown[stage]);
  });
  $('flow-stages').querySelectorAll('button').forEach((b,i)=>{
    const active=state.view==='process'&&(compact.matches ? (state.phase??0)===i : state.phase===i);
    b.setAttribute('aria-pressed',String(active));
    b.title=active&&!compact.matches ? c('processStart') : tr(stations[i].title);
    if(i<4){
      const link=productLinks[2*i+1],auto=model.active.perItem[keyOf(link)].auto;
      b.parentElement.classList.toggle('manual',!auto);
      b.parentElement.querySelector('.story-connector').title=linkName(link)+' · '+c(auto?'automatic':'manual');
    }
  });
  $('s-label').textContent=(pathway?tr(pathLabels[l]):tr(modes[state.mode].name))+' · L'+l;
  $('s-decision').textContent=tr(casesShown[l]);
  const suffix=tr([' min','분']);
  const start=replayFor(example,model.baseline),end=replayFor(example,model.active);
  const fmt=m=>(Number.isInteger(m)?num(m):decimal(m))+suffix;
  $('s-time').innerHTML=(Math.abs(start-end)<.05?'':'<small>'+fmt(start)+'</small><i aria-hidden="true">→</i>')+'<span>'+fmt(end)+'</span>';
  $('active-test').dataset.scene=String(l);
}
function guidedChoice(l) {
  state.level=l;
  state.mode=pathMode(l);
  state.guided=true;
}
function setStory(level){
  if(![1,4,5].includes(level))return;
  stopPlay();
  guidedChoice(level);
  render('[data-scene="'+level+'"][aria-controls="factory"]');
}
function setComparison(open){
  $('advanced').hidden=!open;
  $('open-compare').setAttribute('aria-expanded',String(open));
}
function usePreset(level){
  stopPlay();
  // The fixed annual estimate uses its original inputs. Keep any edits available for restoration.
  if(Object.keys(state.overrides).length || state.annualFte!==1600 || Object.keys(defaultReserve).some(k=>defaultReserve[k]!==state.reserve[k])){
    state.savedInputs={overrides:state.overrides,reserve:state.reserve,annualFte:state.annualFte,case:state.case};
  }
  state.overrides={}; state.reserve={...defaultReserve}; state.annualFte=1600;
  guidedChoice(level);
  state.phase=state.domain=state.selection=state.area=state.areaNode=null;
  state.compactMap=false;
  state.case='mixed'; state.view='process'; state.times=false;
  state.filter='all';
  setComparison(false);
}
function showRoute(hash,scroll=true){
  if(hash==='#workforce')hash='#team-tasks'; // Preserve older bookmarks.
  const target=hash&&/^#[a-z0-9-]+$/.test(hash)?$(hash.slice(1)):null;
  const nav=hash==='#submission-impact'||hash==='#landing'?'#submission-impact':hash==='#pilot'?'#pilot':
    ['#impact','#capacity','#workflow-tests','#assumptions','#method','#results'].includes(hash)?'#impact':'#factory';
  $('top-nav').querySelectorAll('a').forEach(a=>{
    if(a.hash===nav)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
  if(hash==='#team-tasks'){
    finishOrg();
    if(!orgOn())orgActivate(0);
    $('team-tasks').open=true;
    renderReviews(lanePaths[orgState.path]);
  }
  if(hash==='#workflow-tests'){
    const sample=$('replays').querySelectorAll('details')[1];
    if(sample)sample.open=true;
  }
  if(hash==='#assumptions')$('assumptions').open=true;
  if(!scroll)return;
  const position=()=>{
    if(!target||target.id==='top')window.scrollTo({top:0,behavior:'instant'});
    else if(hash==='#team-tasks'){
      // Keep the cause and the highlighted workflow in the same viewport when possible.
      const org=$('org').getBoundingClientRect(), panel=target.getBoundingClientRect();
      const y=Math.max(org.top-100, Math.min(panel.top-100, panel.bottom-innerHeight+24));
      window.scrollBy({top:y,behavior:'instant'});
    }
    else target.scrollIntoView({block:'start',behavior:'instant'});
  };
  if(hash==='#team-tasks'&&document.readyState!=='complete'){
    // Native fragment positioning can happen after the initial draw.
    window.addEventListener('load',()=>requestAnimationFrame(()=>{
      if(['#team-tasks','#workforce'].includes(location.hash)&&target.open)position();
    }),{once:true});
  }else requestAnimationFrame(position);
}
function gotoSection(hash) {
  if(location.hash===hash)showRoute(hash);
  else location.hash=hash;
}
window.addEventListener('hashchange',()=>showRoute(location.hash));
document.addEventListener('click',event=>{
  const a=event.target.closest('a[href^="#"]');
  if(!a||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  gotoSection(a.getAttribute('href'));
});
const pathLabels=[null,['Before Flowmatic','도입 전'],['Planning & stock','계획·재고 연동'],['Connected production','생산 연동'],['Optimization target','통합 최적화 목표'],['Autonomy target','자율 운영 목표']];
// Interface requirements are explicit even when a scene illustrates only the software side.
const moduleGroups=[
 ['cad route volume geometry',['Process planning · STEP','공정 설계 · STEP'],['Use drawing revisions and production targets to draft a route.','도면 버전과 목표 물량을 바탕으로 공정 순서를 제안합니다.']],
 ['fixture bom routeFixture engineeringBOM',['Fixture design · BOM','지그 설계 · BOM'],['Reuse the approved geometry for fixture design. Item revisions must match the master data.','승인한 형상을 지그 설계에 재사용합니다. 품목과 개정 번호는 기준정보와 맞춰야 합니다.']],
 ['nc toolNC',['NC generation · Tooling','NC 생성 · 공구 관리'],['Apply the tool list and setup data to an NC draft for verification.','공구 목록과 셋업 정보를 NC 초안에 반영해 검증합니다.']],
 ['layout routeLayout',['Line layout · Cell simulation','라인 배치 · 셀 시뮬레이션'],['Compare layouts against station cycle times and staffing constraints.','공정별 작업 시간과 인력 제약을 반영해 배치안을 비교합니다.']],
 ['orders buy receive raw demand replenish inboundInfo inventoryReturn stockPlan masterPlan',['Production planning · ERP link','생산관리 · ERP 연동'],['Match item, order and inventory records with the existing ERP before calculating shortages.','기존 ERP의 품목·주문·재고 정보를 대조해 부족 수량을 계산합니다.']],
 ['plan improve routingPlan shopReplan feedback downtimeReview',['Production planning · Replanning','생산관리 · 재계획'],['Use verified capacity and loss data to compare schedules. Exceptions go to a planner.','생산능력과 손실 데이터를 반영해 일정을 비교합니다. 예외는 담당자가 판단합니다.']],
 ['mes dispatch orderRelease pickRequest machineInstruction',['Production orders · MES link','작업지시 · MES 연동'],['Match released revisions with orders and machine IDs. Execution requires an on-site interface.','승인한 버전과 지시 수량을 설비별로 연결합니다. 현장 실행에는 설비·MES 연동이 필요합니다.']],
 ['supply pack fg ship putaway linePick sampleMove inspectionStock packStock outbound',['Material flow · Logistics integration','물류 흐름 · 이송 시스템 연동'],['Model the move and destination. Physical transfer requires compatible equipment and on-site validation.','이동 경로와 목적지를 정합니다. 실제 이송에는 연동 가능한 장비와 현장 검증이 필요합니다.']],
 ['cnc unload feed',['Cell digital twin · Robotics','가공셀 디지털트윈 · 로봇 연동'],['Simulate load and unload steps. Physical operation requires cell integration and commissioning.','투입·배출 순서를 모의 실행합니다. 실제 가동에는 로봇과 가공셀 연동 및 시운전이 필요합니다.']],
 ['wip lotProgress',['Production history · LOT tracking','생산 이력 · LOT 추적'],['Send validated completion events to the scheduler as quantities change.','검증한 LOT 완료 신호를 생산계획으로 전달해 잔여 수량을 갱신합니다.']],
 ['scada kpi maint equipment scadaOEE maintAlert',['SCADA · Operations dashboard','SCADA · 운영 대시보드'],['Map the machine states to events. OEE also needs quantity and quality data.','설비 상태를 이벤트로 기록합니다. 종합설비효율을 계산하려면 생산 수량과 품질 정보도 필요합니다.']],
 ['qa inspect inspectQuality qualityOEE qualityShip',['Quality dashboard · LOT history','품질 대시보드 · LOT 이력'],['Match measurements and decisions with LOTs. Shipping follows the plant’s release rules.','측정값과 검사 판정을 LOT별로 연결합니다. 출하는 현장의 승인 기준을 따릅니다.']],
 ['offset measureNC',['Measurement · NC correction','측정 · NC 보정'],['Compare nominal and measured values and draft an NC correction. An engineer approves release.','도면과 실측값을 대조해 NC 보정안을 작성합니다. 양산 적용은 기술자가 승인합니다.']],
 ['release ncApproval ncRelease layoutRelease operatorTraining people exceptions exceptionQuality',['Review and release · Human decision','검토·승인 · 담당자 판단'],['Flowmatic can present the evidence. A named reviewer remains responsible for the decision.','Flowmatic은 검토에 필요한 자료를 모읍니다. 최종 판단과 승인은 담당자가 맡습니다.']],
 ['cost service deliveryReceipt qualityCustomer costEvents',['Business systems · ERP / QMS link','업무 시스템 · ERP·품질 시스템 연동'],['A site-specific interface is needed to reconcile operations with existing business records.','현장 기록과 기존 업무 시스템의 정보를 대조하려면 사업장별 연동이 필요합니다.']]
];
function filmNote(item){
  const group=moduleGroups.find(g=>g[0].split(' ').includes(item.id));
  if(!group)return '';
  const chapters=scenes.map((s,i)=>[s,i]).filter(([s])=>item.from?s.id===item.id:[edgeById[s.id].from,edgeById[s.id].to].includes(item.id));
  if(item.id==='ncApproval')chapters.push([scenes[6],6]);
  const jumps=chapters.map(([s,i])=>'<button type="button" data-film="chapter" data-frame="'+i+'" class="ft-jump">▶ '+tr(s.tab).replace('|',' ')+' '+tr(['demo','시연'])+'</button>').join('');
  return '<div class="ft-note"><b>Flowmatic OS · '+tr(group[1])+'</b><span>'+tr(group[2])+'</span>'+jumps+'</div>';
}

// Each scene binds a product demonstration to an actual edge, not to a separate model.
// Short excerpts of the Flowmatic V28 demonstration, requested when a scene is selected.
const filmAssets={
  "equipment": {
    "src": "/media/order-workflow/equipment.mp4",
    "poster": "/media/order-workflow/equipment.jpg"
  },
  "geometry": {
    "src": "/media/order-workflow/geometry.mp4",
    "poster": "/media/order-workflow/geometry.jpg"
  },
  "lotProgress": {
    "src": "/media/order-workflow/lotProgress.mp4",
    "poster": "/media/order-workflow/lotProgress.jpg"
  },
  "measureNC": {
    "src": "/media/order-workflow/measureNC.mp4",
    "poster": "/media/order-workflow/measureNC.jpg"
  },
  "routeFixture": {
    "src": "/media/order-workflow/routeFixture.mp4",
    "poster": "/media/order-workflow/routeFixture.jpg"
  },
  "shopReplan": {
    "src": "/media/order-workflow/shopReplan.mp4",
    "poster": "/media/order-workflow/shopReplan.jpg"
  },
  "unload": {
    "src": "/media/order-workflow/unload.mp4",
    "poster": "/media/order-workflow/unload.jpg"
  }
};
const scenes=[
  {id:'geometry',tab:['Route','공정|설계'],title:['Process planning · STEP','공정 설계 · STEP 형상 분석'],
   before:['An engineer copies machining data from the drawing.','기술자가 도면을 보고 가공 조건을 옮겨 적습니다.'],
   after:['Flowmatic reads the STEP model and proposes a machining sequence.','STEP 형상에서 가공할 면을 찾아 공정 순서를 제안합니다.']},
  {id:'routeFixture',tab:['Jigs','지그|설계'],title:['Fixture design · BOM','지그 설계 · 부품표 생성'],
   before:['The designer re-enters the datums and clamping points.','설계자가 기준면과 고정 위치를 다시 입력합니다.'],
   after:['Flowmatic reuses the setup to draft a jig and a parts list.','공정 설계의 고정 조건으로 지그 초안과 부품표를 만듭니다.']},
  {id:'shopReplan',tab:['Plan','생산|계획'],title:['Production planning · Reallocation','생산관리 · 병목 공정 재계획'],
   before:['A planner compares station times and revises the schedule.','담당자가 공정별 시간을 비교해 작업 일정을 다시 짭니다.'],
   after:['Flowmatic compares output before and after moving work from P02 to P03.','P02 작업을 P03으로 옮기기 전후의 생산량을 비교해 대안을 제시합니다.']},
  {id:'lotProgress',tab:['LOT','재공|추적'],title:['LOT tracking · Production status','생산 이력 · LOT 추적'],
   before:['The planner calls the line for a quantity update.','담당자가 현장에 남은 수량을 확인해 계획표에 옮깁니다.'],
   after:['Verified LOT completions update the remaining quantity in the plan.','LOT별 완료 신호를 받아 생산계획의 남은 수량을 갱신합니다.']},
  {id:'unload',tab:['Robot','로봇|이송'],title:['Cell digital twin · Robot transfer','가공셀 디지털트윈 · 로봇 이송'],
   before:['An operator takes the finished part to the next buffer.','작업자가 가공품을 꺼내 다음 공정의 대기 위치로 옮깁니다.'],
   after:['In the simulation, a robot moves the part when the cell is ready.','로봇이 준비 신호에 맞춰 가공품을 옮기는 과정을 모의 실행합니다.']},
  {id:'equipment',tab:['SCADA','설비|감시'],title:['Machine monitoring · SCADA','설비 모니터링 · SCADA'],
   before:['An operator watches the machine and logs each stop.','작업자가 설비를 보며 가동·정지 시각을 기록합니다.'],
   after:['Machine or camera signals mark run and stop times on the chart.','설비 신호나 카메라로 감지한 가동·정지 구간을 차트에 기록합니다.']},
  {id:'measureNC',tab:['NC','NC|보정'],title:['Inspection · NC correction draft','측정 · NC 보정안 생성'],
   before:['An engineer checks the error and requests a change.','기술자가 도면과 측정값을 대조해 보정 요청서를 씁니다.'],
   after:['Flowmatic drafts an NC change. An engineer approves it.','측정 편차로 NC 보정안을 만듭니다. 양산 적용은 담당자가 승인합니다.']}
];
// Short labels describe the mechanism passing information across each highlighted link.
const mechanisms={
 geometry:[1,['STEP import','STEP 형상 분석']],
 routeFixture:[1,['Fixture design','지그 설계']],
 shopReplan:[1,['Replanning','작업 재배치']],
 lotProgress:[2,['LOT tracking','LOT 추적']],
 unload:[1,['Robot transfer','로봇 이송']],
 equipment:[1,['SCADA','설비 감시']],
 measureNC:[2,['NC draft','NC 보정안']]
};
const filmState={open:false,index:0,wants:false,inView:false,after:null,loaded:'',timer:0,epoch:0,orb:null,scrub:false,retry:false,still:false,elapsed:0,clock:0};
const filmMotion=matchMedia('(prefers-reduced-motion: reduce)');
const filmIcons={play:'M5 3 17 10 5 17Z',pause:'M5 3h3.5v14H5zM11.5 3H15v14h-3.5z'};
const currentScene=()=>scenes[filmState.index];
function filmLabel(button,label){
  button.title=label;
  button.setAttribute('aria-label',label);
}
function filmButtons(){
  const t=filmState,playing=t.wants&&!t.retry;
  const toggle=tr(playing?['Pause demo','시연 일시정지']:['Play demo','시연 재생']);
  $('film-symbol').setAttribute('d',playing?filmIcons.pause:filmIcons.play);
  filmLabel($('film-play'),toggle);
  filmLabel($('film-time'),tr(['Seek in this scene','장면 내 재생 위치']));
  $('film-retry').hidden=!t.retry;
  $('film-retry').textContent='▶ '+tr(['Play demo','시연 재생']);
  const open=$('film-open');
  open.querySelector('b').textContent=tr(t.open?['Flowmatic OS demo','Flowmatic OS 시연']:['Watch module demos','모듈 시연 보기']);
  filmLabel(open,tr(t.open?['Replay the module tour','시연 처음부터 재생']:['Watch the seven module demos','7개 모듈 시연 보기']));
  for(const [name,copy] of Object.entries({prev:['Previous module','이전 모듈'],next:['Next module','다음 모듈'],zoom:['Enlarge video','영상 확대']}))
    filmLabel(document.querySelector('[data-film="'+name+'"]'),tr(copy));
  $('film-tabs').setAttribute('aria-label',tr(['Choose a module demo','모듈별 시연 선택']));
  $('film-exit').textContent=tr(['Explore map','맵 직접 탐색']);
  $('film-detail').textContent=tr(compact.matches?['Details','상세']:['View handoff ↗','연결 상세 ↗']);
  $('film-close').textContent=tr(['Close','닫기']);
  $('film-pop').setAttribute('aria-label',tr(['Module demo','모듈 시연']));
  if(!$('film-tabs').children.length) $('film-tabs').innerHTML=scenes.map((s,i)=>'<button type="button" data-film="chapter" data-frame="'+i+'"></button>').join('');
  Array.from($('film-tabs').children).forEach((btn,i)=>{
    const sc=scenes[i];
    btn.innerHTML=tr(sc.tab).split('|').map(x=>'<span>'+x+'</span>').join('');
    btn.setAttribute('aria-pressed',String(t.open&&t.index===i));
    filmLabel(btn,(i+1)+' · '+tr(sc.title));
  });
}
function highlightLink(){
  const graph=$('process-map'), t=filmState;
  graph.querySelectorAll('.ft-lit,.ft-hold').forEach(el=>el.classList.remove('ft-lit','ft-hold'));
  t.orb?.remove(); t.orb=null;
  if(!t.open)return;
  const edge=edgeById[currentScene().id],stage=mechanisms[edge.id][0];
  $('flow-stages').querySelectorAll('[data-station]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(stage===i)));
  if(compact.matches){
    // Use the same compact station diagram the reader can explore when the film is closed.
    const panel=$('p-compact');
    renderStation(currentModel,stage);
    const keys=['node:'+edge.from,'node:'+edge.to,'edge:'+edge.id];
    const focus=keys.map(k=>panel.querySelector('[data-pick="'+k+'"]'));
    for(const el of focus)el?.classList.add('ft-lit');
    if(prepOrder.includes(edge.from)){
      const box=document.createElement('div');
      box.className='p-mini-section ft-prep';
      box.innerHTML='<h5>'+tr(['Production engineering','생산기술 · 양산 준비'])+'</h5>';
      const arrow=document.createElement('button');
      arrow.type='button';arrow.className='ft-move';arrow.dataset.pick=keys[2];
      arrow.textContent='↓  '+tr(edge.payload);
      box.append(focus[0],arrow,focus[1]);
      panel.querySelector('.p-mini-head').after(box);
    }
    if(edge.id==='shopReplan'){
      const plan=document.createElement('button');plan.type='button';plan.className='ft-move';
      plan.dataset.pick=keys[2];plan.textContent=titleAt(edge.from)+' → '+titleAt(edge.to);
      focus[0]?.after(plan);
    }
    return;
  }
  const find=key=>graph.querySelector('[data-pick="'+key+'"]');
  const link=find('edge:'+edge.id);
  if(!link)return;
  link.classList.add('ft-lit');
  find('node:'+edge.from)?.classList.add('ft-lit');
  if(!remoteEndpoints[edge.id])find('node:'+edge.to)?.classList.add('ft-lit');
  if(edge.id==='measureNC')find('edge:ncApproval')?.classList.add('ft-hold');
  const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
  dot.setAttribute('r',4.4);dot.setAttribute('class','ft-orb');dot.setAttribute('aria-hidden','true');
  link.append(dot);
  t.orb=dot;
}
function filmPosition(){
  const t=filmState;
  if(!t.open)return;
  const v=$('film'),sc=currentScene(),seconds=t.still?t.elapsed:(t.loaded===sc.id?v.currentTime:0);
  const progress=Math.min(1,seconds/9);
  const after=seconds>=2.35;
  if(after!==t.after) {
    t.after=after;
    for(const el of [mapPanel,$('film-pop')])el.classList.toggle('is-auto',after);
    $('ft-state').textContent=after?tr(mechanisms[sc.id][1]):tr(['Manual','수동 처리']);
    $('ft-flag').textContent=tr(after?['Auto','자동']:['Manual','수동']);
    $('ft-flag').hidden=!after;
  }
  $('film-tabs').style.setProperty('--ft-elapsed',progress);
  if(!t.scrub)$('film-time').value=seconds;
  const phase=(seconds%1.45)/1.45;
  const glow=filmMotion.matches?0:Math.min(1,phase*10,(1-phase)*9);
  $('film-focus').style.setProperty('--ft-dot',(95*phase)+'%');
  $('film-focus').style.setProperty('--ft-glow',glow);
  if(t.orb){
    const [[x,y],[a,b]]=vLineMap[sc.id];
    t.orb.setAttribute('cx',x+(a-x)*phase*.93);
    t.orb.setAttribute('cy',y+(b-y)*phase*.93);
    t.orb.setAttribute('opacity',glow);
  }
}
function filmTick(){
  const t=filmState;
  t.timer=0;
  if(!t.open||document.hidden)return;
  if(t.still){
    if(!wantsFilm())return;
    const now=performance.now();
    if(t.clock>0)t.elapsed+=Math.min(.25,(now-t.clock)/1000);
    t.clock=now;
    if(t.elapsed>=9){
      if(t.index===scenes.length-1&&orgState.sequence&&!$('film-pop').open)orgAuto(1,true);
      else switchFilm(t.index+1,true);
      return;
    }
  }else if($('film').paused)return;
  filmPosition();
  t.timer=requestAnimationFrame(filmTick);
}
function filmFrame(){
  const t=filmState,sc=currentScene(),edge=edgeById[sc.id],key=keyOf(edge);
  const old=currentModel.baseline.perItem[key].minutes,now=currentModel.active.perItem[key].minutes;
  const minutes=value=>num(value,Number.isInteger(value)?0:1)+tr([' min','분']);
  $('film-title').textContent=tr(sc.title);
  $('film-count').textContent=String(t.index+1).padStart(2,'0')+' / 07';
  $('ft-source').dataset.pick='node:'+edge.from;
  $('ft-target').dataset.pick='node:'+edge.to;
  $('ft-source').textContent=titleAt(edge.from);
  $('ft-target').textContent=titleAt(edge.to);
  $('film-before').textContent=tr(sc.before);
  $('film-after').textContent=tr(sc.after);
  $('ft-old').textContent=tr(['Manual','수동']);
  $('ft-new').textContent=tr(['Auto','자동']);
  $('film-old').textContent=minutes(old);
  $('film-new').textContent=minutes(now);
  $('film-gain').textContent=old>0?tr([num((1-now/old)*100)+'% less',num((1-now/old)*100)+'% 절감']):'—';
  $('film-basis').textContent=tr(['Est. labor per handoff · L1 → L4 Full','연결 1건당 예상 공수 · 도입 전 L1 → L4 Full']);
  $('ft-method').textContent=sc.id==='measureNC'?tr(['NC release still requires human approval.','NC 보정안의 양산 적용은 담당자가 승인합니다.']):tr(['L4 map · One handoff changes at a time','L4 기능맵 · 강조한 연결만 도입 전후로 바뀝니다.']);
  $('ft-evidence').textContent=t.still?tr(['Still preview · Modeled time','정지 화면 시연 · 시간은 추정치']):tr(['V28 demo & simulation · Estimated time','V28 제품 시연·디지털트윈 · 시간은 추정치']);
  $('film').setAttribute('aria-label',tr(sc.title)+' · '+tr(sc.after));
  $('film-still').alt=tr(sc.title)+' · '+tr(sc.after);
  filmButtons();
  highlightLink();
  t.after=null;
  filmPosition();
}
function wantsFilm(){
  const t=filmState;
  return t.open&&t.wants&&(t.inView||$('film-pop').open)&&!document.hidden&&!t.scrub;
}
function filmBlocked(){
  const t=filmState;
  t.wants=false;t.retry=true;
  filmButtons();
}
function filmOnScreen(){
  if(!filmState.open)return false;
  if($('film-pop').open)return true;
  const r=$('film-card').querySelector('.ft-screen').getBoundingClientRect();
  const overlap=Math.min(r.bottom,window.innerHeight)-Math.max(r.top,0);
  return r.height>0&&overlap>=Math.min(48,r.height*.22);
}
function syncPlayback(){
  const t=filmState,v=$('film'),ticket=++t.epoch;
  t.inView=filmOnScreen();
  if(!wantsFilm()){v.pause();t.clock=0;return;}
  if(t.still){
    if(!t.timer)filmTick();
    return;
  }
  if(!v.paused&&!v.ended)return;
  v.defaultMuted=v.muted=true;
  v.play()?.catch(()=>{if(t.epoch===ticket&&wantsFilm()&&v.paused&&!t.still)filmBlocked();});
}
function switchFilm(i,autoplay){
  const t=filmState,v=$('film');
  t.epoch++; t.scrub=false;
  t.index=(i+scenes.length)%scenes.length;
  const sc=currentScene();
  t.retry=false;t.wants=autoplay;t.elapsed=t.clock=0;
  if(t.still){
    $('film-still').src=filmAssets[sc.id].poster;
    filmFrame();syncPlayback();return;
  }
  if(t.loaded!==sc.id||v.error){
    t.loaded=sc.id;
    v.poster=filmAssets[sc.id].poster;
    v.src=filmAssets[sc.id].src;
    v.load();
  }else v.currentTime=0;
  filmFrame();
  syncPlayback();
}
function paintFilm(){
  mapPanel.classList.toggle('touring',filmState.open);
  for(const id of ['film-slot','film-focus','film-context','film-exit'])$(id).hidden=!filmState.open;
  if(filmState.open)filmFrame();
  else filmButtons();
}
function beginFilm(index=0,play=true,scroll=false){
  const t=filmState;
  if($('detail-dialog').open)$('detail-dialog').close();
  if(presentation.open)presentation.close();
  stopPlay();
  guidedChoice(4);
  Object.assign(state,{view:'process',selection:null,phase:null,domain:null,area:null,areaNode:null,filter:'all',times:false,compactMap:false});
  setComparison(false);
  t.open=true;t.index=index;t.wants=play;
  render();
  switchFilm(index,play);
  if(scroll){
    mapPanel.scrollIntoView({block:'start',behavior:motion()});
    $('film-play').focus({preventScroll:true});
  }
}
function endFilm(){
  const t=filmState;
  if(!t.open)return;
  t.open=false;t.wants=false;t.scrub=false;t.epoch++;
  if($('film-pop').open)shrinkFilm();
  $('film').pause();
  mapPanel.classList.remove('touring','is-auto');
  highlightLink();
  paintFilm();
}
function shrinkFilm(){
  const d=$('film-pop');
  if(d.open)d.close();
  if($('film-card').parentNode===d)$('film-slot').append($('film-card'));
  if(filmState.open){
    document.querySelector('[data-film="zoom"]').focus({preventScroll:true});
    syncPlayback();
  }
}
function handleFilm(data,btn){
  const t=filmState;
  if(!data.film){
    if(t.open&&['pick','scene','level','guideLevel','play','station','phase','mode','view','track','pickLevel','scenario','allTransfers','fullCase','resume','compare'].some(key=>data[key]!==undefined))endFilm();
    return false;
  }
  switch(data.film){
    case 'chapter':
      if(t.open)switchFilm(Number(data.frame),true);
      else beginFilm(Number(data.frame),true,btn.classList.contains('ft-jump'));
      break;
    case 'open': if(t.open)switchFilm(0,true);else beginFilm();break;
    case 'prev':case 'next': switchFilm(t.index+(data.film==='prev'?-1:1),true);break;
    case 'toggle':
      if(!t.still&&$('film').error)switchFilm(t.index,true);
      else {t.wants=!t.wants;t.retry=false;filmButtons();syncPlayback();}
      break;
    case 'exit':
      endFilm();render('#film-open');break;
    case 'detail':
      const id=currentScene().id;
      endFilm();
      state.selection={kind:'edge',id};
      render();openInspector($('film-open'));break;
    case 'zoom':
      $('film-pop').append($('film-card'));$('film-pop').showModal();
      $('film-close').focus({preventScroll:true});
      syncPlayback();break;
    case 'shrink':shrinkFilm();break;
  }
  return true;
}
function initFilm(){
  const t=filmState,v=$('film'),range=$('film-time');
  v.addEventListener('playing',()=>{if(!t.timer)filmTick();});
  v.addEventListener('timeupdate',filmPosition);
  v.addEventListener('ended',()=>{
    if(!t.open||!t.wants)return;
    if(t.index===scenes.length-1&&orgState.sequence&&!$('film-pop').open){orgAuto(1,true);return;}
    switchFilm(t.index+1,true);
  });
  v.addEventListener('click',()=>handleFilm({film:'toggle'}));
  // Keep the illustrated handoff and the controls usable in browsers without an AVC decoder.
  v.addEventListener('error',()=>{
    if(!v.error||t.still)return;
    t.still=true;
    v.pause();v.hidden=true;
    $('film-still').hidden=false;
    if(t.open)switchFilm(t.index,t.wants||t.retry);
  });
  $('film-pop').addEventListener('cancel',ev=>{ev.preventDefault();shrinkFilm();});
  range.addEventListener('input',()=>{
    t.scrub=true;syncPlayback();
    if(t.still)t.elapsed=Math.min(8.97,Number(range.value));
    else if(v.readyState>=1)v.currentTime=Math.min(8.97,Number(range.value));
    filmPosition();
  });
  for(const ev of ['change','blur','pointercancel'])range.addEventListener(ev,()=>{
    if(t.scrub){t.scrub=false;syncPlayback();}
  });
  document.addEventListener('visibilitychange',syncPlayback);
  // Check the visible video rectangle after a resize, orientation switch or scroll.
  // Ignore intermediate layout updates when the player changes columns.
  let queued=false;
  const recheck=()=>{
    if(queued||!t.open)return;
    queued=true;
    requestAnimationFrame(()=>{
      queued=false;
      if(t.inView!==filmOnScreen())syncPlayback();
    });
  };
  window.addEventListener('scroll',recheck,{passive:true});
  window.addEventListener('resize',recheck,{passive:true});
  window.addEventListener('pageshow',syncPlayback);
  if('ResizeObserver' in window)new ResizeObserver(recheck).observe($('film-card'));
  v.addEventListener('pause',()=>{
    if(!v.ended&&v.paused&&v.readyState>=2&&wantsFilm()&&!t.still&&filmOnScreen()){
      // Keep the play control truthful if the browser interrupts decoding.
      requestAnimationFrame(()=>{
        if(v.paused&&!v.ended&&wantsFilm()&&!t.still&&filmOnScreen())filmBlocked();
      });
    }
  });
  filmMotion.addEventListener?.('change',()=>{if(t.open&&filmMotion.matches){t.wants=false;filmButtons();syncPlayback();}});
  setupOrg();
}

// Department rows are an operating model for one routine workflow. The plant's 30 tasks
// and 44 links retain their own time assumptions and their original accountable owners.
const workGroups=['sales','people','finance','buy','planning','materials','logistics','production','equipment','quality','engineering'];
const workGroupFor=id=>workGroups[pOwners.findIndex(r=>r.items.includes(id))];
const workGroupLabel=id=>tr(pOwners[workGroups.indexOf(id)].title);
const lanePaths=[
 {id:'orders',name:['Order to production','수주·생산'],owners:'sales planning production engineering',
  steps:'orders route plan mes cnc wip plan',
  names:[['Book order','수주 접수'],['Set cycle time','공정·시간 산정'],['Schedule','생산계획'],['Issue order','작업지시'],['Machine part','가공·조립'],['Log output','실적 등록'],['Update plan','잔량 갱신']],
  small:['수주','공정','계획','지시','가공','실적','갱신'],
  other:'demand masterPlan',
  gates:[
   [3,'planning production',['Plant operations','생산운영'],'planning','plan mes cnc wip dispatch machineInstruction lotProgress'],
   [4,'sales planning production',['Order fulfilment','수주·생산운영'],'planning','orders demand'],
   [5,'sales planning production engineering',['Repeat orders','반복 주문 관리'],'documents','route volume routingPlan improve']],
  texts:[
   ['Sales sends the order to engineering. Planning issues instructions, then asks production for progress.','영업이 수주를 전달하고 생산기술이 공정 시간을 회신합니다. 생산관리와 생산은 작업지시와 실적을 주고받습니다.'],
   ['The schedule takes in order quantities and cycle times automatically. Operators still report output.','수주량과 공정 시간이 일정에 자동 반영돼 재입력 시간이 줄어듭니다. 작업자는 실적을 등록합니다.'],
   ['The line receives work orders and returns output. Operations can take over routine scheduling.','작업지시와 실적이 자동으로 오갑니다. 생산팀이 계획 변경과 재공 확인을 함께 맡을 수 있습니다.'],
   ['Sales and production can track due dates in the same queue. Engineering still reviews process changes.','영업과 생산운영이 한 일정에서 납기와 진도를 관리합니다. 생산기술은 공정 변경을 검토합니다.'],
   ['Time saved on routine updates is available for delivery issues. A team with capacity can take on the remaining work.','실적 확인에 쓰던 시간을 납기 대응에 돌릴 수 있습니다. 여력이 충분하면 한 팀이 반복 주문을 맡을 수 있습니다.']],
  keep:['Unusual due dates and process releases','납기 예외 협의·신규 공정 승인']},
 {id:'supply',name:['Material supply','조달·공급'],owners:'planning buy materials logistics production',
  steps:'plan buy receive raw supply cnc',
  names:[['Plan materials','소요량 계산'],['Reorder','보충 발주'],['Receive LOT','입고 확인'],['Check stock','재고 대사'],['Feed line','라인 공급'],['Load cell','소재 투입']],
  small:['소요','발주','입고','재고','공급','투입'],other:'inventoryReturn pickRequest',
  gates:[
   [3,'materials logistics',['Material flow','자재물류'],'dispatching','receive raw supply putaway linePick'],
   [3,'planning buy',['Procurement','조달관리'],'planning','plan buy replenish'],
   [4,'planning buy materials logistics',['Supply operations','공급운영'],'planning','inboundInfo inventoryReturn'],
   [5,'planning buy materials logistics production',['Line supply','통합 공급운영'],'dispatching','feed cnc']],
  texts:[
   ['Planning requests a purchase. Materials and logistics check the goods and call the line.','생산관리가 구매를 요청하고 자재·물류 담당자가 입고량과 공급 위치를 확인합니다.'],
   ['Available stock updates reorder quantities. People still receive and move the parts.','가용 재고와 보충 요청이 연동됩니다. 입고 확인과 실물 이송은 담당자가 맡습니다.'],
   ['Routine purchases follow the plan. Materials and logistics can share the line supply queue.','정형 발주는 계획에 맞춰 처리됩니다. 자재와 물류는 입고부터 공급까지 함께 관리할 수 있습니다.'],
   ['Orders, receipts and stock share one record. The supply team handles discrepancies.','발주·입고·재고가 한 기록으로 이어집니다. 공급운영팀이 수량 차이를 확인합니다.'],
   ['One team can supervise approved replenishment and cell loading. People resolve shortages.','보충 발주부터 셀 투입까지 한 팀이 감시할 수 있습니다. 결품과 이송 장애는 담당자가 처리합니다.']],
  keep:['Supplier exceptions, shortages and transfer faults','예외 발주·결품·이송 장애']},
 {id:'loss',name:['Loss review','설비·개선'],owners:'production equipment quality engineering planning',
  steps:'cnc scada kpi improve plan',
  names:[['Run cell','가공·조립'],['Record stops','정지 기록'],['Calculate OEE','OEE 집계'],['Review losses','병목 개선'],['Replan','일정 갱신']],
  small:['가공','기록','집계','개선','계획'],other:'maint maintAlert downtimeReview service qualityCustomer',
  gates:[
   [2,'production equipment',['Line monitoring','현장 모니터링'],'','equipment scada'],
   [3,'production equipment quality',['Line performance','생산실적 관리'],'reporting','scadaOEE kpi'],
   [4,'engineering planning',['Process planning','공정·계획'],'planning','shopReplan plan feedback'],
   [5,'production equipment quality engineering planning',['Operations review','통합 생산개선'],'reporting','improve']],
  texts:[
   ['Production reports a stop. Maintenance, quality and engineering compare records before the planner revises the schedule.','생산이 정지를 알리면 설비보전과 품질이 기록을 모읍니다. 생산기술이 원인을 검토해 생산관리로 전달합니다.'],
   ['Machine events are logged automatically. Production and maintenance can watch the same timeline.','설비 신호로 정지 구간을 기록합니다. 생산과 설비보전이 같은 시간표에서 상태를 확인합니다.'],
   ['The dashboard consolidates stop data and OEE. The line team can own the shift report.','가동 이력과 OEE 집계가 연결되어 생산팀이 교대 실적 보고까지 맡을 수 있습니다.'],
   ['Engineering and planning use the same loss data to review bottlenecks and revised schedules.','생산기술과 생산관리가 같은 손실 근거로 병목과 변경 일정을 함께 검토합니다.'],
   ['Within approved limits, one team can oversee event tracking and replanning. Technicians still service machines.','승인 범위에서 정지 기록과 재계획을 함께 운영할 수 있습니다. 실제 정비와 원인 판단은 기술자가 맡습니다.']],
  keep:['Loss investigation and physical maintenance','고장 원인 조사·실제 설비 정비']},
 {id:'quality',name:['Inspection & NC','검사·보정'],owners:'production quality engineering planning',
  steps:'wip inspect offset release mes',
  names:[['Trace LOT','재공 추적'],['Measure','검사·측정'],['Draft offset','NC 보정안'],['Approve','양산 승인'],['Issue revision','승인본 배포']],
  small:['재공','측정','보정','승인','배포'],other:'exceptions exceptionQuality',
  gates:[
   [3,'production planning',['Plant operations','생산운영'],'planning','orderRelease mes wip'],
   [4,'production planning quality',['Line inspection','생산·검사'],'reporting','sampleMove inspect measureNC']],
  texts:[
   ['Production passes the LOT to quality. An engineer checks the error and approves a revision.','생산이 검사 대상 LOT를 보냅니다. 품질이 편차를 전달하고 생산기술이 보정안과 개정본을 검토합니다.'],
   ['Measurements populate an NC correction draft. An engineer reviews the change.','측정값으로 NC 보정 초안을 만듭니다. 기술자가 원본과 차이를 확인합니다.'],
   ['Approved revisions reach work orders automatically. Operations can manage distribution.','승인본이 작업지시에 반영됩니다. 생산운영팀에서 버전 배포와 재공 이력을 함께 관리할 수 있습니다.'],
   ['Routine inspection can join production. Engineering retains release authority.','정형 검사는 생산과 함께 운영할 수 있습니다. 양산 적용은 생산기술이 별도로 승인합니다.'],
   ['The draft is automated. Engineering retains a separate release step, including at L5.','보정안 생성까지 자동화해도 양산 적용에는 별도 승인이 필요합니다. 생산기술의 승인 행을 유지합니다.']],
  keep:['Production release and nonconforming LOTs','양산 적용 승인·부적합 LOT 처분']},
 {id:'delivery',name:['Shipping','출하·마감'],owners:'quality logistics sales planning',
  steps:'inspect qa ship orders plan',
  names:[['Inspect LOT','LOT 검사'],['Release LOT','품질 판정'],['Ship','출하 처리'],['Close order','수주 마감'],['Update demand','계획 반영']],
  small:['검사','판정','출하','마감','반영'],other:'pack fg inspectionStock packStock outbound deliveryReceipt stockPlan',
  gates:[
   [3,'sales planning',['Order control','수주·납기'],'planning','orders demand plan'],
   [4,'quality logistics',['Shipping control','출하관리'],'dispatching','inspect qa qualityShip ship'],
   [5,'quality logistics sales planning',['Delivery operations','통합 납품운영'],'planning','deliveryReceipt']],
  texts:[
   ['Quality sends the release to logistics. Sales closes the order and tells planning.','품질이 합격 여부를 물류에 전달합니다. 영업은 출하를 확인한 뒤 수주를 마감해 계획에 반영합니다.'],
   ['Measurements go to quality records. Staff still confirm the LOT and dispatch.','측정값이 품질 기록에 반영됩니다. 출하 대상과 합격 여부는 사람이 확인합니다.'],
   ['Shipping updates open orders. Sales and planning can share the delivery queue.','출하 확정이 수주에 반영됩니다. 영업과 생산관리가 납기와 잔량을 함께 관리할 수 있습니다.'],
   ['Approved LOTs and shipping documents can share one queue. Exceptions require separate review.','정상 LOT 판정과 출하 서류가 연결됩니다. 출하관리팀에서 정형 확인 업무를 맡을 수 있습니다.'],
   ['A single team can follow standard orders from inspection to close. Quality reviews exceptions.','정상 LOT는 검사부터 수주 마감까지 한 팀이 관리할 수 있습니다. 특채 판단은 품질 담당자가 맡습니다.']],
  keep:['Quality deviations and customer commitments','특채 판정·고객 납기 변경 협의']},
 {id:'launch',name:['Launch','양산 준비'],owners:'engineering planning production',
  steps:'cad route fixture nc release mes cnc',
  names:[['Read drawing','도면 검토'],['Route','공정 설계'],['Design jig','지그 설계'],['Draft NC','NC 작성'],['Approve','양산 승인'],['Issue order','작업지시'],['Start run','가공 준비']],
  small:['도면','공정','지그','NC','승인','지시','가공'],other:'bom layout people engineeringBOM routeLayout layoutRelease operatorTraining',
  gates:[[3,'planning production',['Plant operations','생산운영'],'planning','mes orderRelease machineInstruction']],
  texts:[
   ['Engineering prepares the route and NC, then hands the released version to planning and production.','생산기술이 도면에서 공정과 NC를 작성합니다. 생산관리와 생산이 승인본을 각각 확인합니다.'],
   ['The STEP model feeds process, fixture and NC drafts. Engineering approves the release.','STEP 형상으로 공정·지그·NC 초안을 만듭니다. 생산기술이 양산 이관을 승인합니다.'],
   ['Approved revisions feed dispatch. Production can take over routine work order distribution.','승인본이 작업지시로 연결됩니다. 생산팀이 정형 지시 배포를 함께 맡을 수 있습니다.'],
   ['Cycle times and fixture data carry over to launch. Engineering still signs off revisions.','공정 시간과 고정 조건을 양산 준비에 재사용합니다. 변경 승인은 생산기술에 남습니다.'],
   ['One operations team handles repeat dispatch. Engineering still reviews new drawings and releases.','생산운영팀이 반복 지시와 가공 준비를 맡습니다. 도면 검토와 신규 양산 승인은 생산기술이 맡습니다.']],
  keep:['Drawings, safety and engineering release','도면 변경 검토·안전·양산 승인']},
 {id:'cost',name:['Costing','원가 정산'],owners:'quality finance',
  steps:'inspect qa kpi cost',
  names:[['Inspect','검사 기록'],['Grade LOT','양불 판정'],['Count losses','손실 집계'],['Allocate cost','원가 배부']],
  small:['검사','판정','집계','정산'],other:'',
  gates:[[4,'quality finance',['Loss accounting','손실원가 관리'],'reporting','qualityOEE costEvents cost qa kpi']],
  texts:[
   ['Quality counts good and rejected units. Finance reconciles quantities and allocates losses.','품질이 양품과 불량 수량을 집계합니다. 재무가 생산 기록과 대조해 손실 원가를 배부합니다.'],
   ['Inspection results feed the loss report. Finance checks the allocation basis.','측정 결과를 손실 집계에 반영합니다. 원가 배부 기준은 재무에서 확인합니다.'],
   ['Good and rejected counts feed OEE. Cost reconciliation remains separate.','양품·불량 수량이 OEE에 반영됩니다. 원가 대사는 재무가 따로 처리합니다.'],
   ['Verified losses can feed cost allocation. One team can maintain the routine figures.','확인한 손실이 배부 기준에 반영됩니다. 품질과 재무의 정형 집계를 한 곳에서 처리할 수 있습니다.'],
   ['Routine reconciliation can share one queue. Finance still approves changes to allocation rules.','반복 대사는 통합할 수 있습니다. 배부 기준 변경과 결산은 재무에서 승인합니다.']],
  keep:['Allocation policy and closing approval','원가 배부 기준 변경·결산 승인']}
];
for(const flow of lanePaths){
  flow.steps=flow.steps.split(' ');
  flow.owners=flow.owners.split(' ');
  flow.links=flow.steps.slice(1).map((id,i)=>edges.find(e=>e.from===flow.steps[i]&&e.to===id).id);
  flow.list=Array.from(new Set([...flow.steps,...flow.links,...flow.other.split(' ').filter(Boolean)]));
}
const laneItem=id=>nodeById[id]||edgeById[id];
const laneKey=id=>keyOf(laneItem(id));
function groupModel(flow,model,level=state.level){
  const records=model.active.perItem,staff=staffingFor(model.baseline,model.active);
  const auto=id=>records[laneKey(id)].auto;
  let groups=flow.owners.map(id=>({ids:[id],name:workGroupLabel(id)}));
  let blocked=null;
  for(const [start,ids,label,desk,requires] of flow.gates){
    if(level<start)continue;
    const set=ids.split(' '),merging=groups.filter(g=>g.ids.some(id=>set.includes(id)));
    if(merging.length<2)continue;
    // A later join cannot bypass the capacity or automation needed by an earlier join.
    const depends=flow.gates.filter(g=>g[0]<=start&&g[1].split(' ').every(id=>set.includes(id)));
    const missing=depends.flatMap(g=>g[4].split(' ')).find(k=>!auto(k));
    const full=depends.map(g=>g[3]).filter(Boolean).find(k=>!staff.desksData[k].fits);
    if(missing||full){
      if(!blocked)blocked={missing,full};
      continue;
    }
    const joined={ids:flow.owners.filter(k=>set.includes(k)),name:tr(label)};
    groups=groups.flatMap(g=>g===merging[0]?[joined]:merging.includes(g)?[]:[g]);
  }
  const rows=flow.steps.map(id=>groups.findIndex(g=>g.ids.includes(workGroupFor(id))));
  const manual=flow.links.filter((id,i)=>!auto(id)&&rows[i]!==rows[i+1]).length;
  const baseManual=flow.links.filter((id,i)=>workGroupFor(flow.steps[i])!==workGroupFor(flow.steps[i+1])&&!model.baseline.perItem[laneKey(id)].auto).length;
  const automated=flow.links.filter(auto).length;
  const pathKeys=[...new Set(flow.steps.concat(flow.links).map(laneKey))];
  const hours=record=>pathKeys.reduce((sum,key)=>sum+record.perItem[key].hours,0);
  const base=hours(model.baseline),current=hours(model.active);
  return {flow,groups,rows,manual,baseManual,automated,auto,blocked,gain:base>0?100*(1-current/base):null};
}

// All words in the cells describe the routine portion of work, not the approval authority.
const routineCopy={
 orders:[['Key in quantities and dates','수량·납기 수기 등록'],['Import confirmed orders','확정 주문 자동 등록']],
 cad:[['Check the drawing revision','도면 개정·공차 검토']],
 bom:[['Reconcile the parts list','품목과 부품표 대조'],['Sync released revisions','승인된 품목 버전 동기화']],
 cost:[['Reconcile loss records','손실 실적 수기 대사'],['Apply cost allocation rules','기준에 따라 원가 배부']],
 people:[['Verify staffing and qualifications','인력·자격·안전 확인']],
 route:[['Calculate operations and cycle times','공정별 시간 수기 산출'],['Draft a route and cycle times','공정·가공시간 초안 생성']],
 fixture:[['Prepare fixture and tool lists','지그 도면·공구표 작성'],['Draft fixtures and a parts list','지그 초안과 부품표 생성']],
 nc:[['Write the NC candidate','NC 후보 직접 작성'],['Generate an NC candidate','NC 후보 생성']],
 layout:[['Compare layout alternatives','설비 배치안 직접 비교'],['Simulate capacity by layout','배치별 생산능력 비교']],
 release:[['Approve production revisions','양산 적용·버전 승인']],
 plan:[['Match demand to available stock','재고 대사·생산일정 편성'],['Recalculate needs and dates','소요량·일정 재계산']],
 buy:[['Issue replenishment requests','보충 요청 직접 발행'],['Issue routine requests','정형 보충 요청 발행']],
 receive:[['Check incoming quantities','입고 수량과 LOT 확인'],['Match receipts by LOT','입고 LOT 대조']],
 raw:[['Reconcile raw stock','장부와 원자재 실물 대조'],['Update available stock','가용·예약 재고 갱신']],
 supply:[['Call for line replenishment','라인 공급 요청 전달'],['Assign line-side moves','라인 공급 임무 배정']],
 mes:[['Key in work instructions','작업 순서·지시 입력'],['Queue approved orders','확정 작업지시 배포']],
 cnc:[['Set up and load the cell','설비 준비 및 소재 투입'],['Run the approved cell sequence','승인된 반복 가공 실행']],
 wip:[['Count work in progress','재공 수량 확인·실적 입력'],['Register LOT progress','LOT별 실적 등록']],
 scada:[['Record stop times','가동·정지 시각 기록'],['Capture machine events','설비 신호 자동 수집']],
 maint:[['Review issues and assign repairs','상태 진단·정비 배정'],['Assign service from an alert','알람 기반 보전 업무 배정']],
 inspect:[['Record measurements','측정값과 공차 직접 대조'],['Compare readings with limits','측정·공차 대조']],
 qa:[['Review inspection results','검사 결과 확인·판정'],['Grade routine LOTs','정상 LOT 기준 판정']],
 offset:[['Prepare correction request','측정 편차로 보정안 작성'],['Draft a correction from readings','측정 편차로 보정안 생성']],
 kpi:[['Compile shift performance','교대 실적·손실 집계'],['Calculate OEE and losses','OEE·손실 자동 집계']],
 improve:[['Review and select actions','병목 대안 검토·선택'],['Replan within policy','승인 범위 내 재계획']],
 pack:[['Prepare labels and packaging','포장·라벨 준비'],['Prepare standard packaging','표준 포장·라벨 처리']],
 fg:[['Reconcile finished goods','완제품 장부 대조'],['Update stock by LOT','LOT별 완제품 재고 갱신']],
 ship:[['Check orders and paperwork','출하 문서 대조·작성'],['Generate dispatch documents','출하 문서 발행']],
 service:[['Review customer complaints','고객 불만·반품 검토']],
 exceptions:[['Decide exceptional changes','특채·예외 변경 승인']]
};
const orgState={show:false,paused:false,path:0,frame:null,animation:0,playing:false,first:false,sequence:false,last:0,elapsed:0,timer:0,origin:null,layout:null,options:false};
const orgOn=()=>orgState.show&&state.view==='process'&&!filmState.open;
const orgCharge=(group)=>group.ids.map(workGroupLabel).join(' · ');
const orgStatus=(isAuto)=>tr(isAuto?['Auto','자동']:['Manual','수동']);
const orgOwner=id=>workGroupLabel(workGroupFor(id));
const orgDesks=(id,model)=>{const item=laneItem(id),a=model.active.perItem[laneKey(id)].auto;return tr(item.from?(a&&item.auto?item.auto:item.manual):(routineCopy[id][a?1:0]||routineCopy[id][0]));};
const orgLegend=(a)=>'<span class="'+(a?'o-blue':'o-red')+'"><i></i>'+orgStatus(a)+'</span>';
const orgFlowFor=item=>lanePaths.findIndex(f=>f.steps.includes(item.id)||f.links.includes(item.id));
const orgMatching=item=>{
 const active=lanePaths[orgState.path];
 if(active.list.includes(item.id))return orgState.path;
 const match=orgFlowFor(item);
 return match<0?lanePaths.findIndex(f=>f.list.includes(item.id)):match;
};
function orgCheck(layout,model){
 const {blocked,flow,groups}=layout;
 if(blocked){
   const id=blocked.missing;
   if(id){
     const name=laneItem(id).from?linkName(laneItem(id)):titleAt(id);
     return tr([name+' still requires a manual step. The teams keep separate responsibilities.',name+'에 수작업이 남아 관련 업무를 분리합니다.']);
   }
   const d=tr(desks[blocked.full].name);
   return tr(['The receiving team has insufficient spare capacity for '+d.toLowerCase()+'. Separate coverage remains.',d+' 업무를 추가로 맡을 여력이 부족해 기존 분담을 유지합니다.']);
 }
 if(!state.guided&&state.mode!==pathMode(state.level)){
   const a=flow.links.filter(layout.auto).map(id=>edgeById[id]);
   const b=groups.filter(g=>g.ids.length>1).map(g=>g.name).join(', ');
   return (a.length?tr(['The system passes ','시스템이 '])+tr(a[0].payload)+tr([' to ',' 정보를 '])+titleAt(a[0].to)+tr(['.',' 업무로 전달합니다.']):tr(['People pass the work between teams.','담당자가 직접 각 업무를 연결합니다.']))+
      (b?' '+tr(['Shared work can move to ','통합 가능한 업무는 '])+b+tr(['.','에서 맡습니다.']):'');
 }
 return tr(flow.texts[state.level-1]);
}
function orgNote(item,model){
  const index=orgMatching(item);
  if(index<0)return '';
  const g=groupModel(lanePaths[index],model),e=item.from?item:null;
  const rowOf=id=>g.groups.find(row=>row.ids.includes(workGroupFor(id)));
  const who=id=>g.flow.steps.includes(id)&&g.auto(id)?(rowOf(id)?.name||orgOwner(id)):orgOwner(id);
  const from=e?e.from:item.id,to=e?e.to:item.id;
  const owners=orgOwner(from)+(orgOwner(from)!==orgOwner(to)?' → '+orgOwner(to):'');
  const current=who(from)+(who(from)!==who(to)?' → '+who(to):'');
  const automated=g.auto(item.id);
  return '<div class="o-note"><b>'+tr(['Original owner','기존 담당'])+' · '+escapeHtml(owners)+' <span> / </span> L'+state.level+' · '+escapeHtml(current)+'</b>'+
   '<div>'+orgLegend(automated)+' '+escapeHtml(orgDesks(item.id,model))+'</div>'+
   '<button type="button" class="small-button" data-org-action="locate" data-group="'+index+'">'+tr(['See team handoffs','부서별 흐름 보기'])+' · '+tr(g.flow.name)+' ↗</button></div>';
}
function orgDetails(d,model){
 const {flow,groups,auto}=d;
 const colTitle=tr(['Accountable team','원 담당 부서']),owns=tr(['Routine work at L','정형 업무 담당 · L'])+state.level;
 const heading=tr(['Work behind the estimate','업무별 공수 산정 근거']);
 $('org-subtitle').innerHTML='<b>'+heading+'</b><span>'+tr(['Tasks, handoffs & remaining decisions','세부 업무·연결·담당자 판단'])+'</span>';
 const row=id=>{
    const it=laneItem(id),owner=it.from?it.from:id;
    const group=flow.steps.includes(owner)?groups.find(r=>r.ids.includes(workGroupFor(owner))):null;
    const origin=orgOwner(owner);
    const next=(group&&flow.steps.includes(id)&&auto(id))?group.name:origin;
    const task=it.from?linkName(it):titleAt(id);
    const amt=m(model.baseline.perItem[laneKey(id)].minutes)+' → '+m(model.active.perItem[laneKey(id)].minutes);
    const work=orgDesks(id,model);
    const prior=tr(it.from?it.manual:routineCopy[id][0]);
    const pair=auto(id)&&prior!==work?'<small class="o-before">'+tr(['Before','도입 전'])+' · '+escapeHtml(prior)+'</small>':'';
    const changed=origin!==next;
    return '<button type="button" class="o-rec" data-org-pick="'+laneKey(id)+'"><span><b>'+escapeHtml(task)+'</b><small>'+escapeHtml(it.from?origin+' → '+orgOwner(it.to):origin)+'</small></span>'+
      '<span>'+orgLegend(auto(id))+'<span>'+pair+escapeHtml(work)+'</span></span><span class="o-tail">'+(it.from?'':('<b class="'+(changed?'o-combined':'')+'">'+escapeHtml(next)+'</b>'))+'<small>'+amt+'</small></span></button>';
 };
 const parts=[flow.list.filter(id=>!!nodeById[id]),flow.list.filter(id=>!!edgeById[id])];
 $('org-breakdown').innerHTML='<div class="o-rule"><b>'+tr(['People remain accountable for','담당자에게 남는 일'])+' · '+tr(flow.keep)+'</b><p>'+
  tr(['Rows group routine work that can share an operating team. They contract only after the required links are automated and applicable capacity checks pass. Actual staffing depends on local operating needs.','행은 함께 운영할 수 있는 정형 업무를 묶은 예시입니다. 필요한 기능과 연결이 자동화되고, 전담 업무가 있는 경우 인수 여력까지 충족해야 합칩니다. 실제 조직 개편과 인원은 별도 판단이 필요합니다.'])+
  ' <a href="#assumptions">'+tr(['Capacity settings','인수 여력 설정'])+' ↗</a></p><p>'+tr(['The savings estimate compares annual labor on this path with L1. Each task and handoff counts once, even if the diagram shows the same task twice.','공수 절감률은 위 흐름의 업무와 연결에 드는 연간 공수를 L1과 비교한 추정치입니다. 같은 업무가 두 번 표시되어도 공수는 한 번만 계산합니다.'])+'</p></div>'+
  parts.map((arr,i)=>'<div class="o-record-head"><span>'+(i?tr(['Handoff','연결']):colTitle)+'</span><span>'+tr(['How each task changes','도입 전과 현재 처리 방식'])+'</span><span>'+(i?tr(['Time per handoff','전달 1회당 공수']):owns)+'</span></div>'+arr.map(row).join('')).join('');
}
// This is the physical backbone of the very same map. Engineering and all other
// information links are accessible in the workflow rows and the full overview.
function orgMaterial(model){
 const map=$('process-map');
 map.setAttribute('viewBox','0 0 1300 192');
 let bg=ptRect(0,0,1300,192,'p-paper',0)+ptRect(0,51,1300,141,'p-middle',0)+ptRect(0,51,134,141,'p-core-key',0);
 bg+=ptText(67,32,tr(['Stage','공정']),'p-axis')+ptText(67,115,tr(['Product','실물 흐름']),'p-axis p-core-label')+ptText(67,138,tr(['Material → goods','소재 → 완제품']),'p-axis-note');
 stations.forEach((s,i)=>{
  const x=134+i*232;
  bg+='<line class="p-divide" x1="'+x+'" x2="'+x+'" y1="3" y2="192"/>'+ptRect(x+6,7,220,37,'p-stage',7)+ptText(x+34,31,'0'+(i+1),'p-number')+ptText(x+126,32,tr(s.title),'p-stage-name');
 });
 $('p-lanes').innerHTML=bg+'<path class="p-end" d="M1155 100H1200"/>';
 $('p-lines').innerHTML='<g transform="translate(0 -158)">'+productLinks.map(e=>streamArrow(e,model)).join('')+'</g>';
 $('p-tasks').innerHTML='<g transform="translate(0 -158)">'+productOrder.map((id,i)=>streamProduct(nodeById[id],i,model)).join('')+streamProduct(null,9,model)+'</g>';
}
function orgHeader(){
 const active=orgOn(),o=orgState;
 $('org').hidden=!active;
 mapPanel.classList.toggle('org-open',active);
 mapPanel.classList.toggle('org-settings',active&&o.options);
 $('org-switch').textContent=tr(['Labor hours','인력 공수']);
 $('org-full').textContent=tr(['Full map','전체 기능맵']);
 $('org-switch').setAttribute('aria-pressed',String(active));
 $('org-full').setAttribute('aria-pressed',String(!o.show&&!filmState.open&&state.view==='process'));
 $('org-settings').textContent=tr(o.options?['Close settings','설정 닫기']:['Settings','조건 설정']);
 $('org-settings').hidden=!active;
 $('org-settings').setAttribute('aria-expanded',String(o.options));
}
function orgPlaybackButton(){
 const btn=$('org-run');
 btn.textContent=tr(orgState.playing?['Ⅱ  Pause','Ⅱ  일시정지']:['▶  L1 → L5','▶  L1 → L5']);
  if(orgState.paused&&!orgState.playing)btn.textContent=tr(['▶  Resume','▶  이어보기']);
 const s=tr(orgState.playing?['Pause the labor comparison','공수 변화 일시정지']:orgState.paused?['Resume the labor comparison','공수 변화 이어보기']:['Replay labor savings from L1 to L5','L1부터 L5까지 공수 변화 재생']);
 btn.title=s;btn.setAttribute('aria-label',s);
 btn.setAttribute('aria-pressed',String(orgState.playing));
}
// Sample card reviews are annotations. They do not replace the work ledger
// or turn manual exceptions into automated links at a higher level.
const cardReviews = [
  {flow:'supply',task:'raw',name:['Line data','현황 취합'],check:['Stock records','가용 재고 확인'],ref:'brief'},
  {flow:'quality',task:'inspect',name:['Team Tasks','부서 간 요청'],check:['Verified contributions','업무 부하와 실적'],ref:'tasks'},
  {flow:'orders',task:'wip',name:['System gaps','시스템의 빈틈'],check:['Output and schedule','실적 등록과 계획 반영'],ref:'improve'}
];

function renderReviews(flow) {
  const panel=$('team-tasks');
  const index=cardReviews.findIndex(card=>card.flow===flow.id);
  const tasks=Array.from($('org-nodes').children);
  const chosen=index<0 ? -1 : flow.steps.indexOf(cardReviews[index].task);
  const show=panel.open && chosen>=0;
  tasks.forEach((el,i)=>{
    el.classList.toggle('wf-owner',show && i===chosen);
    if (show && i===chosen) el.setAttribute('aria-describedby','wf-help');
    else el.removeAttribute('aria-describedby');
  });
  $('wf-caption').textContent='Team Tasks';
  $('wf-prompt').textContent=tr(['Gaps between systems create work','시스템의 빈틈은 사람의 일이 된다']);
  const notes=[
    ['If the stock feed is stale, staff have to count again. Check the last update and recount only the affected items.',
     '재고 정보가 늦게 반영되면 현장에서 다시 수량을 세야 합니다. 마지막 갱신 시각을 확인하고 누락된 품목만 실사합니다.'],
    ['A request uses another team’s time. Check available hours first. Credit the people who produced the analysis and verified the corrective action.',
     '업무를 넘겨도 필요한 공수는 남습니다. 수락 전에는 수행 부서의 여력을 확인하고, 검수 후에는 원인을 분석하고 대책을 검증한 사람에게 각각 실적을 인정합니다.'],
    ['If recorded output never reaches the schedule, planners ask the line again. Trace the missing update and compare recheck hours across all teams after the fix.',
     '생산실적이 계획에 반영되지 않으면 담당자가 현장에 다시 묻습니다. 업무 이력에서 정보가 끊긴 지점을 찾아 고친 뒤, 모든 부서의 재확인 공수를 합산해 개선 효과를 검증합니다.']
  ];
  $('wf-help').textContent=index<0?tr(['Work records show where people bridge gaps between systems. Select a case to locate the work.','업무 이력은 사람이 시스템의 빈틈을 메우는 지점을 보여줍니다. 사례를 선택하면 해당 업무가 강조됩니다.']):tr(notes[index]);
  panel.querySelectorAll('[data-wf-path]').forEach((b,i)=>{
    const card=cardReviews[i];
    b.setAttribute('aria-pressed',String(index===i));
    b.innerHTML='<b>'+tr(card.name)+'</b><span>'+tr(card.check)+'</span>';
  });
  $('wf-caution').textContent=tr([
    'Design simulation · No additional savings included.','설계 시뮬레이션 · 기존 공수 절감률에 추가로 합산하지 않습니다.'
  ]);
  const fromAr=mapEntry.get('from')==='ar', lang=fromAr?'ar':state.lang;
  const link=$('wf-replay'),open=$('wf-explore');
  link.href='/'+lang+'/#team-tasks';
  link.lang=open.lang=lang;
  link.textContent=fromAr?'العودة إلى الصفحة الرئيسية ↗':tr(['Team Tasks overview ↗','홈페이지 요약 ↗']);
  open.href='/'+lang+'/operations/#'+(cardReviews[index]?.ref||'tasks');
  open.textContent=fromAr?'فتح المحاكاة ↗':tr(['Explore this case ↗','관련 사례 체험 ↗']);
}
// Same product mix and ideal cycle time. Capacity and hours per unit
// are reciprocal views of the same OEE ratio, never additive gains.
function renderCapacity({baseline,active}) {
  const base=baseline.equipment.oee, now=active.equipment.oee;
  const labor=baseline.hours>0 ? (1-active.hours/baseline.hours)*100 : null;
  const stats=[
    [tr(['Labor saved','인력 공수 절감']),labor,tr(['All modeled tasks and handoffs','전체 업무와 업무 간 인계'])],
    [tr(['Machine time saved','설비 시간 절감']),now>0?100*(1-base/now):null,tr(['Same good output','동일 양품 수량 기준'])],
    [tr(['Output capacity gain','시간당 생산능력 증가']),base>0?100*(now/base-1):null,tr(['Good units per planned hour','계획시간당 양품 기준'])]
  ];
  $('cp-title').textContent=tr(['Production capacity at the same machine count','동일 설비 대수에서의 생산 여력']);
  $('cp-options').setAttribute('aria-label',tr(['Compare against L1','L1 대비 비교 단계']));
  $('cp-options').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i+1===state.level)));
  $('cp-basis').textContent=tr(['Model estimate','모델 추정'])+' · '+tr(cases[state.case].name)+' · L1 → L'+state.level+' '+tr(modes[state.mode].name);
  $('cp-stats').innerHTML=stats.map(([title,val,detail])=>'<div><span>'+title+'</span><strong>'+(val===null?'—':pct(val))+'</strong><small>'+detail+'</small></div>').join('');
  $('cp-note').textContent=tr([
    'Machine hours and output capacity both follow the OEE change. The model holds the product mix and ideal cycle time constant. The Team Tasks demo contributes no extra savings.',
    '제품 구성과 표준 가공시간을 고정했습니다. 설비 시간과 시간당 생산능력은 같은 설비종합효율 변화를 반영합니다. Team Tasks 시연 효과는 별도로 더하지 않습니다.'
  ]);
}


function orgDraw(model){
 const o=orgState,flow=lanePaths[o.path],d=groupModel(flow,model),{groups,rows,manual,baseManual,automated,gain,auto}=d;
 const previous=o.layout,prior=o.frame;
 const same=prior&&previous?.flow===flow;
 o.layout=d;
 $('org-paths').setAttribute('aria-label',tr(['Choose a workflow','업무 흐름 선택']));
 $('org-paths').innerHTML=lanePaths.map((f,i)=>'<button type="button" data-org-action="path" data-group="'+i+'" aria-pressed="'+(flow===f)+'">'+tr(f.name)+'</button>').join('');
 orgPlaybackButton();
 const count=groups.length,base=flow.owners.length;
 const countText=(a,b)=>a===b?String(b):'<s>'+a+'</s> <i>→</i> '+b;
 // Time comes from the work ledger. A change in team assignment has no effect on it.
 const scope=tr(['Path labor saved','구간 인력 공수 절감']);
 const metric=(value)=>value===null?'—':pct(value);
 const estimated=gain!==null && Math.abs(gain)>.0001;
 const title=estimated?scope:tr(['Baseline labor','기준 인력 공수']);
 const emphasis=gain===null?'—':estimated?metric(gain):'100%';
 $('org-title').innerHTML='<span class="o-badge">L'+state.level+'</span><span>'+title+'</span><strong>'+emphasis+'</strong>';
 const remaining=gain===null?null:100-gain;
 const meter=$('org-hours');
 meter.hidden=gain===null;
 meter.style.setProperty('--work-left',clamp(remaining??100,0,100)+'%');
 meter.dataset.saving=gain===null?'':String(+gain.toFixed(1));
 if(model.stages)$('levels').querySelectorAll('button[data-level]').forEach((button,k)=>{
   const mode=model.stages[k];
   const projected=groupModel(flow,{active:mode.active,baseline:model.baseline},k+1);
   const rate=metric(projected.gain);
   const label=projected.gain===null?'—':Math.abs(projected.gain)<.0001?tr(['Base','기준']):rate;
   const note=document.createElement('span');note.className='o-next-count';note.textContent=label;
   button.append(note);
   button.title+=' · '+tr(flow.name)+' · '+scope+' '+rate;
   button.setAttribute('aria-description',button.title);
 });
 const fraction=estimated?tr(['Remaining','남은 공수'])+' <b>'+metric(remaining)+'</b>':tr(['Annual estimate vs L1','L1 대비 연간 추정']);
 $('org-figures').innerHTML='<span>'+fraction+'</span><span>'+tr(['Handoffs','수동 전달'])+' <b>'+countText(baseManual,manual)+tr(['','건'])+'</b></span>'+
    '<span>'+tr(['Auto','자동 연결'])+' <b>'+automated+'/'+flow.links.length+'</b></span>';
 $('org-figures').title=tr(['Each task and handoff contributes to annual labor once. Savings are measured against the same path at L1. Handoffs count manual transfers between teams.','같은 구간의 L1 연간 인력 공수와 비교한 추정치입니다. 각 업무와 정보 전달을 중복 없이 합산하며 수동 전달은 부서 사이의 전달만 셉니다.']);
 const department=tr([count+(count===1?' team':' teams'),count+'개 조직']);
 const roles=count===base?department:tr([base+' → '+department,base+'개 → '+department]);
 $('org-roles').textContent=tr(['If capacity allows · ','여력에 따른 분담 예시 · '])+roles;
 $('org-message').textContent=orgCheck(d,model);
 $('org-key').innerHTML=orgLegend(false)+orgLegend(true);
 $('org-board').setAttribute('aria-label',tr(flow.name)+' · '+groups.map(r=>r.name).join(' / '));
 const shortOwners={sales:'Sales',planning:'Plan',production:'Prod.',engineering:'Eng.',equipment:'Maint.',quality:'QA',materials:'Stores',logistics:'Log.',people:'HR',finance:'Finance',buy:'Buying'};
 const tinyNames={'Order fulfilment':'Orders','Plant operations':'Ops','Integrated operations':'Ops','Line monitoring':'Monitor','Line performance':'Output','Process planning':'Plan','Operations review':'Ops','Line inspection':'Line QA','Material flow':'Stock','Procurement':'Buying','Supply operations':'Supply','Line supply':'Supply','Order control':'Orders','Shipping control':'Shipping','Delivery operations':'Delivery','Loss accounting':'Cost'};
 $('org-labels').innerHTML=groups.map(g=>{
   const brief=state.lang==='ko'?g.name:g.ids.length===1?shortOwners[g.ids[0]]:tinyNames[g.name]||g.name;
   return '<div class="o-stripe'+(g.ids.length>1?' combined':'')+'"><div title="'+escapeHtml(orgCharge(g))+'"><strong>'+g.name+'</strong><b>'+brief+'</b>'+(g.ids.length>1?'<small>'+orgCharge(g)+'</small>':'')+'</div></div>';
 }).join('');
 $('org-mini-steps').innerHTML=flow.names.map((name,i)=>'<button type="button" data-org-pick="node:'+flow.steps[i]+'" class="'+(auto(flow.steps[i])?'o-blue':'o-red')+'"><b>'+String(i+1).padStart(2,'0')+'</b> '+escapeHtml(tr(name))+'</button>').join('');
 $('org-nodes').innerHTML=flow.steps.map((id,i)=>{
   const manual=!auto(id),owner=orgOwner(id);
   const title=tr(flow.names[i]),label=owner+' · '+title+' · '+orgStatus(!manual);
   const compactTitle=state.lang==='ko'?flow.small[i]:String(i+1).padStart(2,'0');
   return '<button class="o-task '+(manual?'o-red':'o-blue')+'" type="button" data-org-pick="node:'+id+'" aria-label="'+escapeHtml(label)+'" title="'+escapeHtml(label+' · '+orgDesks(id,model))+'">'+
     '<b>'+escapeHtml(title)+'</b><span>'+escapeHtml(compactTitle)+'</span><small>'+escapeHtml(owner)+' · '+orgStatus(!manual)+'</small></button>';
 }).join('');
 const colors=flow.links.map(id=>auto(id)?'#70baff':'#ff8293');
 $('org-lines').innerHTML=flow.links.map((id,i)=>'<g stroke="'+colors[i]+'" fill="none"><path class="o-route" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4"/><path class="o-tip" fill="'+colors[i]+'" stroke="none"/></g>').join('');
 $('org-links').innerHTML=flow.links.map((id,i)=>{
   const e=edgeById[id],label=linkName(e)+' · '+orgStatus(auto(id))+' · '+tr(e.payload);
   return '<button type="button" class="o-link" title="'+escapeHtml(label)+'" aria-label="'+escapeHtml(label)+'" data-org-pick="edge:'+id+'"></button>';
 }).join('');
 renderReviews(flow);
 orgDetails(d,model);
 const start=same?prior.rows:rows,initial=same?prior.total:count;
 const oldLabels=groups.map((g,i)=>same?prior.titles[previous.groups.findIndex(k=>k.ids.includes(g.ids[0]))]??i:i);
 const animate=same&&!filmMotion.matches&&(count!==initial||rows.some((v,i)=>start[i]!==v));
 cancelAnimationFrame(o.animation);
 const then=performance.now()+(animate&&count<initial ? 640 : 0);
 const motionFrame=now=>{
   const t=animate?clamp((now-then)/760,0,1):1,fade=t*t*(3-2*t);
   const blend=(a,b)=>a+(b-a)*fade;
   o.frame={total:blend(initial,count),rows:rows.map((r,i)=>blend(start[i],r)),titles:groups.map((g,i)=>blend(oldLabels[i],i))};
   placeOrg(o.frame);
   o.animation=t<1?requestAnimationFrame(motionFrame):0;
 };
 motionFrame(then);
}
function placeOrg(frame){
 const board=$('org-board'),plot=$('org-plot');
 if(!orgOn()||!frame||!plot.clientWidth)return;
 const {total,rows,titles}=frame,wide=plot.clientWidth,step=wide/rows.length,thin=step<81;
 const header=board.clientWidth-wide;
 const line=wide<480?54:wide<700?59:wide<1010?63:69;
 const pitch=thin?Math.max(8,Math.min(22,step*.28)):Math.min(step*.23,39);
 const card=step-pitch,h=thin?34:line-12;
 const tasks=$('org-nodes').children,connectors=$('org-links').children,paths=$('org-lines').children;
 board.style.setProperty('--o-rh',line+'px');
 board.style.setProperty('--o-hw',header+'px');
 board.classList.toggle('o-thin',thin);
 $('org').classList.toggle('o-mini',thin&&state.lang==='en');
 board.style.height=(line*total)+'px';
 Array.from($('org-labels').children).forEach((el,i)=>el.style.transform='translateY('+(titles[i]*line)+'px)');
 for(let i=0;i<rows.length;i++){
    const cy=(rows[i]+.5)*line,x=i*step+pitch/2;
    const el=tasks[i];el.style.width=card+'px';el.style.height=h+'px';
    el.style.transform='translate('+x+'px,'+(cy-h/2)+'px)';
    if(!i)continue;
    const prev=(rows[i-1]+.5)*line,center=i*step;
    const x1=center-pitch/2+1,x2=center+pitch/2-1,head=Math.min(7,pitch*.36);
    const p=paths[i-1],rise=cy>prev?1:-1,r=Math.max(0,Math.min(Math.abs(cy-prev)/2,6,pitch/2-head-1));
    const pos=(a,b)=>a.toFixed(2)+' '+b.toFixed(2);
    const xy='M'+pos(x1,prev)+' H'+(center-r)+' Q'+pos(center,prev)+' '+pos(center,prev+rise*r)+' V'+(cy-rise*r)+' Q'+pos(center,cy)+' '+pos(center+r,cy)+' H'+(x2-head*.68);
    p.children[0].setAttribute('d',xy);
    p.children[1].setAttribute('d','M'+pos(x2-head,cy-head*.72)+' L'+pos(x2,cy)+' L'+pos(x2-head,cy+head*.72)+'Z');
    const hit=connectors[i-1];
    hit.style.width=Math.max(10,Math.min(36,pitch))+'px';hit.style.height=(Math.abs(prev-cy)+24)+'px';
    hit.style.left=center+'px';hit.style.top=(Math.min(prev,cy)-12)+'px';
 }
}

function finishOrg(cancelCycle=true){
  const o=orgState;
  clearInterval(o.timer);o.timer=0;
  o.playing=false;
  if(cancelCycle){o.sequence=false;o.first=false;}
  if(typeof document!=='undefined'&&$('org-run'))orgPlaybackButton();
}
function orgActivate(index=orgState.path){
  stopPlay();endFilm();
  if($('detail-dialog').open)$('detail-dialog').close();
  if(presentation.open)presentation.close();
  Object.assign(state,{view:'process',phase:null,domain:null,selection:null,area:null,areaNode:null,filter:'all',times:false,compactMap:false});
  orgState.show=true;orgState.path=index;orgState.options=false;
  setComparison(false);
  render();
}
function orgAuto(start=1,first=false,resuming=false){
  const o=orgState;
  finishOrg();stopPlay();
  if(!orgOn())orgActivate(0);
  o.first=o.sequence=first;o.playing=true;o.last=performance.now();
  if(!resuming)o.elapsed=0;
  o.paused=false;
  // Use the current scenario and scope. A guided journey changes the product scope with level.
  if(!resuming){state.selection=null;state.phase=null;state.level=start;if(state.guided)state.mode=pathMode(start);}
  render();
  o.timer=setInterval(()=>{
    const now=performance.now(),diff=Math.min(now-o.last,220);
    o.last=now;
    if(!orgOn()){finishOrg();return;}
    const r=$('org-board').getBoundingClientRect();
    if(document.hidden||r.bottom<60||r.top>innerHeight-40||$('detail-dialog').open)return;
    o.elapsed+=diff;
    if(o.elapsed<(state.level===5?6100:3450))return;
    o.elapsed=0;
    if(state.level===5){
      const idle=o.first;
      finishOrg(false);
      if(idle){
        o.show=false;o.first=false;o.layout=o.frame=null;
        beginFilm(0,true,false);
      }
      return;
    }
    state.level++;
    if(state.guided)state.mode=pathMode(state.level);
    render();
    if(state.level===5&&!o.first)finishOrg();
  },105);
}
function orgInspect(key,btn){
  finishOrg();
  const [kind,id]=key.split(':');
  state.selection={kind,id};
  orgState.origin=btn;
  renderInspector(currentModel);
  openInspector(btn);
}
function orgHandle(data,btn){
  const o=orgState;
  if(btn.id==='language')return false;
  if(data.orgAction==='run'){
    if(o.playing){finishOrg();o.paused=true;orgPlaybackButton();}
    else {const resume=o.paused;o.paused=false;orgAuto(resume?state.level:1,false,!!resume);}
    return true;
  }
  if(o.playing||o.sequence||o.paused){o.paused=false;finishOrg();}
  if(data.wfPath!==undefined){
    const index=lanePaths.findIndex(f=>f.id===cardReviews[Number(data.wfPath)].flow);
    state.selection=null;
    o.path=index;
    render();
    return true;
  }
  if(data.cpLevel){
    stopPlay();
    chooseLevel(Number(data.cpLevel));
    return true;
  }
  if(data.orgAction==='settings'){
    o.options=!o.options;
    setComparison(o.options);orgHeader();
    return true;
  }
  if(data.orgAction==='teams'){
    if(orgOn())return true;
    const i=selectedItem()?orgMatching(selectedItem()):o.path;
    orgActivate(i>=0?i:0);
    return true;
  }
  if(data.orgAction==='path'||data.orgAction==='locate'){
    const index=Number(data.group);
    if(!lanePaths[index])return true;
    if(data.orgAction==='path'){
      state.selection=null;
      o.path=index;render('[data-org-action="path"][data-group="'+index+'"]');
    }else{
      o.origin=null;orgActivate(index);
      mapPanel.scrollIntoView({behavior:motion(),block:'start'});
    }
    return true;
  }
  if(data.orgAction==='full'){
    stopPlay();endFilm();
    o.show=false;o.options=false;
    setComparison(false);
    Object.assign(state,{selection:null,phase:null,filter:'all',view:'process'});
    render('#org-full');
    return true;
  }
  if(data.orgPick){orgInspect(data.orgPick,btn);return true;}
  if(data.film){
    if(data.film==='open'||data.film==='chapter'||data.film==='exit')o.show=false;
    return false;
  }
  if(filmState.open&&(data.level||data.scene||data.pickLevel||data.guideLevel)){
    endFilm();o.show=true;o.options=false;
  }
  if(orgOn()&&data.pick&&!$('detail-dialog').open){orgInspect(data.pick,btn);return true;}
  if(data.view||data.phase!==undefined||data.allTransfers||data.fullCase||data.station!==undefined){
    o.show=false;o.options=false;setComparison(false);
  }
  return false;
}
function setupOrg(){
 const o=orgState;
 const reflow=()=>{if(orgOn()&&o.frame&&!o.animation)placeOrg(o.frame);};
 if('ResizeObserver' in window)new ResizeObserver(reflow).observe($('org-plot'));
 else window.addEventListener('resize',reflow);
 $('team-tasks').addEventListener('toggle',()=>{
   if($('team-tasks').open)finishOrg();
   if(orgOn())renderReviews(lanePaths[orgState.path]);
 });
 $('org-details').addEventListener('toggle',()=>{if($('org-details').open)finishOrg();});
 $('film-time').addEventListener('input',()=>{o.sequence=false;});
 $('film').addEventListener('click',()=>{o.sequence=false;});
 $('org').addEventListener('keydown',e=>{if(e.key==='Tab'&&o.playing)finishOrg();});
 $('org').addEventListener('focusin',e=>{if(o.playing&&e.target.matches('[data-org-pick]:focus-visible'))finishOrg();});
 $('detail-dialog').addEventListener('close',()=>{
   if(!o.origin)return;
   o.origin=null;
   if(!orgOn())return;
   state.selection=null;renderInspector(currentModel);renderTransfers(currentModel);
   clearProcessHover();renderQuick(null,currentModel);
 });
 document.addEventListener('change',event=>{if(o.playing&&event.target.id!=='film-time')finishOrg();});
 filmMotion.addEventListener?.('change',()=>{if(filmMotion.matches)finishOrg();});
 if(['','#top','#factory','#journey'].includes(location.hash)){
   o.show=true;
   if(!filmMotion.matches)orgAuto(1,true);
   else {guidedChoice(1);render();}
 }
}

function render(focusSelector) {
  const model = compare();
  model.stages=levelComparisons(model);
  setupCopies();
  renderStory(model);
  $('resume').hidden=!state.savedInputs;
  $('resume').textContent=tr(['Restore edited assumptions','편집한 조건 복원']);
  renderControls(model);
  renderMetrics(model);
  currentModel = model;
  clearPreview();
  if (state.view === 'process') {
    renderProcess(model);
  } else if (state.view === 'map') {
    renderMap(model);
    if (isAreaView()) renderAreas(model);
  } else {
    renderLedger(model);
    adaptLedger();
  }
  renderQuick(selectedItem(),model);
  renderInspector(model);
  if (state.view==='process' && selectedItem()) {
    const item=selectedItem();
    const ref=item.from ? ownerName(nodeById[item.from])+' → '+ownerName(nodeById[item.to]) : ownerName(item);
    const kicker=$('inspector').querySelector('.detail-kicker');
    if (kicker) kicker.textContent=ref;
  }
  renderImpact(model);
  const levelColumns = [c('level'),c('prevShort'),c('comparedL1'),c('autoLinks'),c('perPerson'),'OEE'];
  $('progression').querySelectorAll('tr').forEach(row=>row.querySelectorAll('td').forEach((cell,i)=>cell.dataset.column=levelColumns[i]));
  renderMethod(model);
  paintFilm();
  orgHeader();
  if(orgOn())orgDraw(model);else {orgState.frame=orgState.layout=null;cancelAnimationFrame(orgState.animation);orgState.animation=0;}
  if (focusSelector) document.querySelector(focusSelector)?.focus({preventScroll:true});
}

function motion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
}

// The presentation view moves the live map without duplicating its inputs or IDs.
const mapPanel = document.querySelector('.map-panel');
const presentation = $('present');
$('fit-button').addEventListener('click',()=>{
  stopPlay();
  clearPreview();
  presentation.append(mapPanel);
  presentation.showModal();
  $('present-close').focus({preventScroll:true});
  if(state.view==='map') fitText();
});
$('present-close').addEventListener('click',()=>presentation.close());
presentation.addEventListener('close',()=>{
  $('process-index').before(mapPanel);
  clearPreview();
  render();
  if (!$('fit-button').hidden) $('fit-button').focus({preventScroll:true});
});
function openInspector(button) {
  const dialog = $('detail-dialog');
  if (dialog.open) return;
  quickReturn = button;
  dialog.append($('inspector'));
  dialog.showModal();
  dialog.scrollTop = 0;
}
$('detail-dialog').addEventListener('close',()=>{
  $('inspector-slot').append($('inspector'));
  if(filmState.open){quickReturn=null;return;}
  if (quickReturn?.isConnected) quickReturn.focus({preventScroll:true});
  else $('quick').querySelector('button')?.focus({preventScroll:true});
  quickReturn = null;
});
function clearSelection() {
  if ($('detail-dialog').open) $('detail-dialog').close();
  state.selection=null;
  state.areaNode=null;
  clearPreview();
  render();
  if (lastItem) document.querySelector(lastItem)?.focus({preventScroll:true});
  clearPreview();
  clearProcessHover();
  renderQuick(null,currentModel);
  lastItem=null;
}
function chooseItem(key,origin) {
  if(orgOn()&&!$('detail-dialog').open){orgInspect(key,origin);return;}
  endFilm();
  const [kind,id] = key.split(':');
  const source = origin?.closest('#viewport,#time-table,#area-view,#inspector,#p-compact,#process-map,#process-index');
  const prefix = '#' + (source?.id || 'viewport');
  const selector=prefix+' [data-pick="'+key+'"]';
  if (source?.id !== 'inspector') lastItem=selector;
  if (state.view==='process' && source?.id==='process-index' && !compact.matches) state.phase=null;
  if (selectedItem()===itemForKey(key) && source?.id !== 'inspector') { clearSelection(); return; }
  if (isAreaView() && kind==='node') state.areaNode=id;
  clearPreview();
  state.selection={kind,id};
  render(selector);
  if (source?.id==='process-index' && !$('detail-dialog').open && state.view==='process') {
    openInspector(document.querySelector(selector) || $('quick').querySelector('button'));
  } else if ($('detail-dialog').open) {
    $('detail-dialog').scrollTop=0;
    $('detail-dialog').querySelector('[data-dismiss]')?.focus({preventScroll:true});
  }
}

function chooseLevel(value,focusSelector) {
  endFilm();
  if (!levels[value]) return;
  state.level = value;
  if(state.guided)state.mode=pathMode(value);
  render(focusSelector);
}

function stopPlay() {
  if (playTimer === null) return false;
  clearInterval(playTimer);
  playTimer = null;
  return true;
}

function playLevels() {
  if (stopPlay()) {
    render('[data-play]');
    return;
  }
  playTimer = setInterval(() => {
    if (state.level >= 4) stopPlay();
    chooseLevel(state.level+1,document.activeElement?.matches('[data-play]') ? '[data-play]' : undefined);
  },1450);
  chooseLevel(1,'[data-play]');
}

$('language').addEventListener('click',() => {
  state.lang = state.lang === 'en' ? 'ko' : 'en';
  try { localStorage.setItem('flowmatic-map-language',state.lang); } catch {}
  const here=new URL(location.href);
  here.searchParams.set('lang',state.lang);
  history.replaceState(history.state,'',here);
  render('#language');
});

document.addEventListener('click',event => {
  const button = event.target.closest('button,[data-pick]');
  if (!button) return;
  const data = button.dataset;
  if(orgHandle(data,button))return;
  if(handleFilm(data,button))return;
  if(data.scene){setStory(Number(data.scene));return;}
  if(data.compare){setComparison($('advanced').hidden);return;}
  if(data.station!==undefined){
    const next=Number(data.station);
    state.phase=(!compact.matches&&state.view==='process'&&state.phase===next)?null:next;
    if(state.view!=='process'){state.view='process';state.filter='all';state.domain=state.area=state.areaNode=null;}
    state.selection=null;
    render('[data-station="'+next+'"]');
    return;
  }
  if(data.track){
    stopPlay();
    if(data.track==='path')guidedChoice(state.level);
    else state.guided=false;
    render('[data-track="'+data.track+'"]');return;
  }
  if(data.resume&&state.savedInputs){
    Object.assign(state,state.savedInputs);
    state.savedInputs=null;
    render();return;
  }
  if (data.dismiss) { $('detail-dialog').close(); return; }
  if (data.openItem) { openInspector(button); return; }
  if (data.phase !== undefined) {
    state.phase = data.phase === 'all' ? null : Number(data.phase);
    state.selection = null;
    render(data.phase==='all'?undefined:'[data-station="'+data.phase+'"]');
    return;
  }
  if (data.allTransfers) {
    state.phase = null;
    state.filter='all';
    state.selection=null;
    render();
    const list=$('process-index').querySelector('details');
    list.open=true;
    list.querySelector('summary').focus({preventScroll:true});
    return;
  }
  if (data.area !== undefined) {
    state.area = data.area === 'all' ? null : Number(data.area);
    state.areaNode = null;
    state.selection = null;
    render(state.area === null ? '[data-area="' + (data.previous || '0') + '"]' : '[data-area="all"]');
    return;
  }
  if (data.fullCase) {
    usePreset(3);
    render();
    gotoSection('#top');
    return;
  }
  if (data.pick) { chooseItem(data.pick,button); return; }
  if (data.clear) { clearSelection(); return; }
  if (data.play) { playLevels(); return; }
  if (data.guideLevel) {
    stopPlay();
    chooseLevel(Number(data.guideLevel),'#level-overview [data-guide-level="'+data.guideLevel+'"]');
    return;
  }
  if (data.level || data.pickLevel) {
    const key = data.level ? 'level' : 'pick-level';
    const value = Number(data.level || data.pickLevel);
    stopPlay();
    chooseLevel(value,'[data-' + key + '="' + value + '"]');
    return;
  }
  if (data.mode) { stopPlay(); state.guided=false; state.mode = data.mode; render('[data-mode="' + data.mode + '"]'); return; }
  if (data.scenario) { state.case = data.scenario; render('[data-scenario="' + data.scenario + '"]'); return; }
  if (data.view) {
    if (data.view !== 'time') state.compactMap = data.view === 'map' && compact.matches;
    state.view = ['time','process'].includes(data.view) ? data.view : 'map';
    state.phase=null;
    state.domain=null; state.filter='all';
    if (isAreaView()) { state.area = state.areaNode = null; state.domain = null; state.filter = 'all'; }
    state.selection = null;
    render('[data-view="' + data.view + '"]');
    return;
  }
  if (data.timeTab) { state.selection = null; state.timeTab = data.timeTab; render('[data-time-tab="' + data.timeTab + '"]'); return; }
  if (data.domain) {
    state.domain = data.domain === 'all' ? null : Number(data.domain);
    state.selection = null;
    render('[data-domain="' + data.domain + '"]');
    return;
  }
  if (data.reset) {
    state.savedInputs=null;
    state.overrides = {};
    state.annualFte = 1600;
    state.reserve = {...defaultReserve};
    render('[data-reset]');
  }
});

document.addEventListener('keydown',event => {
  if($('film-pop').open)return;
  if(event.key==='Escape'&&orgState.playing){finishOrg();return;}
  if(event.key==='Escape'&&filmState.open){event.preventDefault();endFilm();render('#film-open');return;}
  if (event.key === 'Escape' && !$('detail-dialog').open && state.selection) { event.preventDefault(); clearSelection(); return; }
  const graphic = event.target.closest('#network [data-pick],#process-map [data-pick]');
  if (graphic && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    chooseItem(graphic.dataset.pick,graphic);
  }
  const level = event.target.closest('#levels [data-level],#level-overview [data-guide-level]');
  if (level && ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)) {
    event.preventDefault();
    const index = Number(level.dataset.level||level.dataset.guideLevel);
    const previous = clamp(index-1,1,5);
    const following = clamp(index+1,1,5);
    const next = {ArrowLeft:previous,ArrowUp:previous,ArrowRight:following,ArrowDown:following,Home:1,End:5}[event.key];
    finishOrg();
    if(filmState.open){endFilm();orgState.show=true;}
    stopPlay();
    chooseLevel(next,(level.dataset.guideLevel?'[data-guide-level="':'[data-level="') + next + '"]');
  }
});

document.addEventListener('change',event => {
  const field = event.target;
  if (field.id === 'case') state.case = field.value;
  else if (field.id === 'flow-filter') { state.filter = field.value; state.selection = null; }
  else if (field.id === 'show-times') state.times = field.checked;
  else if (field.id === 'include-feedback') state.supporting = field.checked;
  else if (field.id === 'time-sort') state.sort = field.value;
  else return;
  render('#' + field.id);
});

function readInputs(form,selector) {
  return Object.fromEntries([...form.querySelectorAll(selector)].map(field => [
    field.dataset.override || field.dataset.reserve || 'fte',
    clamp(field.valueAsNumber,Number(field.min),Number(field.max))
  ]));
}

document.addEventListener('submit',event => {
  const form = event.target;
  if (form.id === 'event-input-form') {
    event.preventDefault();
    const item = selectedItem();
    if (!item) return;
    state.overrides[keyOf(item)] = readInputs(form,'[data-override]');
    render('#apply-event');
  }
  if (form.id === 'capacity-input-form') {
    event.preventDefault();
    state.annualFte = readInputs(form,'[data-fte]').fte;
    state.reserve = readInputs(form,'[data-reserve]');
    render('#apply-capacity');
  }
});

if(location.hash==='#capacity')guidedChoice(5);
render();
showRoute(location.hash,Boolean(location.hash));
initFilm();
