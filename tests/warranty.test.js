const test = require('node:test');
const assert = require('node:assert/strict');
const {assess,parseMoney,money,addMonths} = require('../warranty.js');

// 39 tình huống đối chiếu tại quầy. Dữ liệu giả, đơn vị đồng.
const common = {kind:'iphone',timeMode:'months',monthsUsed:10,code:'match'};
const vip = {...common,plan:'vip12',shape:'ok',vipFault:'eligible',vipChoice:'none',purchasePrice:20000000};
const upgrade = {...vip,vipChoice:'upgrade',vipCurrent:18000000,vipNewPrice:23000000};
const impact = {...common,plan:'impact12',monthsUsed:1,scenario:'repair',cap:35000000,repairs:[15000000],repairNow:3000000};
const exit = {...impact,scenario:'exit',equivalent:22000000};
const year2 = {...impact,plan:'impact24',monthsUsed:13,equivalent:22000000,repairNow:21000000};
const s24 = {...common,plan:'s24',s24Term:36,monthsUsed:15,sFault:'factory',sRemedy:'return',purchasePrice:4800000};
const buy = {...common,kind:'ip17',plan:'buyback',buyStatus:'eligible',purchasePrice:20000000,buybackCurrent:0,buybackUpgrade:'sell'};
const low = {...buy,buybackCurrent:12000000,buybackUpgrade:'upgrade'};
const cases = [
  ['Tiêu chuẩn, thời gian tổng',{plan:'standard',kind:'android'},'7–14 ngày làm việc'],
  ['VIP 6 còn hạn',{...vip,plan:'vip6',monthsUsed:5,vipChoice:'same'},'Đổi 1:1'],
  ['VIP 6 quá hạn',{...vip,plan:'vip6',monthsUsed:7},/vượt thời hạn/],
  ['VIP 12 thiếu máy sau 7 ngày',vip,14000000],
  ['VIP thiếu hai món',{...vip,vipMissing:2,vipCurrent:18000000},12200000],
  ['VIP 24 giới hạn 12 tháng',{...vip,plan:'vip24',monthsUsed:18},12800000],
  ['VIP lên đời',upgrade,16200000],
  ['VIP trần giá mua',{...upgrade,vipCurrent:22000000,vipNewPrice:25000000},18000000],
  ['VIP máy mới ngang giá',{...upgrade,vipNewPrice:18000000},/phải cao hơn/],
  ['Sửa trong hạn mức',impact,300000],
  ['Không sửa được, còn máy',{...exit,repairs:[4000000,6000000,5000000]},4200000],
  ['Có máy nhưng lên đời',{...exit,exitType:'upgrade'},14500000],
  ['Không sửa được, hết máy',{...exit,scenario:'none'},17600000],
  ['Còn đủ quỹ để đổi',{...exit,repairs:[0]},2200000],
  ['Vượt quỹ năm hai, đổi máy có bù chênh lệch',year2,4200000],
  ['S24+ nhập lại',s24,2640000],
  ['Plus năm hai',{...s24,plan:'plus'},2640000],
  ['Plus hết hạn',{...s24,plan:'plus',monthsUsed:25},/vượt thời hạn/],
  ['S-BuyBack nửa tháng',{...buy,monthsUsed:'0,5'},16000000],
  ['S-BuyBack tháng 2',{...buy,monthsUsed:2},14000000],
  ['S-BuyBack tháng 10',buy,13000000],
  ['S-BuyBack tháng 15',{...buy,monthsUsed:15},13000000],
  ['S-BuyBack tháng 16',{...buy,monthsUsed:16},/vượt thời hạn/],
  ['Lên đời, giá thu cao hơn cam kết',{...low,buybackCurrent:14000000},14400000],
  ['Tháng âm',{...upgrade,monthsUsed:-1},/nguyên không âm/],
  ['Tháng lẻ',{...vip,monthsUsed:1.5},/nguyên không âm/],
  ['Nửa món thiếu',{...vip,vipMissing:0.5},/nguyên không âm/],
  ['S24+ còn bảo hành hãng',{...s24,monthsUsed:5},/sau bảo hành hãng/],
  ['S24+ quá hạn',{...s24,monthsUsed:37},/vượt thời hạn/],
  ['S24+ nhập lại âm',{...s24,monthsUsed:34},/kết quả âm/],
  ['Gói rơi vỡ 24 tháng cho Android',{...impact,plan:'impact24',kind:'android'},/chỉ dành cho iPhone/],
  ['Tiền sửa âm',{...impact,repairNow:'-3,000,000'},/nguyên không âm/],
  ['Plus năm một còn máy',{...vip,plan:'plus',accidentHistory:'no',vipChoice:'same'},'Đổi 1:1'],
  ['Quỹ hết, tránh tính trùng',{...impact,repairs:[35000000]},/tránh cộng trùng/],
  ['Giá trị lên đời âm',{...exit,exitType:'upgrade',repairs:[34000000]},/bị âm/],
  ['Chủ động đổi nhanh khi thiếu quỹ ở tháng 13',{...year2,scenario:'quick'},4200000],
  ['S-BuyBack tròn tháng 1',{...buy,monthsUsed:1},/ranh giới|hai khoảng/],
  ['S-BuyBack tròn tháng 3',{...buy,monthsUsed:3},/ranh giới|hai khoảng/],
  ['Lên đời khi giá thu thấp',low,13000000],
];

const screen={...vip,vipFault:'screen',vipChoice:'same'};
const battery={...vip,plan:'vip24',monthsUsed:13,vipFault:'battery',batteryPrice:1000000,health:79};
const dates={timeMode:'dates',startDate:'2024-02-29',receivedDate:'2025-03-01'};
const extras=[
  ['Tiêu chuẩn loại trừ chân sạc',{plan:'standard',kind:'iphone',standardIssue:'port'},/không thuộc phạm vi/],
  ['Tiêu chuẩn thẩm định tivi',{plan:'standard',kind:'tv'},'7–14 ngày làm việc'],
  ['Tivi VIP năm đầu chưa có máy',{...vip,kind:'tv',tvFault:'eligible',vipChoice:'wait'},'Tối đa 7 ngày làm việc'],
  ['S24+ chưa có kết luận',{...s24,sFault:'pending'},/kết luận/],
  ['Rơi vỡ hoàn âm sát 0 đ vẫn dừng',{...exit,exitType:'upgrade',equivalent:22000001,repairs:[29500000]},/bị âm/],
  ['TV VIP năm hai do hãng xác nhận',{...vip,kind:'tv',plan:'vip24',monthsUsed:15,tvFault:'eligible',vipChoice:'same'},'Đổi 1:1'],
  ['TV thiếu kết luận hãng',{...vip,kind:'tv',tvFault:'pending'},/TTBH hãng tivi/],
  ['TV lỗi người dùng',{...vip,kind:'tv',tvFault:'out'},/VIP chỉ áp dụng/],
  ['VIP 6 đúng hạn',{...vip,plan:'vip6',monthsUsed:6},16400000],
  ['VIP 12 đến ngày đổi qua năm',{...vip,timeMode:'dates',startDate:'2025-11-15',receivedDate:'2026-01-20',exchangeDate:'2026-02-01'},18200000],
  ['VIP pin có nửa đồng',{...battery,batteryPrice:1000005},700003],
  ['Gói rơi 24 tháng đổi nhanh tháng 3',{...year2,monthsUsed:3,scenario:'quick'},4200000],
  ['Gói rơi 24 tháng đổi nhanh tháng 14',{...year2,monthsUsed:14,scenario:'quick'},4200000],
  ['Gói rơi lỗi hãng đã sửa tai nạn',{...year2,scenario:'factory',accidentHistory:'yes'},/đã sửa/],
  ['Plus năm hai phím vật lý',{...s24,plan:'plus',sFault:'pin'},/loại trừ/],
  ['Plus năm hai iPad cũ được sửa',{...s24,plan:'plus',kind:'padOld',sRemedy:'repair'},0],
  ['S24+ mốc cuối còn giá trị dương',{...s24,monthsUsed:33},48000],
  ['S24+ lỗi do sử dụng',{...s24,sFault:'user'},/loại trừ/],
  ['S24+ MacBook hết hạn hãng đúng ngày mua cộng 12 tháng',{...s24,kind:'mac',monthsUsed:12},/sau bảo hành hãng/],
  ['BuyBack đang thu cao hơn 1 đồng và lên đời',{...low,buybackCurrent:13000001},13400001],
  ['BuyBack đang thu kém 1 đồng và lên đời',{...low,buybackCurrent:12999999},13000000],
  ['BuyBack đúng mốc 15 tháng',{...buy,...dates,receivedDate:'2025-05-29'},13000000],
  ['BuyBack quá 15 tháng một ngày',{...buy,...dates,receivedDate:'2025-05-30'},/vượt thời hạn/],
  ['BuyBack chỉ tra cam kết',{...low,buybackCurrent:0,bonusConfirmed:'yes',targetPrice:25000000},13000000],
  ['BuyBack đang chờ thẩm định',{...buy,buyStatus:'pending'},/thẩm định/],
  ['BuyBack sai mã',{...buy,code:'mismatch'},/không khớp/],
  ['Đồng hồ quá hạn 15 ngày',{plan:'accessory',accessory:'watch',daysUsed:16},/Ngoài mốc/],
  ['Audio ngày 30',{plan:'accessory',accessory:'audio',daysUsed:30},/40%/],
  ['Audio quá 60 ngày',{plan:'accessory',accessory:'audio',daysUsed:61},/Ngoài mốc/],
  ['VIP phím tháng 12',{...battery,monthsUsed:12,vipFault:'key',vipChoice:'same'},'Đổi 1:1'],
  ['VIP pin đúng ngày tròn năm',{...battery,...dates,receivedDate:'2025-02-28',vipChoice:'same'},'Đổi 1:1'],
  ['VIP pin ngày kế tiếp',{...battery,...dates},700000],
  ['VIP lỗi khác tháng 13',{...battery,vipFault:'eligible',vipChoice:'same'},'Đổi 1:1'],
  ['VIP tháng 15 có máy lên đời',{...upgrade,plan:'vip24',monthsUsed:15},16200000],
  ['VIP tháng 15 thiếu máy tính 12 tháng',{...vip,plan:'vip24',monthsUsed:15,purchasePrice:25000000},16000000],
  ['VIP tháng 24 thiếu máy vẫn tính 12 tháng',{...vip,plan:'vip24',monthsUsed:24,purchasePrice:25000000},16000000],
  ['Rơi vỡ đúng ngày tròn năm, sửa vượt quỹ',{...year2,...dates,receivedDate:'2025-02-28'},/tránh cộng trùng/],
  ['Rơi vỡ tháng 15 trong quỹ',{...year2,monthsUsed:15,repairNow:10000000},1000000],
  ['Rơi vỡ tháng 15 hết máy đổi, không sửa được',{...year2,monthsUsed:15,scenario:'none'},17600000],
  ['Rơi vỡ 12 tháng hết hạn',{...impact,monthsUsed:13},/vượt thời hạn/],
  ['VIP còn pin đúng 80%',{...battery,health:80},/dưới 80/],
  ['VIP hỗ trợ 30% pin iPhone',battery,700000],
  ['VIP pin Android do TTBH xác nhận',{...battery,kind:'android'},700000],
  ['VIP phím năm hai',{...battery,vipFault:'key'},/12 tháng đầu/],
  ['VIP chân sạc',{...vip,vipFault:'port'},'Bảo hành sửa chữa'],
  ['VIP ngoại hình',{...vip,shape:'damaged'},/loại trừ VIP/],
  ['VIP chưa có kết luận',{...vip,vipFault:'pending'},/xác nhận từ TTBH/],
  ['VIP xác minh mã',{...vip,code:'unreadable'},/5–7/],
  ['VIP 3 điểm chết',{...screen,deadPixels:3},'Đổi 1:1'],
  ['VIP 1 điểm 1 mm',{...screen,deadPixels:1,pixelSize:1},'Đổi 1:1'],
  ['VIP chưa đo điểm chết',{...screen,deadPixels:2},/Điểm lớn nhất/],
  ['VIP chưa đạt ngưỡng',{...screen,deadPixels:2,pixelSize:0.9},/ít nhất 3/],
  ['VIP hoàn 80% hoặc 85%',{...vip,vipChoice:'refund'},/chưa phân định/],
  ['VIP 6 món thiếu không áp trần tùy ý',{...vip,vipMissing:6,vipCurrent:18000000},8600000],
  ['VIP không có số âm do thiếu món',{...vip,vipMissing:20,vipCurrent:18000000},/Khoản trừ vượt/],
  ['Rơi vỡ không xác định được mã',{...impact,code:'unreadable'},/không thể nhận/],
  ['Rơi vỡ chưa kiểm tra mã',{...impact,code:'unknown'},/Kiểm tra lại/],
  ['Rơi vỡ chạm hạn mức',{...year2,repairNow:20000000},2000000],
  ['Tháng 12 chưa áp dụng chuyển đổi khi sửa vượt quỹ',{...year2,monthsUsed:12},/tránh cộng trùng/],
  ['Tháng 13 vượt quỹ 1 đồng, quỹ đủ giá máy đổi',{...year2,repairNow:20000001,equivalent:19000000},1900000],
  ['Tháng 13 quỹ vừa bằng giá máy đổi',{...year2,equivalent:20000000},2000000],
  ['Tháng 24 sửa vượt quỹ, khách chọn đổi máy',{...year2,monthsUsed:24,exitType:'exchange'},4200000],
  ['Tháng 13 hoàn tiền để lên đời',{...year2,exitType:'upgrade'},14500000],
  ['Hoàn để lên đời khi quỹ đủ',{...year2,equivalent:18000000,exitType:'upgrade'},13500000],
  ['Hoàn để lên đời bị âm',{...year2,exitType:'upgrade',repairs:[34000000]},/bị âm/],
  ['Ngày đầu năm hai, hoàn để lên đời',{...year2,...dates,exitType:'upgrade'},14500000],
  ['Quá hạn không được tính hoàn để lên đời',{...year2,monthsUsed:25,exitType:'upgrade'},/vượt thời hạn/],
  ['Đổi nhanh đủ quỹ',{...exit,scenario:'quick',repairs:[0]},2200000],
  ['Đổi nhanh khi quỹ vừa bằng giá máy',{...exit,scenario:'quick',repairs:[13000000]},2200000],
  ['Đổi nhanh khi quỹ thiếu 1 đồng',{...exit,scenario:'quick',repairs:[13000001]},2200001],
  ['Đổi nhanh khi hết quỹ',{...exit,scenario:'quick',repairs:[35000000]},24200000],
  ['Đổi nhanh, chọn lên đời',{...exit,scenario:'quick',exitType:'upgrade',targetPrice:25000000},14500000],
  ['Đổi nhanh, lên đời khi đủ quỹ',{...exit,scenario:'quick',exitType:'upgrade',repairs:[0]},16500000],
  ['Đổi nhanh, so sánh hai lựa chọn',{...exit,scenario:'quick',exitType:'both'},4200000],
  ['Đổi nhanh, gói 24 tháng lên đời',{...year2,...dates,scenario:'quick',exitType:'upgrade'},14500000],
  ['Đổi nhanh, khoản hoàn âm',{...exit,scenario:'quick',exitType:'upgrade',repairs:[35000000]},/bị âm/],
  ['Đổi nhanh, thiếu giá máy tương đương',{...exit,scenario:'quick',exitType:'upgrade',equivalent:''},/Giá máy cũ/],
  ['Rơi vỡ xét VIP',{...vip,plan:'impact12',scenario:'factory',accidentHistory:'no'},14000000],
  ['Plus đã sửa do rơi',{...vip,plan:'plus',accidentHistory:'yes'},/đã sửa/],
  ['S24+ 24 tháng hết hạn',{...s24,s24Term:24,monthsUsed:25},/vượt thời hạn/],
  ['S24+ không có thời hạn',{...s24,s24Term:''},/Thời hạn/],
  ['S24+ sửa miễn phí',{...s24,sRemedy:'repair'},0],
  ['Plus năm hai sửa miễn phí',{...s24,plan:'plus',sRemedy:'repair'},0],
  ['S24+ loại trừ pin',{...s24,sFault:'pin'},/loại trừ/],
  ['S24+ ví dụ không xác định phạm vi',{...s24,kind:'premium'},/minh họa/],
  ['S-BuyBack không đúng dòng',{...buy,kind:'iphone'},/17 Pro Max/],
  ['S-BuyBack đã hết gói đi kèm',{...buy,buyStatus:'ended'},/hiệu lực/],
  ['S-BuyBack xác nhận 70%',{...buy,monthsUsed:1,tier80:70},14000000],
  ['S-BuyBack xác nhận 65%',{...buy,monthsUsed:3,tier70:65},13000000],
  ['Giá thấp hơn, bỏ qua cờ cộng 2% của bản cũ',{...low,bonusConfirmed:'yes'},13000000],
  ['Bán riêng dù giá thu cao hơn vẫn không cộng 2%',{...buy,buybackCurrent:14000000},14000000],
  ['Lên đời bằng giá cam kết',{...low,buybackCurrent:13000000},13000000],
  ['Ngày tiếp nhận trước ngày mua',{...vip,...dates,receivedDate:'2024-02-28'},/Ngày tiếp nhận/],
  ['Ngày không tồn tại',{...vip,...dates,receivedDate:'2025-02-29'},/Ngày không hợp lệ/],
  ['VIP đúng ngày hết hạn',{...vip,...dates,receivedDate:'2025-02-28'},12800000],
  ['VIP sau ngày hết hạn',{...vip,...dates},/vượt thời hạn/],
  ['S24+ ngày đầu năm hai',{...s24,...dates},2928000],
  ['S24+ hãng vẫn nhận',{...s24,...dates,brandEnd:'2025-03-01'},/sau bảo hành hãng/],
  ['S24+ tính đến ngày đổi',{...s24,...dates,exchangeDate:'2025-05-05'},2640000],
  ['S24+ ngày đổi không hợp lệ',{...s24,...dates,exchangeDate:'2025-02-28'},/trước ngày tiếp nhận/],
  ['Plus năm một theo ngày',{...vip,...dates,plan:'plus',accidentHistory:'no',receivedDate:'2025-02-28',vipChoice:'same'},'Đổi 1:1'],
  ['Plus qua năm hai theo ngày',{...s24,...dates,plan:'plus',sRemedy:'repair'},0],
  ['S-BuyBack tròn tháng cuối tháng',{...buy,...dates,startDate:'2025-01-31',receivedDate:'2025-02-28'},/hai khoảng/],
  ['S-BuyBack sang tháng hai',{...buy,...dates,startDate:'2025-01-31'},14000000],
  ['Tra cứu dây sạc tai nghe',{plan:'accessory',accessory:'lead'},'Không bảo hành'],
  ['Audio cần duyệt ngày 31',{plan:'accessory',accessory:'audio',daysUsed:31},/50%/],
  ['Apple Watch cũ ngày 30',{plan:'accessory',accessory:'awOld',daysUsed:30},/15%/]
];
for(const [i,[name,data,expected]] of [...cases,...extras].entries()) {
  test((i+1)+' · '+name,()=>{
    const r=assess(data);
    if (expected instanceof RegExp) {
      assert.notEqual(r.state,'ready');
      assert.equal(r.advice,'');
      assert.equal(r.value,undefined);
      assert.match([r.message,...r.errors.map(e=>e.message)].join(' '),expected);
    } else {
      assert.deepEqual(r.errors,[]);
      assert.equal(r.state,'ready',r.message);
      assert.ok(r.guide?.heading && r.guide.detail);
      assert.doesNotMatch(r.guide.detail,/NaN|undefined|null/);
      assert.match(r.advice,/^Dạ, /);
      assert.doesNotMatch(r.advice,/undefined|NaN|null|TTBH|IMEI/);
      if (typeof expected==='number' && expected>0) {
        const amounts=Array.from(r.advice.matchAll(/([\d,]+) (triệu |nghìn )?đồng/g),([,digits,unit])=>
          unit ? Math.round(Number(digits.replace(',','.'))*(unit==='triệu '?1000000:1000)) : parseMoney(digits));
        assert.ok(amounts.includes(Math.round(expected)),r.advice);
      }
      assert.equal(r.value,typeof expected==='number'?money(expected):expected);
    }
  });
}
test('Định dạng tiền và ngày cuối tháng',()=>{
  for(const input of ['25000000','25,000,000','25.000.000,00','25,000,000.00','25 000 000 ₫','25.000.000 VND']) {
    assert.equal(parseMoney(input),25000000);
  }
  for(const input of ['','-3,000,000','2.2','3.000,400','1,500.01','1e6','3,00,0','1000000000000','1,000,00']) {
    assert.ok(Number.isNaN(parseMoney(input)),input);
  }
  assert.equal(money(25000000),'25,000,000 đ');
  assert.equal(addMonths('2024-01-31',1),'2024-02-29');
});
test('Lời tư vấn đổi nhanh nêu hạn gói, khoản trừ và tiền bù theo đúng lựa chọn',()=>{
  const data={...year2,...dates,scenario:'quick',exitType:'upgrade',targetPrice:25000000,serial:'PRIVATE',caseNotes:'NỘI BỘ'};
  const r=assess(data);
  assert.match(r.advice,/rơi vỡ, rơi nước 24 tháng.*28\/02\/2026/);
  assert.match(r.advice,/35 triệu.*15 triệu.*20 triệu.*22 triệu.*2 triệu.*75%.*16,5 triệu.*14,5 triệu.*25 triệu.*bù thêm 10,5 triệu/s);
  assert.doesNotMatch(r.advice,/PRIVATE|NỘI BỘ|10%|4,2 triệu|tiền mặt|21 triệu/);
  assert.equal(Object.fromEntries(r.rows)['Khách bù thêm'],'10,500,000 đ');
  const both=assess({...data,exitType:'both'});
  assert.match(both.advice,/4,2 triệu.*14,5 triệu/s);
  assert.doesNotMatch(both.advice,/10,5 triệu/);
  const exchange=assess({...data,exitType:'exchange'});
  assert.match(exchange.advice,/10%.*2,2 triệu.*4,2 triệu.*6 tháng/);
  assert.doesNotMatch(exchange.advice,/75%|25 triệu|14,5 triệu/);
});
test('Chỉ nhập tháng, máy bằng hoặc thấp hơn khoản hoàn, không hứa hoàn tiền thừa',()=>{
  const data={...exit,scenario:'quick',exitType:'upgrade'};
  const {advice}=assess(data);
  assert.match(advice,/12 tháng.*1 tháng/);
  assert.doesNotMatch(advice,/ngày|bù thêm/);
  assert.match(assess({...data,targetPrice:14500000}).advice,/không cần bù thêm/);
  assert.match(assess({...data,targetPrice:12000000}).advice,/kiểm tra cách xử lý/);
});
test('Đổi nhanh cộng đúng phần thiếu quỹ sau nhiều lần sửa',()=>{
  const r=assess({...exit,scenario:'quick',repairs:[10000000,2000000,3000000]});
  assert.equal(r.state,'ready');
  assert.equal(r.value,'4,200,000 đ');
  const rows=Object.fromEntries(r.rows);
  assert.equal(rows['Quỹ còn trước lần này'],'20,000,000 đ');
  assert.equal(rows['Phí đổi 10%'],'2,200,000 đ');
  assert.equal(rows['Chênh lệch thiếu quỹ'],'2,000,000 đ');
  assert.equal(r.alternatives.length,0);
});
test('So sánh và chi tiết các phương án',()=>{
  const r=assess({...exit,scenario:'repair',compare:'yes'});
  assert.equal(r.value,'300,000 đ');
  assert.equal(Object.fromEntries(r.rows)['Quỹ sau sửa'],'17,000,000 đ');
  assert.deepEqual(r.alternatives.map(item=>item[1]),['4,200,000 đ','14,500,000 đ']);
  assert.equal(Object.fromEntries(assess(upgrade).rows)['Khách bù thêm'],'6,800,000 đ');
  assert.equal(assess({...exit,exitType:'exchange'}).alternatives.length,0);
});
test('Giá trị ẩn không được dùng hoặc in',()=>{
  const r=assess({...impact,equivalent:'-1',vipCurrent:40000});
  assert.equal(r.value,'300,000 đ');
  assert.ok(!r.fields.some(f=>['equivalent','vipCurrent'].includes(f.id)));
  assert.ok(!r.inputs.some(([,v])=>v==='40,000 đ'));
});
test('Tiêu chuẩn theo nhóm và khu vực',()=>{
  for (const [kind,region,range] of [['iphone','north','5–9'],['mac','south','5–7'],['tv',null,'7–10'],['android',null,'3–5']]) {
    const r=assess({plan:'standard',kind,region});
    assert.ok(r.rows.some(([,v])=>v.startsWith(range)));
    assert.ok(!r.fields.some(f=>['cash','date'].includes(f.type)));
  }
});
test('Đổi bù theo giá máy khách chọn',()=>{
  for(const [d,amount] of [
    [{...exit,exitType:'upgrade'},10500000],
    [{...year2,exitType:'upgrade'},10500000],
    [{...exit,scenario:'none'},7400000],
    [s24,22360000],
    [{...low,buybackCurrent:14000000},10600000]
  ]) {
    const r=assess({...d,targetPrice:25000000});
    assert.equal(r.state,'ready');
    assert.equal(Object.fromEntries(r.rows)['Khách bù thêm'],money(amount));
    assert.notEqual(assess({...d,targetPrice:'-25000000'}).state,'ready');
  }
});
test('Dừng nếu model Android mâu thuẫn với nhóm máy của gói Apple',()=>{
  for (const d of [year2,buy,{...s24,plan:'plus'}]) {
    const r=assess({...d,device:'Samsung Galaxy S24'});
    assert.equal(r.state,'hold');
    assert.match(r.message,/model/);
  }
});
test('Các mục bắt buộc được kiểm tra lại khi bỏ trống',()=>{
  for(const sample of [vip,upgrade,impact,exit,year2,s24,buy,battery,{...s24,...dates}]) {
    const initial=assess(sample);
    for(const field of initial.fields.filter(f=>!f.optional)){
      const changed=field.type==='history'?{repairs:['']}:{[field.id]:''};
      const r=assess({...sample,...changed});
      assert.notEqual(r.state,'ready',sample.plan+' / '+field.id);
      assert.equal(r.value,undefined);
    }
  }
});
test('Báo giá vượt quỹ chỉ để xét chuyển phương án, không cộng vào số tiền đổi hay trừ vào số tiền lên đời',()=>{
  for(const repairNow of [20000001,21000000,30000000]){
    const r=assess({...year2,repairNow,repairs:[10000000,2000000,3000000]});
    assert.equal(r.value,'4,200,000 đ');
    assert.equal(r.alternatives[0][1],'14,500,000 đ');
    const rows=Object.fromEntries(r.rows);
    assert.equal(rows['Chênh lệch thiếu quỹ'],'2,000,000 đ');
    assert.equal(rows['Phí đổi 10%'],'2,200,000 đ');
    assert.ok(!('Phí sửa 10%' in rows));
    assert.ok(!('Quỹ sau sửa' in rows));
  }
  const exchange=assess({...year2,exitType:'exchange',targetPrice:-1});
  assert.equal(exchange.value,'4,200,000 đ');
  assert.equal(exchange.alternatives.length,0);
  const credit=assess({...year2,exitType:'upgrade'});
  assert.ok(!credit.rows.some(([label])=>label==='Phí đổi 10%'));
  assert.equal(Object.fromEntries(credit.rows)['Trừ phần thiếu quỹ'],'2,000,000 đ');
});

test('Giải thích đúng căn cứ của từng gói, kể cả khi cần xác nhận',()=>{
  const detail=data=>assess(data).guide.detail;
  assert.match(detail({plan:'standard',kind:'iphone',region:'south'}),/thẩm định.*7–14.*một lần/);
  assert.match(detail({plan:'accessory',accessory:'audio',daysUsed:15}),/chưa tính thành tiền/);
  assert.match(detail({...vip,plan:'vip24',monthsUsed:18}),/64%/);
  assert.match(detail({...upgrade,vipMissing:1}),/90%.*5%.*Tiền bù/);
  assert.match(detail(s24),/3%.*không áp dụng trần/);
  assert.match(assess({...vip,plan:'plus',accidentHistory:'no'}).guide.heading,/Năm 1 theo VIP/);
  const next=assess({...s24,plan:'plus',sRemedy:'repair'});
  assert.match(next.guide.heading,/Năm 2 theo S24/);
  assert.match(next.guide.detail,/chi trả toàn bộ/);
  assert.match(detail({...buy,monthsUsed:1}),/80% hoặc 70%/);
  assert.match(detail(low),/65%.*không vượt mức cam kết/);
  assert.match(detail({...low,buybackCurrent:15000000}),/65%.*đang thu cao hơn.*2% tính trên giá mua/);
  assert.match(detail({...low,buybackCurrent:13000000}),/phải cao hơn mức cam kết/);
});

test('Khoản hỗ trợ, khoản trừ và tiền bù khớp đến từng đồng',()=>{
  for(let i=0;i<100;i++){
    const quote=1000000+i;
    const pin=assess({...battery,batteryPrice:quote});
    assert.equal(parseMoney(pin.value)+parseMoney(Object.fromEntries(pin.rows)['Hỗ trợ 30%']),quote);
    for(const data of [
      {...exit,equivalent:22000000+i,exitType:'upgrade',targetPrice:25000000},
      {...upgrade,vipCurrent:18000000+i,vipMissing:1,vipNewPrice:25000000},
      {...s24,purchasePrice:4800000+i,targetPrice:25000000},
      {...low,purchasePrice:20000000+i,buybackCurrent:15000000,targetPrice:25000000}
    ]) {
      const r=assess(data);
      assert.equal(parseMoney(r.value)+parseMoney(Object.fromEntries(r.rows)['Khách bù thêm']),25000000);
    }
  }
});
test('S‑BuyBack đúng máy, giá thu bằng 0 chỉ tra mức cam kết',()=>{
  const check=device=>assess({...low,device,buybackCurrent:0,targetPrice:25000000,bonusConfirmed:'yes'});
  for(const model of ['iPhone 16 Pro Max','iPhone 17 Pro','iPad Pro']) assert.equal(check(model).state,'hold');
  const r=check('iPhone 17 Pro Max 256 GB');
  assert.equal(r.title,'Mức cam kết');
  assert.equal(r.value,'13,000,000 đ');
  assert.ok(!r.fields.some(f=>['buybackUpgrade','targetPrice','bonusConfirmed'].includes(f.id)));
  assert.doesNotMatch(r.advice,/bù thêm|2%/);
});
test('Phụ kiện, quà tặng và máy trưng bày đúng thời hạn tra cứu',()=>{
  const items={apple:'12 tháng',android:'6 tháng',laptop:'Tối đa 12 tháng',speaker:'7 ngày',brand:'Đổi 1:1',
    cps:'Theo chính sách hãng',used:'6 tháng',other:'Đổi 1:1 trong 30 ngày',demo:'12 tháng tại CellphoneS'};
  for(const [accessory,value] of Object.entries(items))assert.equal(assess({plan:'accessory',accessory}).value,value);
  for(const [accessory,daysUsed,rate] of [['aw',30,20],['awOld',30,15],['sw',30,30],['watch',15,30],['audio',60,50]]){
    const r=assess({plan:'accessory',accessory,daysUsed});
    assert.equal(r.state,'hold');
    assert.ok(r.message.includes(rate+'%'));
    assert.match(assess({plan:'accessory',accessory,daysUsed:daysUsed+1}).message,/Ngoài mốc/);
  }
});
