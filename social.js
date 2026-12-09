import {load,store,sync,guard,createAttempt,safe} from './app.js';
const $=id=>document.getElementById(id);
// Original introductory study cards, grouped by the ten curriculum themes.
const rows=[
['통합적 관점','시간적 관점','사회 현상을 시대적 배경과 변화 과정에서 이해한다.','공간적 관점','지역별 주거 변화의 역사적 원인을 조사한다.'],
['통합적 관점','공간적 관점','장소와 분포 및 지역 간 관계를 중심으로 이해한다.','시간적 관점','교통망과 상점 분포의 관계를 지도에서 확인한다.'],
['인간, 사회, 환경과 행복','행복의 조건','삶의 질에는 경제적 안정뿐 아니라 관계, 자유, 건강 등도 중요하다.','경제 성장','소득이 높아져도 여가와 관계가 악화될 수 있다.'],
['인간, 사회, 환경과 행복','민주적 참여','공동체 의사 결정에 시민이 참여하는 것이다.','경제적 안정','주민이 지역 정책 토론에 참여한다.'],
['자연환경과 인간','기후 적응','기후 특성에 맞추어 생활 방식과 시설을 조정한다.','기후 완화','홍수 위험 지역에 침수 대비 시설을 설치한다.'],
['자연환경과 인간','기후 완화','온실가스 배출을 줄이거나 흡수를 늘려 기후 변화의 원인을 줄인다.','기후 적응','재생에너지로 전력 생산의 배출을 줄인다.'],
['문화와 다양성','문화 상대주의','문화를 해당 사회의 역사적·사회적 맥락에서 이해한다.','자문화 중심주의','다른 지역의 식사 관습을 그 지역의 환경과 역사에서 이해한다.'],
['문화와 다양성','자문화 중심주의','자기 문화의 기준으로 다른 문화를 평가한다.','문화 상대주의','자기 지역의 관습만 우월하다고 판단한다.'],
['생활공간과 사회','도시화','도시 인구 비중이 높아지고 도시적 생활 양식이 확산되는 과정이다.','교외화','산업과 일자리가 도시에 집중되며 도시 인구 비중이 증가한다.'],
['생활공간과 사회','교외화','도시 중심부의 인구나 기능이 주변 지역으로 이동하는 현상이다.','도시화','도심 거주자가 주변 주거 지역으로 이동한다.'],
['인권 보장과 헌법','기본권','헌법이 보장하는 인간의 기본적 권리이다.','기본 의무','시민이 자신의 의견을 자유롭게 표현한다.'],
['인권 보장과 헌법','권력 분립','국가 권력을 나누고 상호 견제하여 권력 남용을 방지한다.','권력 집중','입법부와 행정부 및 사법부가 서로 견제한다.'],
['사회 정의와 불평등','분배적 정의','재화와 기회를 정당한 기준에 따라 분배하는 문제를 다룬다.','교정적 정의','장학금 지급 기준의 공정성을 논의한다.'],
['사회 정의와 불평등','교정적 정의','잘못된 행위로 발생한 불균형을 바로잡는 문제를 다룬다.','분배적 정의','피해에 대한 정당한 배상 기준을 논의한다.'],
['시장경제와 지속가능발전','기회비용','선택으로 포기한 대안 중 가치가 가장 큰 것의 가치이다.','매몰비용','두 활동 중 하나를 선택하면서 다른 활동의 편익을 포기한다.'],
['시장경제와 지속가능발전','비교 우위','다른 생산자보다 상대적으로 낮은 기회비용으로 생산하는 능력이다.','절대 우위','두 국가가 상대적으로 기회비용이 낮은 상품에 특화한다.'],
['세계화와 평화','세계화','국가와 지역 사이의 교류와 상호 의존이 확대되는 과정이다.','지역화','여러 나라의 기업이 생산과 유통 과정에서 협력한다.'],
['세계화와 평화','적극적 평화','직접적 폭력뿐 아니라 구조적 폭력도 줄어든 상태를 지향한다.','소극적 평화','차별과 빈곤을 줄이는 제도를 마련한다.'],
['미래와 지속가능한 삶','지속가능발전','미래 세대의 필요 충족 능력을 훼손하지 않으면서 현재의 필요를 충족하는 발전이다.','단기 성장','자원 이용과 환경 보전 및 사회적 형평성을 함께 고려한다.'],
['미래와 지속가능한 삶','고령화','전체 인구에서 고령 인구의 비중이 증가하는 현상이다.','인구 증가','고령 인구 비율이 10%에서 20%로 상승한다.']];
const units=[...new Set(rows.map(r=>r[0]))];for(const id of ['era','category','skill']){$(id).replaceChildren();units.forEach((u,i)=>$(id).add(new Option((id==='era'?(i<5?'통합사회 1 · ':'통합사회 2 · '):'')+u,u)))}
function el(tag,text){const n=document.createElement(tag);n.textContent=text;return n}function cards(){const root=$('timeline');root.replaceChildren();for(const r of rows.filter(r=>r[0]===$('era').value)){const d=el('details','');d.append(el('summary',r[1]),el('p',r[2]),el('p','비교 대상: '+r[3]),el('p','사례: '+r[4]),el('p','관계도: '+r[0]+' → '+r[1]+' → '+r[4]));const other=rows.find(x=>x[1]===r[3]);if(other)d.append(el('p',other[1]+': '+other[2]));const b=el('button','AI 학습 자료로 사용');b.onclick=()=>{$('title').value=r[1];$('category').value=$('skill').value=r[0];$('passage').value=r[2]+'\n사례: '+r[4]};d.append(b);root.append(d)}}$('era').onchange=cards;cards();
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const norm=s=>s.trim().replace(/\s/g,'').toLowerCase();let current,owner;function due(r){const a=load().events.filter(e=>e.questionId===r[1]).sort((a,b)=>Date.parse(b.occurred_at)-Date.parse(a.occurred_at));if(!a.length)return false;const i=a.findIndex(e=>!e.correct),n=i<0?a.length:i;return Date.now()-Date.parse(a[0].occurred_at)>=(a[0].correct?[1,3,7,14,30][Math.min(4,Math.max(0,n-1))]:0)*86400000}
function start(review=false){owner=guard();current=null;const pool=rows.filter(r=>review?due(r):r[0]===$('era').value);if(!pool.length){$('quizResult').textContent='복습 예정 문제가 없습니다.';return}const r=shuffle(pool)[0],type=$('quizType').value;let answer=r[1],q=r[2]+' 해당 개념은?',options=[];if(type==='mc')options=shuffle([answer,...shuffle(rows.filter(x=>x!==r)).slice(0,4).map(x=>x[1])]);if(type==='blank')q=r[4]+' 이 사례의 핵심 개념: ____';if(type==='ox'){const yes=Math.random()<.5;q=(yes?r[1]:r[3])+' — '+r[2];answer=yes?'O':'X';options=['O','X']}current={r,answer};$('question').textContent=q;$('choices').replaceChildren();for(const o of options){const b=el('button',o);b.onclick=()=>$('quizAnswer').value=o;$('choices').append(b)}$('quizAnswer').value='';$('quizResult').textContent=''}
$('startQuiz').onclick=safe(()=>start());$('dueQuiz').onclick=safe(()=>start(true));$('gradeQuiz').onclick=safe(async()=>{if(!current||guard()!==owner)throw Error('문제를 다시 시작하세요');const a=$('quizAnswer').value;if(!a.trim())throw Error('답을 입력하세요');const c=current;current=null;const correct=norm(a)===norm(c.answer),v=load();v.events.push({...createAttempt('social',c.r[0],correct),questionId:c.r[1],title:c.r[1],answer:a});store(v);$('quizResult').textContent=(correct?'정답':'오답')+' · 정답: '+c.answer+' · '+c.r[2];await sync()});
$('dataUse').onclick=()=>{$('title').value='인구 구조 변화';$('category').value=$('skill').value='미래와 지속가능한 삶';$('passage').value='가상 국가 연령별 인구 비율(유소년/생산연령/고령): 2000년 25/65/10%, 2020년 15/65/20%, 2040년 10/55/35%. 전체 인구수는 주어지지 않음.'};$('dataCheck').onclick=safe(async()=>{guard();const a=$('dataAnswer').value;if(!a)throw Error('선택하세요');const correct=a==='2',v=load();v.events.push({...createAttempt('social','미래와 지속가능한 삶',correct),questionId:'고령화',title:'인구 구조 자료',answer:a});store(v);$('dataResult').textContent=(correct?'정답':'오답')+' · 고령 인구 비율은 증가하지만 전체 인구수 변화는 알 수 없습니다.';await sync()});
