'use strict';
const status = document.getElementById('status');
let timer;
function announce(message){status.textContent=message;clearTimeout(timer);timer=setTimeout(()=>status.textContent='',3500);}
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{
  const text=button.closest('.prompt').querySelector('pre').textContent;
  try{await navigator.clipboard.writeText(text);announce('요청문을 복사했어요. AI 대화창에 붙여 넣으세요.');}
  catch{const selection=window.getSelection();const range=document.createRange();range.selectNodeContents(button.closest('.prompt').querySelector('pre'));selection.removeAllRanges();selection.addRange(range);announce('글을 선택했어요. 복사 메뉴 또는 Ctrl+C를 눌러 주세요.');}
}));
document.getElementById('printBook').addEventListener('click',()=>window.print());
document.getElementById('downloadPrompts').addEventListener('click',()=>{
  const texts=[...document.querySelectorAll('.prompt')].map(p=>p.querySelector('.prompt-head span').textContent+'\n\n'+p.querySelector('pre').textContent);
  const blob=new Blob(['\ufeffGIOMAR AI CLASS · 감성 웹 다이어리 제작 요청문\n\n'+texts.join('\n\n────────────────────\n\n')],{type:'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='GIOMAR-웹다이어리-실습요청문.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);announce('실습 요청문을 텍스트 파일로 저장했어요.');
});
// 학습 체크는 교재 전용 키에만 저장하며 다이어리 기록과 분리합니다.
const checks=[...document.querySelectorAll('[data-check]')];
try{const saved=JSON.parse(localStorage.getItem('giomar.sweetday.course.checks.v1')||'{}');checks.forEach(c=>c.checked=saved[c.dataset.check]===true);}catch{}
checks.forEach(c=>c.addEventListener('change',()=>{try{localStorage.setItem('giomar.sweetday.course.checks.v1',JSON.stringify(Object.fromEntries(checks.map(c=>[c.dataset.check,c.checked]))));}catch{announce('학습 체크를 저장하지 못했어요. 인쇄해서 표시해 주세요.');}}));
