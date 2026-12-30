// Kiểm tra riêng với Playwright và Chromium bằng lệnh node tests/money-input.cjs
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

test('Ô tiền cập nhật sau khi bộ gõ xác nhận, kể cả khi đã có dấu phẩy', async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({locale:'vi-VN'});
  await page.goto(new URL('../bao-hanh.html',pathToFileURL(__filename)).href);
  const field = id => page.locator('#'+id);
  await field('kind').selectOption('iphone');
  await field('months').click();
  await field('monthsUsed').fill('1');
  await field('code').selectOption('match');
  await field('scenario').selectOption('quick');

  // Dùng bộ gõ Chromium để tái hiện chuỗi input đang soạn và compositionend.
  const session = await page.context().newCDPSession(page);
  async function commit(text) {
    await session.send('Input.imeSetComposition',{
      text,selectionStart:text.length,selectionEnd:text.length
    });
    await session.send('Input.insertText',{text});
  }
  await field('cap').focus();
  await commit('35000000');
  await field('equivalent').focus();
  await commit('22000000');
  const cost = field('repair0');
  await cost.fill('1500000');
  assert.equal(await cost.inputValue(),'1,500,000');
  await cost.press('End');
  await commit('0');
  assert.equal(await cost.inputValue(),'15,000,000');
  assert.equal(await cost.getAttribute('aria-invalid'),'false');
  assert.equal(await field('cap').inputValue(),'35,000,000');
  assert.equal(await field('equivalent').inputValue(),'22,000,000');
  const amount = label => field('breakdown').locator('div').filter({hasText:label}).locator('dd').innerText();
  assert.equal(await amount('Quỹ còn trước lần này'),'20,000,000 đ');
  assert.equal(await field('resultValue').innerText(),'4,200,000 đ');
  assert.equal(await amount('Phí đổi 10%'),'2,200,000 đ');
  assert.equal(await amount('Chênh lệch thiếu quỹ'),'2,000,000 đ');
  assert.ok(await field('print').isEnabled());
  await field('scenario').selectOption('repair');
  await field('repairNow').fill('3000000');
  await field('compare').selectOption('yes');
  assert.equal(await field('resultValue').innerText(),'300,000 đ');
  assert.equal(await field('alternatives').locator('div').filter({hasText:'Đổi nhanh'}).locator('dd').innerText(),'4,200,000 đ');
  await field('scenario').selectOption('quick');

  await cost.fill('1000');
  await cost.press('End');
  await commit('000');
  assert.equal(await cost.inputValue(),'1,000,000');
  assert.equal(await field('resultValue').innerText(),'2,200,000 đ');
  assert.equal(await amount('Chênh lệch thiếu quỹ'),'0 đ');
  await cost.fill('-3,000,000');
  assert.equal(await cost.getAttribute('aria-invalid'),'true');
  assert.ok(await field('print').isDisabled());
});

test('Tháng 13 chuyển từ sửa sang đổi máy hoặc hoàn để lên đời và cập nhật phiếu', async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({locale:'vi-VN',viewport:{width:390,height:844}});
  await page.goto(new URL('../bao-hanh.html',pathToFileURL(__filename)).href);
  const field = id => page.locator('#'+id);
  await field('plan').selectOption('impact24');
  await field('kind').selectOption('iphone');
  await field('months').click();
  await field('monthsUsed').fill('13');
  await field('code').selectOption('match');
  await field('scenario').selectOption('repair');
  await field('cap').fill('35000000');
  await field('repair0').fill('15000000');
  await field('repairNow').fill('21000000');
  assert.ok(await field('print').isDisabled());
  await field('equivalent').fill('22000000');
  assert.equal(await field('resultValue').innerText(),'4,200,000 đ');
  assert.match(await field('alternatives').innerText(),/14,500,000 đ/);
  await field('exitType').selectOption({label:'Hoàn tiền để lên đời'});
  await field('targetPrice').fill('25000000');
  assert.equal(await field('resultValue').innerText(),'14,500,000 đ');
  assert.match(await field('breakdown').innerText(),/10,500,000 đ/);
  assert.ok(await field('print').isEnabled());
  await field('exitType').selectOption('exchange');
  assert.equal(await field('resultValue').innerText(),'4,200,000 đ');
  assert.doesNotMatch(await field('resultPanel').textContent(),/14,500,000|10,500,000|25,000,000/);
  await field('repairNow').fill('20000000');
  assert.equal(await field('exitType').count(),0);
  assert.equal(await field('resultValue').innerText(),'2,000,000 đ');
});

test('Đổi nhanh trên điện thoại, sao chép lời tư vấn và xóa số tiền cũ', async t => {
  const browser=await chromium.launch();
  t.after(()=>browser.close());
  const page=await browser.newPage({locale:'vi-VN',viewport:{width:320,height:640},permissions:['clipboard-read','clipboard-write']});
  await page.goto(new URL('../bao-hanh.html',pathToFileURL(__filename)).href);
  const field=id=>page.locator('#'+id);
  await field('kind').selectOption('iphone');
  await field('startDate').fill('2026-01-12');
  await field('receivedDate').fill('2026-03-12');
  await field('code').selectOption('match');
  await field('scenario').selectOption('quick');
  assert.equal(await field('exitType').inputValue(),'exchange');
  await field('cap').fill('35000000');
  await field('repair0').fill('15000000');
  await field('equivalent').fill('22000000');
  await field('exitType').selectOption('upgrade');
  await field('targetPrice').fill('25000000');
  await field('calculate').click();
  assert.equal(await field('resultValue').innerText(),'14,500,000 đ');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),320);
  const text=await field('adviceText').textContent();
  assert.match(text,/12\/01\/2027.*14,5 triệu.*10,5 triệu/s);
  await field('copyAdvice').click();
  await field('copyStatus').getByText(/Đã sao chép/).waitFor({timeout:3000});
  assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),text);
  await field('targetPrice').fill('26000000');
  assert.equal(await field('copyStatus').textContent(),'');
  assert.match(await field('adviceText').textContent(),/11,5 triệu/);
  await field('exitType').selectOption('exchange');
  assert.doesNotMatch(await field('adviceText').textContent(),/14,5 triệu|11,5 triệu/);
  await field('exitType').selectOption('upgrade');
  await field('repair0').fill('35000000');
  assert.ok(await field('advice').isHidden());
  assert.equal(await field('adviceText').textContent(),'');
  await field('repair0').fill('0');
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined}));
  await field('copyAdvice').click();
  assert.match(await page.evaluate(()=>getSelection().toString()),/16,5 triệu/);
  await field('clear').click();
  assert.equal(await field('adviceText').textContent(),'');
  assert.ok(await field('copyAdvice').isHidden());
});
