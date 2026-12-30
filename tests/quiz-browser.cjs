// Chạy với Playwright và Chromium bằng lệnh node tests/quiz-browser.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

test('Luyện tại quầy trên điện thoại, lọc từng chủ đề và ôn lại câu bỏ qua', async t=>{
  const browser=await chromium.launch();
  t.after(()=>browser.close());
  const page=await browser.newPage({viewport:{width:320,height:640},locale:'vi-VN'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(new URL('../index.html?mode=practice',pathToFileURL(__filename)).href);
  assert.equal(await page.locator('.mode.active').getAttribute('data-mode'),'practice');
  assert.match(await page.locator('#startBtn').innerText(),/40 câu/);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),320);
  const counts=await page.evaluate(()=>{
    const totals={};
    for(const option of document.querySelectorAll('#topic option')){
      const topic=option.value;
      if(topic==='all'||topic==='Tình huống')continue;
      document.getElementById('topic').value=topic;
      document.getElementById('topic').dispatchEvent(new Event('change'));
      document.getElementById('startBtn').click();
      if(run.some(q=>q.topic!==topic||!q.practice))throw Error(topic);
      totals[topic]=run.length;
      while(index<run.length)document.getElementById('skipBtn').click();
      document.getElementById('homeBtn').click();
    }
    return totals;
  });
  assert.equal(Object.values(counts).reduce((a,b)=>a+b),40);
  assert.ok(Object.values(counts).every(n=>n>0));
  assert.equal(counts['Rơi vỡ / rơi nước'],9);
  await page.selectOption('#topic','all');
  await page.click('#startBtn');
  const skipped=await page.locator('#questionText').innerText();
  await page.click('#skipBtn');
  const score=await page.evaluate(()=>{
    while(index<run.length){
      const item=run[index];
      const answer=[...document.querySelectorAll('.answer')].find(b=>b.lastChild.textContent===item.a[item.correct]);
      answer.click();
      if(!document.querySelector('#feedback.show.good')||document.documentElement.scrollWidth>320)throw Error(item.q);
      document.getElementById('nextBtn').click();
    }
    return document.querySelector('.result-score').innerText;
  });
  assert.match(score,/39\s*\/\s*40/);
  assert.equal(await page.locator('.missed-item b').first().innerText(),skipped);
  await page.click('#retryWrong');
  assert.equal(await page.locator('#questionText').innerText(),skipped);
  assert.equal(await page.locator('#qMeta').innerText(),'CÂU 1 / 1');
  assert.deepEqual(errors,[]);
});
