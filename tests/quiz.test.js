const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {assess,parseMoney} = require('../warranty.js');

// Dùng chính ngân hàng trong trang HTML để kiểm tra cả bản mở ngoại tuyến.
const html = fs.readFileSync(require.resolve('../index.html'),'utf8');
const bank = vm.runInNewContext(html.match(/const bank = (\[[\s\S]*?\n    \]);/)[1]);
const practice = new Map(bank.filter(q=>q.practice).map(q=>[q.practice,q]));
test('Mỗi câu có chủ đề chọn được, bốn lựa chọn riêng, đáp án, lời giải và nguồn',()=>{
  assert.equal(bank.length,200);
  assert.equal(new Set(bank.map(q=>q.q)).size,bank.length);
  assert.equal(practice.size,40);
  for(const q of bank){
    assert.ok(q.q && q.why && q.page && q.a[q.correct],q.q);
    assert.equal(q.a.length,4,q.q);
    assert.equal(new Set(q.a).size,4,q.q);
    assert.ok(html.includes('<option value="'+q.topic+'">'),q.topic);
  }
});

// Dữ kiện nhập độc lập với đáp án ghi trong đề. So sánh đúng đại lượng được hỏi.
const base={kind:'iphone',code:'match',timeMode:'months',monthsUsed:8};
const vip={...base,plan:'vip12',shape:'ok',vipFault:'eligible',vipChoice:'none'};
const up={...vip,vipChoice:'upgrade'};
const battery={...vip,plan:'vip24',monthsUsed:14,vipFault:'battery',health:78};
const rv={...base,plan:'impact24',cap:35e6,repairs:[15e6],scenario:'quick',equivalent:22e6,monthsUsed:14};
const sb={...base,kind:'ip17',plan:'buyback',buyStatus:'eligible',purchasePrice:20e6,buybackCurrent:14e6,buybackUpgrade:'upgrade',monthsUsed:10};
const s24={...base,plan:'s24',s24Term:36,sFault:'factory',sRemedy:'return',monthsUsed:15};
const plus={...s24,plan:'plus'};
const due='Khách bù thêm';
const calculations=[
  ['vip1',{...vip,plan:'vip6',monthsUsed:4,purchasePrice:12e6}],
  ['vip2',{...up,purchasePrice:20e6,vipCurrent:18e6,vipNewPrice:23e6},due],
  ['vip3',{...up,purchasePrice:16e6,vipCurrent:18e6,vipNewPrice:21e6}],
  ['vip4',{...up,purchasePrice:20e6,vipCurrent:16e6,vipNewPrice:22e6,vipMissing:2},due],
  ['vip5',{...vip,plan:'vip24',monthsUsed:18,purchasePrice:25e6}],
  ['vip6',{...battery,batteryPrice:1200000}],
  ['vip7',{...battery,kind:'android',monthsUsed:19,batteryPrice:900000},'Hỗ trợ 30%'],
  ['vip8',{...vip,purchasePrice:15e6,vipCurrent:12e6,vipMissing:1}],
  ['rv1',{...rv,plan:'impact12',monthsUsed:5,cap:24e6,repairs:[4e6,3e6],scenario:'repair',repairNow:1e6},'Quỹ còn trước lần này'],
  ['rv2',{...rv,repairs:[30e6],scenario:'repair',repairNow:5e6}],
  ['rv3',{...rv,monthsUsed:3,repairs:[2e6]}],
  ['rv4',rv],
  ['rv5',{...rv,monthsUsed:15,scenario:'repair',repairNow:21e6,exitType:'upgrade'}],
  ['rv6',{...rv,exitType:'upgrade',targetPrice:25e6},due],
  ['rv7',{...rv,scenario:'none',equivalent:12e6,targetPrice:17e6},due],
  ['rv8',{...rv,monthsUsed:8,repairs:[29e6],scenario:'repair',repairNow:8.5e6},'Chi phí vượt quỹ lần này','hold'],
  ['sb1',{...sb,buybackUpgrade:'sell',timeMode:'dates',startDate:'2026-01-01',receivedDate:'2026-01-21',purchasePrice:30e6,buybackCurrent:23e6}],
  ['sb2',{...sb,buybackUpgrade:'sell',monthsUsed:2,purchasePrice:25e6,buybackCurrent:18e6}],
  ['sb3',sb],
  ['sb4',{...sb,buybackCurrent:13e6,targetPrice:25e6},due],
  ['sb5',{...sb,monthsUsed:2,buybackCurrent:12e6}],
  ['sb6',{...sb,purchasePrice:30e6,monthsUsed:2,buybackCurrent:0}],
  ['s1',{...s24,sRemedy:'repair'}],
  ['s2',{...s24,kind:'mac',purchasePrice:20e6,timeMode:'dates',startDate:'2024-11-01',receivedDate:'2026-02-01'}],
  ['s3',{...s24,monthsUsed:18,purchasePrice:15e6,targetPrice:20e6},due],
  ['s4',{...s24,monthsUsed:25,purchasePrice:16e6}],
  ['s5',{...s24,monthsUsed:33,purchasePrice:12e6}],
  ['pl1',{...up,plan:'plus',accidentHistory:'no',monthsUsed:6,purchasePrice:24e6,vipCurrent:20e6,vipNewPrice:26e6},due],
  ['pl2',{...vip,plan:'plus',accidentHistory:'no',purchasePrice:20e6}],
  ['pl3',{...plus,kind:'ipad',monthsUsed:13,sRemedy:'repair'}],
  ['pl4',{...plus,monthsUsed:16,purchasePrice:25e6}],
  ['pl5',{...plus,kind:'mac',monthsUsed:20,purchasePrice:30e6,targetPrice:35e6},due]
];
for(const [id,data,row,state='ready'] of calculations) {
  test('Đối chiếu bài thực hành '+id,()=>{
    const q=practice.get(id);
    const r=assess(data);
    assert.equal(r.state,state,JSON.stringify(r.errors)+r.message);
    const actual=parseMoney(row?Object.fromEntries(r.rows)[row]:r.value);
    assert.ok(Number.isFinite(actual),q.q);
    assert.equal(parseMoney(q.a[q.correct].replace(/ đồng$/,'')),actual,q.q);
  });
}
test('Chỉ trừ giá đã duyệt trong hai ví dụ giả định',()=>{
  for(const [id,amount] of [['standard1',1400000-1100000],['pk1',1800000-1200000]]){
    const q=practice.get(id);
    assert.match(q.page,/giả định/);
    assert.equal(parseMoney(q.a[q.correct].replace(/ đồng$/,'')),amount);
  }
});
test('Mốc chưa xác định và hiệu lực gói khi lên đời',()=>{
  assert.equal(assess({...sb,monthsUsed:3,purchasePrice:30e6}).state,'hold');
  assert.equal(assess({...s24,monthsUsed:34,purchasePrice:20e6}).state,'hold');
  for(const option of [{exitType:'upgrade'},{scenario:'none'},{exitType:'both'}]){
    assert.match(assess({...rv,...option}).notes.join(' '),/hỏi quản lý về hiệu lực gói cũ/);
  }
  assert.match(assess({...rv,exitType:'exchange'}).advice,/gói cũ kết thúc.*6 tháng/);
});
