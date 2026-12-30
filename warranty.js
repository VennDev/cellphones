// Mỗi lần tính chỉ đọc các trường thuộc tình huống đang chọn.
// Phần giao diện và bộ kiểm tra dùng chung các quy tắc này.
const Warranty = (() => {
  const plans = {
    standard: 'Bảo hành tiêu chuẩn',
    vip6: '1 Đổi 1 VIP · 6 tháng', vip12: '1 Đổi 1 VIP · 12 tháng', vip24: '1 Đổi 1 VIP · 24 tháng',
    impact12: 'Rơi vỡ / rơi nước · 12 tháng', impact24: 'Rơi vỡ / rơi nước · 24 tháng',
    s24: 'S24+', plus: '1 Đổi 1 Plus', buyback: 'S‑BuyBack', accessory: 'Phụ kiện & nhập trả'
  };
  const devices = {
    ip17: 'iPhone 17 Pro Max mới', iphone: 'iPhone mới khác', ipad: 'iPad mới',
    ipOld: 'iPhone cũ', padOld: 'iPad cũ', android: 'Điện thoại Android mới',
    androidOld: 'Điện thoại Android cũ', tablet: 'Máy tính bảng Android mới',
    tabOld: 'Máy tính bảng Android cũ', mac: 'MacBook mới', macOld: 'MacBook cũ',
    applePC: 'Máy tính Apple khác mới', watch: 'Apple Watch mới', otherWatch: 'Đồng hồ thông minh khác',
    pc: 'Máy tính khác', tv: 'Tivi', premium: 'Phụ kiện cao cấp', other: 'Sản phẩm khác'
  };
  const accessories = {
    apple:'Phụ kiện theo máy Apple', android:'Theo máy Android / bút Samsung', laptop:'Phụ kiện theo laptop',
    lead:'Cáp theo pin dự phòng / tai nghe', speaker:'Adapter / mic theo loa', brand:'Quà hãng tặng',
    cps:'Quà CellphoneS tặng', used:'Phụ kiện cũ Apple / Samsung', other:'Phụ kiện cũ khác',
    demo:'Hàng trưng bày', aw:'Apple Watch mới', awOld:'Apple Watch cũ',
    sw:'Samsung Watch mới / cũ', watch:'Đồng hồ thông minh khác', audio:'Audio PK2'
  };
  const format = new Intl.NumberFormat('en-US', {maximumFractionDigits:0});
  const money = n => format.format(Math.round(n)) + ' đ';
  // Chỉ đọc theo triệu hoặc nghìn khi vẫn giữ đúng số tiền trên phiếu.
  function dong(n) {
    const value=Math.round(n);
    if (value>=1000000 && value%100000===0) return String(value/1000000).replace('.',',')+' triệu đồng';
    if (value>0 && value<1000000 && value%1000===0) return value/1000+' nghìn đồng';
    return format.format(value)+' đồng';
  }
  // Chốt từng khoản theo đồng trước khi cộng, trừ và tính phần khách bù.
  const percent = (n, rate) => Math.round(n * rate / 100);
  const maxMoney = 999999999999; // Giữ phép nhân phần trăm trong miền số nguyên an toàn.
  function parseMoney(raw) {
    const value = String(raw ?? '').trim().replace(/\s*(?:đ|₫|VND)$/i, '').replace(/[\u00a0\u202f]/g, ' ');
    // Chỉ nhận phần lẻ bằng 0. Không tự bỏ dấu âm hay gom các chữ số của chuỗi lỗi.
    const match = value.match(/^(\d+|\d{1,3}([,. ])\d{3}(?:\2\d{3})*)(?:([.,])0{1,2})?$/);
    if (!match || (match[3] && match[3] === match[2])) return NaN;
    const amount = Number(match[1].replace(/[,. ]/g, ''));
    return amount <= maxMoney ? amount : NaN;
  }

  const monthIndex = date => Number(date.slice(0,4))*12 + Number(date.slice(5,7))-1;
  const displayDate = date => date.split('-').reverse().join('/');
  const iso = date => date.toISOString().slice(0,10);
  function addMonths(date, count) {
    const year = Number(date.slice(0,4)), month = Number(date.slice(5,7)) - 1 + count;
    const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    return iso(new Date(Date.UTC(year, month, Math.min(last, Number(date.slice(8))))));
  }
  function clock(plan, term, d, form) {
    const buy = plan === 'buyback';
    const extended = plan === 'plus' || plan === 's24';
    if (d.timeMode === 'months') {
      const months = form.number('monthsUsed', buy ? 'Tháng từ ngày kích hoạt' : 'Tháng sử dụng theo hợp đồng', {
        decimal:buy, help: buy ? 'Nếu đã đổi máy theo combo VIP, tính từ lần đổi đó.' :
          'Nhập số tháng nguyên. Dùng ngày cụ thể khi gần mốc đổi năm hoặc hết hạn.'
      });
      if (form.invalid()) return;
      return { months, expired:months > term, year2:months >= 13, afterBrand:months >= 13,
        boundary:buy && [1,3].includes(months), tier:months <= 1 ? 80 : months <= 3 ? 70 : 65,
        summary:months + ' tháng dùng · Gói ' + term + ' tháng' };
    }
    const start = form.date('startDate', buy ? 'Ngày kích hoạt / đổi VIP' : 'Ngày mua', {
      help:buy ? 'Combo đổi theo VIP tính lại 15 tháng từ ngày đổi.' : ''});
    const received = form.date('receivedDate', buy ? 'Ngày yêu cầu mua lại' : 'Ngày tiếp nhận');
    if (form.invalid()) return;
    if (received < start) return form.error('receivedDate','Ngày tiếp nhận phải từ ngày bắt đầu gói trở đi.');
    const end = addMonths(start,term);
    const yearEnd = addMonths(start,12);
    const brandEnd = extended ? (form.date('brandEnd','Ngày hết bảo hành hãng',{
      optional:true,help:'Để trống nếu đúng 12 tháng, dự tính đến ' + displayDate(yearEnd) + '.'
    }) || yearEnd) : yearEnd;
    if (brandEnd < start) return form.error('brandEnd','Ngày hết bảo hành hãng phải sau ngày mua.');
    const first = addMonths(start,1), third = addMonths(start,3);
    const months = monthIndex(received) - monthIndex(start);
    const period = buy ? 'Gói 15 tháng' : 'Chênh ' + months + ' tháng' +
      (term >= 24 && received <= end ? ' · Năm ' + (received <= yearEnd ? 1 : received <= addMonths(start,24) ? 2 : 3) : '');
    return { months, expired:received > end, year2:received > yearEnd, afterBrand:received > brandEnd,
      tier:received <= first ? 80 : received <= third ? 70 : 65, boundary:received===first || received===third,
      summary:displayDate(start)+' → '+displayDate(received)+' · '+period+' · Dự kiến hết hạn '+displayDate(end),
      start, received, end };
  }

  // Ghi nhận đồng thời trường cần hỏi, dữ liệu in và thông báo nhập thiếu.
  function questionnaire(d, result) {
    function error(id, message) { result.errors.push({id,message}); }
    function ask(id, label, type, options = {}) {
      const field = {id,label,type,section:result.section,...options};
      result.fields.push(field);
      const raw = String(d[id] ?? options.initial ?? '').trim();
      if (!raw) {
        if (!options.optional) error(id, 'Cần nhập hoặc chọn “' + label + '”.');
        return;
      }
      let value = raw;
      if (type === 'select') {
        if (!Object.hasOwn(options.choices,raw)) return error(id,'Chọn lại ' + label.toLowerCase() + '.');
      } else if (type === 'cash') {
        value = parseMoney(raw);
        if (!Number.isFinite(value)) return error(id,'Nhập số tiền nguyên không âm, tối đa 12 chữ số.');
        if (!options.zero && !value) return error(id, label + ' phải lớn hơn 0 đ.');
      } else if (type === 'number') {
        if (!(options.decimal ? /^\d+(?:[.,]\d+)?$/ : /^\d+$/).test(raw)) {
          return error(id, options.decimal ? 'Nhập số không âm.' : 'Nhập số nguyên không âm.');
        }
        value = Number(raw.replace(',','.'));
        if (value > (options.max ?? Number.MAX_SAFE_INTEGER)) return error(id, 'Kiểm tra lại ' + label.toLowerCase() + '.');
      } else if (type === 'date') {
        if (!/^[1-9]\d{3}-\d\d-\d\d$/.test(raw) || !Number.isFinite(Date.parse(raw)) || iso(new Date(raw))!==raw || raw>'9996-12-31') {
          return error(id,'Ngày không hợp lệ.');
        }
      }
      const shown = {cash:()=>money(value),select:()=>options.choices[raw],date:()=>displayDate(raw),number:()=>raw};
      result.inputs.push([label,shown[type]()]);
      return value;
    }
    return {error,invalid:()=>result.errors.length>0,
      select:(id,label,choices,options)=>ask(id,label,'select',{choices,...options}),
      cash:(id,label,options)=>ask(id,label,'cash',options),
      number:(id,label,options)=>ask(id,label,'number',options),
      date:(id,label,options)=>ask(id,label,'date',options)};
  }

  function assess(d) {
    const r = {fields:[],inputs:[],errors:[],rows:[],alternatives:[],notes:[],section:'base',
      state:'pending', title:'Chờ thông tin', source:'', time:'', center:'', advice:''};
    const form=questionnaire(d,r);
    const {select,cash,number,invalid}=form;
    const error=(id,message)=>{ form.error(id,message); return r; };
    const row=(label,value)=>r.rows.push([label,typeof value==='number'?money(value):value]);
    const note=msg=>r.notes.push(msg);
    const stop=(msg,title='Cần xác nhận')=>Object.assign(r,{state:'hold',title,message:msg});
    const no=msg=>stop(msg,'Không thuộc phạm vi');
    let intro='', topUpText='', depreciationText='';
    function finish(title,value,message,explanation) {
      if (!invalid()) Object.assign(r,{state:'ready',title,value:typeof value==='number'?money(value):value,message,
        advice:[intro,explanation,topUpText].filter(Boolean).join('\n\n')});
      return r;
    }
    function topUp(credit,target=cash('targetPrice','Giá máy muốn đổi',{optional:true})) {
      if (!target) return;
      row('Giá máy muốn đổi',target);
      if (target>=credit) {
        r.guide.detail+=' Tiền bù bằng giá máy mới trừ giá trị được khấu trừ.';
        const due=target-credit;
        row('Khách bù thêm',due);
        topUpText='Với máy mới giá '+dong(target)+', anh/chị '+(due?'cần bù thêm '+dong(due):'không cần bù thêm')+'.';
      } else {
        note('Giá máy mới thấp hơn giá trị nhập lại. Xác nhận cách xử lý phần chênh.');
        topUpText='Máy anh/chị chọn có giá '+dong(target)+', thấp hơn khoản được trừ. Em sẽ kiểm tra cách xử lý phần chênh lệch trước khi chốt với anh/chị.';
      }
    }
    const plan=d.plan;
    if (!Object.hasOwn(plans, plan)) {error('plan','Chọn gói bảo hành hoặc mục tra cứu.');return r;}
    if (plan==='accessory') {
      r.source='Học việc · Trang 1';
      r.guide={heading:'Phụ kiện và nhập trả',detail:'Kiểm tra nguồn gốc trên hóa đơn. Phụ kiện đi kèm, hàng tặng và hàng cũ có thời hạn khác nhau.'};
      const item=select('accessory','Loại sản phẩm',accessories,{full:true});
      if (invalid()) return r;
      r.guide.heading=accessories[item];
      if (['used','demo'].includes(item)) r.guide.detail='Phân biệt thời gian kiểm tra 30 ngày với thời hạn bảo hành. Xác nhận riêng điều kiện nhập trả trước khi báo giá.';
      if (['brand','cps'].includes(item)) r.guide.detail='Xác định bên tặng quà trên đơn hàng để chọn đúng chính sách đổi hoặc bảo hành.';
      const info={
        apple:['12 tháng','Áp dụng cho phụ kiện kèm máy Apple mới hoặc đã kích hoạt.',
          'Dạ, phụ kiện đi kèm máy Apple mới hoặc đã kích hoạt được bảo hành 12 tháng.'],
        android:['6 tháng','Phụ kiện kèm máy Android mới, cũ, đã kích hoạt và bút đi kèm Samsung.',
          'Dạ, phụ kiện đi kèm máy Android và bút đi kèm máy Samsung được bảo hành 6 tháng.'],
        laptop:['Tối đa 12 tháng','Kiểm tra thời hạn cụ thể của phụ kiện.',
          'Dạ, phụ kiện đi kèm laptop được bảo hành tối đa 12 tháng. Em sẽ kiểm tra thời hạn cụ thể của phụ kiện này.'],
        lead:['Không bảo hành','Cáp sạc đi kèm pin dự phòng hoặc tai nghe.',
          'Dạ, cáp sạc đi kèm pin dự phòng hoặc tai nghe không thuộc diện bảo hành.'],
        speaker:['7 ngày','Tính từ ngày xuất hóa đơn loa.',
          'Dạ, bộ sạc hoặc micro đi kèm loa được bảo hành 7 ngày kể từ ngày xuất hóa đơn loa.'],
        brand:['Đổi 1:1','Trong 30 ngày hoặc đến khi hết quà tặng.',
          'Dạ, quà tặng của hãng được đổi một đổi một trong 30 ngày hoặc đến khi hết quà.'],
        cps:['Theo chính sách hãng','Tra điều kiện của hãng tặng phẩm.',
          'Dạ, quà tặng của CellphoneS được bảo hành theo chính sách của hãng. Em sẽ kiểm tra thời hạn cụ thể cho anh/chị.'],
        used:['6 tháng','Bao test 30 ngày cho phụ kiện cũ Apple và Samsung.',
          'Dạ, phụ kiện cũ của Apple và Samsung được bảo hành 6 tháng. Anh/chị có 30 ngày để dùng thử và kiểm tra.'],
        other:['Đổi 1:1 trong 30 ngày','Sau 30 ngày không bảo hành.',
          'Dạ, anh/chị được đổi một đổi một trong 30 ngày đầu. Sau 30 ngày, phụ kiện cũ này không còn được bảo hành.'],
        demo:['12 tháng tại CellphoneS','Bao test 30 ngày. Ghi chú nhập trả −15%, cần xác nhận giá làm cơ sở.',
          'Dạ, hàng trưng bày được bảo hành 12 tháng tại CellphoneS. Anh/chị có 30 ngày để kiểm tra sản phẩm.']
      };
      if (info[item]) return finish('Tra cứu bảo hành',...info[item]);
      r.guide.detail='Đếm số ngày từ ngày mua để tra mốc nhập trả. Tài liệu chưa nêu rõ tỷ lệ là phần bị trừ hay phần khách nhận, nên chưa tính thành tiền.';
      const days=number('daysUsed','Số ngày từ khi mua');
      if (invalid()) return r;
      const audio=item==='audio';
      if (days > (audio?60:item==='watch'?15:30)) return stop('Ngoài mốc nhập trả ghi trong tài liệu. Đối chiếu với quản lý.');
      const rate=audio?(days<=30?40:50):item==='aw'?20:item==='awOld'?15:30;
      const detail=audio?(days<=30?'Không phát sinh lỗi ngoại hình, đủ hộp và phụ kiện.':'Chỉ trầy nhẹ, còn kinh doanh được, đủ phụ kiện.') +
        ' Gửi thông tin cho quản lý cửa hàng duyệt và đổi mã cũ.' : 'Kiểm tra đúng loại đồng hồ và tình trạng mới hoặc cũ.';
      return stop(detail+' Ghi chú nêu '+rate+'%'+(audio?' giá mua':item==='sw'?'':' giá trị hiện tại')+
        '. Cần xác nhận tỷ lệ trừ hay giá nhận trước khi tính tiền.','Tra cứu nhập trả');
    }
    const kind=select('kind','Nhóm thiết bị',devices);
    const isIP=['ip17','iphone','ipOld'].includes(kind);
    const isAndroid=['android','androidOld'].includes(kind);
    const phone=isIP || isAndroid;
    const portable=phone || ['ipad','padOld','tablet','tabOld'].includes(kind);
    const newApple=['ip17','iphone','ipad','mac','applePC','watch'].includes(kind);
    const apple=newApple || ['ipOld','padOld','macOld'].includes(kind);
    const impact=plan.startsWith('impact'), buy=plan==='buyback', plus=plan==='plus';
    r.center=newApple?'CareS':['android','tablet','tv'].includes(kind)?'Trung tâm hãng':'Điện Thoại Vui';
    if (plan==='standard') {
      r.guide={heading:plans[plan],detail:'Thời gian thẩm định đã nằm trong tổng 7–14 ngày làm việc. Khi hẹn khách, chỉ tính thời gian này một lần.'};
      r.center='Trung tâm bảo hành hãng';
      r.source='Hợp đồng · Trang 2';
      if (invalid()) return r;
      if (portable) {
        const issue=select('standardIssue','Nhu cầu tra cứu',{
          time:'Thời gian xử lý chung',port:'Lỗi chân SIM, khe thẻ nhớ hoặc chân sạc'
        },{initial:'time',full:true});
        if (invalid()) return r;
        if (issue==='port') {
          r.source='Hợp đồng · Trang 3';
          r.guide.detail='Kiểm tra gói 1 Đổi 1 VIP nếu có. VIP xét sửa chữa khi lỗi không do tác động của người dùng.';
          return no('Theo bảng bảo hành tiêu chuẩn, lỗi chân SIM, khe thẻ nhớ và chân sạc không thuộc phạm vi bảo hành.');
        }
      }
      if (apple) {
        r.guide.detail+=' Với máy Apple, chọn khu vực để tra thời gian tại RC.';
        const region=select('region','Khu vực',{south:'Miền Nam',north:'Miền Bắc'});
        if(invalid())return r;
        row('Thẩm định tại CareS','3–5 ngày làm việc');
        row('Thẩm định tại RC',region==='south'?'5–7 ngày làm việc':'5–9 ngày làm việc');
        if (kind==='ipOld') note('Bảng bảo hành tiêu chuẩn trang 4 ghi pin iPhone cũ được bảo hành 6 tháng.');
      } else if (['tv','premium'].includes(kind)) row('Thẩm định','7–10 ngày làm việc');
      else if (portable || kind==='pc') row('Điện thoại, tablet, laptop','3–5 ngày làm việc');
      return finish('Tổng thời gian xử lý','7–14 ngày làm việc','Đã gồm tiếp nhận, vận chuyển hai chiều và thẩm định. Không tính thứ Bảy, Chủ nhật và ngày lễ. Quyền lợi theo hãng.',
        'Dạ, với bảo hành tiêu chuẩn, thời hạn và quyền lợi cụ thể của máy sẽ theo chính sách của hãng. Từ khi tiếp nhận đến khi trả máy dự kiến mất 7–14 ngày làm việc, đã gồm vận chuyển và kiểm tra máy. Thời gian này không tính thứ Bảy, Chủ nhật và ngày lễ.');
    }
    const terms={vip6:6,vip12:12,vip24:24,impact12:12,impact24:24,buyback:15,plus:24};
    const term=plan==='s24'?Number(select('s24Term','Thời hạn S24+',{'24':'24 tháng','36':'36 tháng'})):terms[plan];
    r.source=buy?'Hợp đồng · Trang 2–3':impact?'Hợp đồng · Trang 5':plus?'Hợp đồng · Trang 6':plan==='s24'?'Hợp đồng · Trang 5–6':'Hợp đồng · Trang 3–5';
    if (buy) r.center='CellphoneS hoặc ASP';
    if (plan==='s24') r.center='TTBH theo hợp đồng';
    if (kind && impact && (!portable || (term===24 && !['ip17','iphone','ipad'].includes(kind)))) {
      return no(term===24?'Gói 24 tháng chỉ dành cho iPhone và iPad mới.':'Chỉ áp dụng điện thoại và máy tính bảng đủ điều kiện.');
    }
    if (kind && plus && !(newApple || ['ipOld','padOld'].includes(kind))) return no('Plus áp dụng cho thiết bị Apple thuộc danh sách hợp đồng, gồm iPhone cũ và iPad cũ.');
    if (kind && plan==='s24' && !(phone || ['mac','macOld'].includes(kind))) {
      return stop('Hợp đồng ghi MacBook và điện thoại. Ví dụ tai nghe chỉ minh họa phép tính. Kiểm tra hợp đồng của máy.');
    }
    if (kind && plan.startsWith('vip') && kind==='other') return stop('Xác nhận loại sản phẩm thuộc gói VIP theo trang 3.');
    if (kind && buy && kind!=='ip17') return no('Hợp đồng S‑BuyBack trong ảnh áp dụng cho iPhone 17 Pro Max mua mới.');
    if (kind && (buy || (impact && term===24) || plus) &&
        /\b(?:samsung|galaxy|android|oppo|xiaomi|redmi|vivo|honor|realme|huawei|pixel|nokia)\b/i.test(d.device || '')) {
      return stop('Tên máy trên phiếu có thể không khớp với nhóm Apple đã chọn. Kiểm tra lại model và nhóm thiết bị.');
    }
    if (buy && /\b(?:iphone\s*\d+|ipad|macbook|apple watch)/i.test(d.device || '') &&
        !/\biphone\s*17\s*(?:pro\s*max|pm)\b/i.test(d.device)) {
      return stop('Kiểm tra model trên phiếu. Hợp đồng S‑BuyBack này dành cho iPhone 17 Pro Max mới.');
    }
    if (!term) return r;
    r.section='time';
    const time=clock(plan,term,d,form);
    if (time) r.time=time.summary;
    if (!time || invalid()) return r;
    const planName=impact?'bảo hành rơi vỡ, rơi nước':plans[plan].split(' · ')[0];
    intro='Dạ, anh/chị đang sử dụng gói '+planName+' '+term+' tháng'+(time.end?
      ', dự kiến có hiệu lực đến hết ngày '+displayDate(time.end)+'.':
      (time.months?'. Anh/chị đã dùng gói này được '+String(time.months).replace('.',',')+' tháng.':'. Gói đang trong tháng đầu tiên.'));
    if (time.expired) return no('Đã vượt thời hạn '+term+' tháng. Kiểm tra ngày kết thúc ghi trên hợp đồng.');
    if (plus || plan==='s24') {
      r.guide=plus && !time.year2?
        {heading:'1 Đổi 1 Plus · Năm 1 theo VIP',detail:'Kiểm tra lỗi phần cứng do hãng và lịch sử sửa do rơi hoặc nước trước khi xét đổi. Năm hai xét S24+ sau khi hết bảo hành hãng.'}:
        {heading:plus?'1 Đổi 1 Plus · Năm 2 theo S24+':'S24+ · '+term+' tháng',
          detail:!time.year2 || !time.afterBrand?'Thời hạn gói đã bao gồm kỳ bảo hành hãng. Phải qua 12 tháng đầu và hết hạn hãng mới xét S24+.':
            'Đã qua 12 tháng đầu và hết bảo hành hãng. Xét lỗi nhà sản xuất, loại trừ pin, phím vật lý và hư hỏng do sử dụng.'};
    }
    if (buy) r.guide={heading:'S‑BuyBack · 15 tháng',detail:'Tính thời gian từ ngày kích hoạt hoặc ngày đổi máy theo combo VIP. Máy cần được thẩm định trước khi báo giá.'};
    // Xét năm theo ngày tiếp nhận, độc lập với số tháng dùng để tính nhập lại.
    if (impact || plan.startsWith('vip')) {
      const period=time.year2?'Tháng 13–24':'Tháng 1–'+Math.min(term,12);
      r.guide={heading:plans[plan].split(' · ')[0]+' · '+period,detail:impact?
        'Quỹ bằng giá niêm yết lúc mua trừ tổng chi phí đã sửa. '+(time.year2?
          'Quỹ không cấp lại. Chỉ chuyển sang đổi do vượt quỹ khi báo sửa cao hơn quỹ còn.':
          'Nếu sửa vượt quỹ, khách chịu phần vượt. Xác nhận cách tính phí sửa trước khi chốt.'):
        time.year2?'Vẫn xét đổi 1:1 với lỗi hãng đủ điều kiện. Phím vật lý hết quyền đổi. Pin đủ điều kiện được hỗ trợ 30% phí thay.':
          'Xét đổi 1:1 với lỗi hãng đủ điều kiện, kể cả pin và phím vật lý. Kiểm tra kết luận của trung tâm trước khi hẹn đổi.'};
    }
    if (kind==='tv' && plan.startsWith('vip')) r.guide.detail='Tivi cần kết luận lỗi nhà sản xuất từ trung tâm bảo hành hãng. Mọi lỗi được hãng xác nhận đều được xét đổi.';
    r.section='case';
    const code=select('code','Đối chiếu IMEI / Serial',{
      match:'Khớp hồ sơ', unknown:'Chưa kiểm tra', unreadable:'Không xác định được', mismatch:'Không khớp'
    },{help:buy?'Đối chiếu cả mã máy đổi theo combo VIP.':''});
    if (code==='unreadable' && impact) return no('Không xác định được IMEI/Serial nên không thể nhận theo gói rơi vỡ, rơi nước.');
    if (code==='unreadable' && (plan.startsWith('vip') || (plus && !time.year2))) return stop('Gửi hãng xác minh mã máy trong 5–7 ngày làm việc trước khi xét VIP.');
    if (code==='mismatch' && buy) return no('IMEI/Serial không khớp máy đăng ký hoặc máy đổi hợp lệ.');
    if (code && code!=='match') return stop('Kiểm tra lại mã định danh máy và hồ sơ đăng ký trước khi báo quyền lợi.');
    if (buy) return buyback();
    if (impact) {
      const reason=select('scenario','Tình huống',{
        repair:'Có báo giá sửa',quick:'Khách muốn đổi nhanh',exit:'Không sửa được, có máy đổi',
        none:'Không sửa được, hết máy đổi', factory:'Lỗi phần cứng do hãng'
      },{full:true});
      if (invalid()) return r;
      if(reason!=='factory') return accident(reason);
    }
    if (plan==='s24' || (plus && time.year2)) return extended();
    return vip();

    function buyback() {
      const eligibility=select('buyStatus','Tình trạng gói và máy',{
        eligible:'Đã thẩm định, đủ điều kiện',pending:'Chờ thẩm định',ended:'Gói đi kèm đã dừng sớm',
        damaged:'Máy thuộc diện loại trừ',transfer:'Đã chuyển nhượng / dùng gói'
      },{full:true,help:'Máy hoạt động bình thường, đủ điều kiện bảo hành. Loại trừ vỡ, cong móp, vào nước, cháy nổ, chai pin nặng, can thiệp trái phép, cầm cố hoặc tranh chấp. Chấp nhận trầy xước.'});
      if (invalid()) return r;
      if (eligibility==='pending') return stop('Chờ CellphoneS hoặc ASP thẩm định máy.');
      if (eligibility!=='eligible') return no('Tình trạng máy hoặc hiệu lực gói không đáp ứng điều kiện S‑BuyBack.');
      let tier=time.tier;
      if (time.boundary) {
        const choices=tier===80?{80:'80%',70:'70%'}:{70:'70%',65:'65%'};
        r.guide.detail='Đúng mốc '+(tier===80?'1 tháng (80% hoặc 70%)':'3 tháng (70% hoặc 65%)')+'. Đối chiếu hợp đồng trước khi chọn tỷ lệ.';
        tier=Number(select('tier'+tier,'Tỷ lệ đã xác nhận',choices,{help:'Đúng ranh giới hai khoảng. Chỉ chọn sau khi đối chiếu hợp đồng.'}));
        if (!tier) return stop('Mốc 1 và 3 tháng nằm trong hai khoảng. Xác nhận tỷ lệ với cửa hàng.');
      }
      const band=tier===80?'0–1 tháng':tier===70?'1–3 tháng':'3–15 tháng';
      r.guide.detail=(time.boundary?'Theo tỷ lệ đã xác nhận':'Theo mốc '+band)+', mức cam kết bằng '+tier+'% giá mua gồm VAT. ';
      r.section='cost';
      const paid=cash('purchasePrice','Giá mua gồm VAT');
      const current=cash('buybackCurrent','Giá CellphoneS đang thu',{zero:true,help:'Nhập 0 nếu chỉ tra mức cam kết.'});
      const upgrade=current ? select('buybackUpgrade','Hình thức',{sell:'Bán lại',upgrade:'Bán và lên đời tại CellphoneS'}) : null;
      if (invalid()) return r;
      const guaranteed=percent(paid,tier);
      const price=Math.max(current,guaranteed);
      r.guide.detail+=!current?'Đang tra mức cam kết vì giá đang thu được nhập là 0.':
        current>guaranteed?'Giá đang thu cao hơn nên lấy giá đang thu.':'Giá đang thu không vượt mức cam kết nên lấy mức cam kết.';
      row('Giá mua × '+tier+'%',guaranteed);
      if (!current) {
        return finish('Mức cam kết',guaranteed,'Chưa có giá đang thu để so sánh. Nhập giá thực tế để tính phương án bán lại hoặc lên đời.',
          'Theo gói của anh/chị, mức mua lại cam kết là '+tier+'% giá mua '+dong(paid)+' đã gồm thuế, tức '+dong(guaranteed)+'. Em sẽ kiểm tra thêm giá thu hiện tại trước khi báo số tiền cuối cùng.');
      }
      row('Giá đang thu',current);
      row('Mức cao hơn',price);
      const bonus=upgrade==='upgrade' && current>guaranteed ? percent(paid,2) : 0;
      if (upgrade==='upgrade') {
        if (bonus) row('Hỗ trợ 2% giá mua',bonus);
        r.guide.detail+=bonus?' Cộng 2% tính trên giá mua ban đầu gồm VAT.':' Giá đang thu phải cao hơn mức cam kết mới được cộng hỗ trợ 2%.';
        topUp(price+bonus);
      }
      note('Khi thực hiện mua lại, S‑BuyBack và bảo hành mở rộng đi kèm hết hiệu lực.');
      const explanation=[
        'Ở thời điểm này, mức mua lại cam kết là '+tier+'% giá mua '+dong(paid)+' đã gồm thuế, tương đương '+dong(guaranteed)+'.',
        'Giá thu hiện tại là '+dong(current)+'. Bên em áp dụng mức '+dong(price)+' để đảm bảo quyền lợi cho anh/chị.',
        bonus?'Khi lên đời, anh/chị được hỗ trợ thêm 2% giá mua ban đầu, tức '+dong(bonus)+'.':'',
        (upgrade==='upgrade'?'Tổng số tiền được trừ khi lên đời là ':'Giá mua lại dự kiến là ')+dong(price+bonus)+'.',
        'Khi bán lại máy, gói S‑BuyBack và bảo hành mở rộng đi kèm sẽ kết thúc.'
      ];
      return finish('Giá thu dự kiến',price+bonus,'Khách có thể nhận tiền mặt, chuyển khoản hoặc khấu trừ vào hóa đơn lên đời.',explanation.filter(Boolean).join(' '));
    }

    // Công thức nhập lại dùng chênh lệch tháng lịch. Xét hạn gói theo ngày tiếp nhận.
    function depreciation(paid, vipCase) {
      let elapsed=time.months;
      if (time.start) {
        const date=form.date('exchangeDate','Ngày đổi thực tế',{optional:true,help:'Mặc định lấy ngày tiếp nhận nếu chưa có ngày đổi.'}) || time.received;
        if(date < time.received) return form.error('exchangeDate','Ngày đổi không thể trước ngày tiếp nhận.');
        elapsed=monthIndex(date)-monthIndex(time.start);
      }
      const count=vipCase && term===24?Math.min(elapsed,12):elapsed;
      if (elapsed!==count) note('Tính tối đa 12 tháng cho quyền lợi VIP 24 tháng.');
      const rate=100-3*count;
      row('Tỷ lệ còn lại','100% − 3% × '+count+' = '+rate+'%');
      if (rate<0) return rate*paid/100;
      const gross=percent(paid,rate);
      depreciationText='Giá mua ban đầu là '+dong(paid)+'. Mỗi tháng sử dụng, giá trị máy giảm 3% giá mua. '+
        (elapsed!==count?'Gói VIP chỉ tính tối đa 12 tháng. ':'')+
        'Tính theo '+count+' tháng, giá trị còn lại là '+rate+'% giá mua, tương đương '+dong(gross)+'.';
      return gross;
    }
    function extended() {
      r.source=plus?'Plus năm 2 · Trang 6':'S24+ · Trang 5–6';
      if (!time.year2 || !time.afterBrand) {
        if (['mac','macOld'].includes(kind)) note('Trong kỳ bảo hành hãng, MacBook có thể cần 3 tuần đến 1 tháng.');
        return stop('S24+ bắt đầu sau bảo hành hãng và từ năm thứ hai. Chuyển theo bảo hành hãng.','Chưa đến kỳ S24+');
      }
      const fault=select('sFault','Kết luận kiểm tra',{
        factory:'Lỗi hãng được bảo hành',pending:'Chờ thẩm định',pin:'Pin / phím vật lý',user:'Rơi, nước hoặc lỗi sử dụng'
      });
      if (!fault) return r;
      if (fault==='pending') return stop('Cần kết luận lỗi nhà sản xuất.');
      if (fault!=='factory') return no('S24+ loại trừ pin, phím vật lý, rơi vỡ, ngấm nước và hư hỏng do người dùng.');
      const remedy=select('sRemedy','Khả năng sửa',{repair:'Sửa được',return:'Không sửa được'});
      if (invalid()) return r;
      r.guide.detail=remedy==='repair'?'Đã hết bảo hành hãng và lỗi thuộc phạm vi S24+. Máy sửa được nên gói chi trả toàn bộ chi phí sửa và linh kiện.':
        'Máy không sửa được. Lấy giá mua ban đầu, trừ 3% mỗi tháng từ tháng mua đến tháng đổi, kể cả năm bảo hành hãng. S24+ không áp dụng trần 12 tháng của VIP.';
      note('Xử lý trong 7–14 ngày làm việc.');
      if (plus) intro+=' Trong năm thứ hai, anh/chị được hưởng quyền lợi S24+ sau khi hết bảo hành hãng.';
      if (remedy==='repair') return finish('Khách trả cho sửa chữa',0,'Miễn phí sửa chữa và thay linh kiện do lỗi hãng.',
        'Trung tâm xác nhận đây là lỗi của nhà sản xuất nên anh/chị được miễn phí sửa chữa và thay linh kiện. Thời gian xử lý dự kiến từ 7 đến 14 ngày làm việc.');
      r.section='cost';
      const paid=cash('purchasePrice','Giá mua ban đầu');
      const gross=depreciation(paid,false);
      if (invalid()) return r;
      if (gross<0) return stop('Công thức giảm 3% mỗi tháng cho kết quả âm. Hợp đồng không nêu giá tối thiểu, cần quản lý xác nhận.');
      row('Giá mua',paid);
      topUp(gross);
      return finish('Giá trị nhập lại',gross,'Có thể đổi bù, lên đời hoặc hoàn tiền theo hợp đồng.',
        'Máy gặp lỗi của nhà sản xuất và không sửa được. '+depreciationText+' Anh/chị có thể dùng khoản này để đổi máy, lên đời hoặc nhận hoàn tiền theo hợp đồng.');
    }

    function vip() {
      if (impact) {
        r.guide.heading+=' · Xét VIP';
        r.guide.detail='Lỗi phần cứng do hãng được xét theo VIP nếu máy chưa từng sửa do rơi vỡ hoặc vào nước.';
      }
      if (impact || plus) intro+=' Với lỗi phần cứng do nhà sản xuất, trường hợp của anh/chị được xét theo quyền lợi 1 Đổi 1 VIP.';
      r.source=(impact?'Lỗi hãng · Trang 5 → ':plus?'Plus năm 1 · Trang 6 → ':'')+'VIP · Trang 3–5';
      if (impact || plus) {
        const past=select('accidentHistory','Từng sửa do rơi vỡ / nước?',{no:'Chưa từng sửa',yes:'Đã từng sửa',unknown:'Chưa rõ'});
        if(!past) return r;
        if(past==='unknown')return stop('Kiểm tra lịch sử sửa do rơi vỡ hoặc vào nước trước khi xét VIP.');
        if(past==='yes')return no('Không đủ điều kiện chuyển sang VIP do đã sửa hư hỏng rơi vỡ hoặc vào nước.');
      }
      const shape=select('shape','Ngoại hình',{ok:'Đạt điều kiện VIP',damaged:'Cấn, móp, cong, nứt, gãy'});
      if (shape==='damaged') return no('Ngoại hình máy thuộc trường hợp loại trừ VIP.');
      // Trang 4 có dòng riêng cho mọi lỗi tivi do hãng xác nhận.
      const fault=kind==='tv' ? select('tvFault','Kết luận của TTBH hãng tivi',{
        pending:'Chưa có kết luận',eligible:'Hãng xác nhận lỗi nhà sản xuất',out:'Ngoài phạm vi / lỗi người dùng'
      },{full:true,help:'Tivi được xét đổi với mọi lỗi do nhà sản xuất được TTBH hãng xác nhận.'}) :
        select('vipFault','Lỗi theo kết luận của TTBH',{
        pending:'Chưa có kết luận', eligible:'Lỗi hãng thuộc diện đổi', camera:'Camera do hãng', screen:'Điểm chết màn hình',
        port:'Chân SIM / thẻ / sạc do hãng',key:'Phím vật lý do hãng',battery:'Pin có xác nhận lỗi',out:'Ngoài phạm vi / lỗi người dùng'
      },{full:true,help:'Đối chiếu bảng lỗi trang 3–4. Lỗi nguồn, ổ cứng, loa, Wi-Fi, mic hoặc flash do hãng có thể thuộc diện đổi.'});
      if (invalid()) return r;
      if (fault==='pending') return stop(kind==='tv'?'Cần xác nhận từ TTBH hãng tivi.':'Cần xác nhận từ TTBH. Lỗi camera cần thẩm định tại trung tâm ủy quyền hoặc Điện Thoại Vui.');
      if (fault==='out') return no('VIP chỉ áp dụng cho lỗi thuộc bảng quyền lợi đã được trung tâm xác nhận.');
      if (fault==='camera') note('Căn cứ vào kết luận lỗi camera của TTBH ủy quyền hoặc Điện Thoại Vui.');
      if (fault==='port') r.guide.detail='Lỗi chân SIM, thẻ nhớ hoặc sạc do hãng thuộc diện sửa chữa trong thời hạn gói.';
      if (fault==='key') r.guide.detail=time.year2?'Từ tháng 13, quyền đổi do lỗi phím vật lý đã hết. Các lỗi hãng khác vẫn xét riêng theo hợp đồng.':'Trong 12 tháng đầu, lỗi phím vật lý do hãng được xét đổi nếu đủ điều kiện.';
      if (fault==='port') return finish('Hướng xử lý','Bảo hành sửa chữa','Áp dụng khi không có tác động của người dùng.',
        'Trung tâm đã xác nhận lỗi ở chân kết nối do nhà sản xuất nên bên em sẽ tiếp nhận máy để sửa chữa theo bảo hành.');
      if (fault==='key' && time.year2) return no('Quyền lợi đổi phím vật lý chỉ áp dụng trong 12 tháng đầu.');
      if (fault==='screen') {
        const points=number('deadPixels','Số điểm chết');
        const size=points>0 && points<3 ? number('pixelSize','Điểm lớn nhất (mm)',{decimal:true,help:'Cần nhập nếu có 1–2 điểm chết.'}) : 0;
        if(invalid())return r;
        if (points===0) return no('Chưa có điểm chết được xác nhận.');
        if(points<3 && size<1) return no('Cần ít nhất 3 điểm chết hoặc một điểm chết từ 1 mm.');
      }
      if (fault==='battery') {
        note('TTBH xác nhận lỗi pin. Mốc chai pin từ 30% hoặc hao nhanh trên 20%/giờ trong điều kiện thử tại trang 5.');
        if (time.year2) {
          r.guide.detail='Từ tháng 13, iPhone cần pin dưới 80%, điện thoại Android cần xác nhận lỗi pin. Nếu đủ điều kiện, gói hỗ trợ 30%, khách trả 70% báo giá thay pin.';
          if (!isIP && !isAndroid) return stop('Hỗ trợ thay pin năm thứ hai chỉ ghi cho iPhone và điện thoại Android.');
          if (isIP) {
            const health=number('health','Dung lượng tối đa (%)',{decimal:true,max:100});
            if(invalid()) return r;
            if (health>=80) return no('Hỗ trợ thay pin từ tháng thứ 13 yêu cầu pin iPhone dưới 80%.');
          }
          r.section='cost';
          const quote=cash('batteryPrice','Báo giá thay pin');
          if(invalid())return r;
          r.center=isIP?'Điện Thoại Vui hoặc CareS':'Điện Thoại Vui';
          row('Báo giá thay pin',quote);
          const support=percent(quote,30);
          row('Hỗ trợ 30%',support);
          return finish('Khách trả khi thay pin',quote-support,'Hỗ trợ 30% từ tháng thứ 13 của gói 24 tháng.',
            'Chi phí thay pin là '+dong(quote)+'. Từ tháng thứ 13, gói này hỗ trợ 30% chi phí thay pin, tương đương '+dong(support)+'. Anh/chị cần thanh toán '+dong(quote-support)+'.');
        }
      }
      const choice=select('vipChoice','Tình trạng máy đổi',{
        same:'Có máy, đổi cùng loại',upgrade:'Có máy, khách muốn lên đời',wait:'Đang chờ máy đổi',
        none:'Hết 7 ngày làm việc vẫn thiếu máy',refund:'Khách muốn hoàn tiền'
      },{full:true});
      if(invalid())return r;
      if (choice==='none') r.guide.detail='Hết 7 ngày làm việc vẫn thiếu máy, tính từ giá mua và trừ 3% mỗi tháng. '+
        (term===24?'Tối đa 12 tháng, nên từ tháng 13 còn 64% giá mua trước khi trừ hộp hoặc phụ kiện thiếu.':'Dùng số tháng từ lúc mua đến lúc đổi.');
      if (choice==='upgrade') r.guide.detail='Có máy đổi, khách muốn lên đời. Lấy 90% mức thấp hơn giữa giá hiện tại và giá mua. Máy mới phải đắt hơn giá hiện tại của máy cũ.';
      if (choice==='same') r.guide.detail=(kind==='tv'?'TTBH hãng đã xác nhận lỗi tivi. ':'')+'Máy đủ điều kiện và có sẵn máy cùng loại. Đổi 1:1, giữ thời hạn còn lại của gói. Không tính khấu hao khi đổi cùng loại.';
      if (choice==='wait') r.guide.detail='Theo dõi thời hạn 7 ngày làm việc. Chỉ tính nhập lại theo tháng sau thời hạn này nếu vẫn chưa có máy.';
      if (choice==='refund') r.guide.detail='Xác nhận trường hợp hoàn tiền theo hợp đồng. Mức 90% dành cho khách chọn máy giá cao hơn khi có máy đổi.';
      if(choice==='wait')return finish('Thời hạn xử lý đổi','Tối đa 7 ngày làm việc','Chỉ tính nhập lại theo tháng nếu hết thời hạn vẫn chưa có máy.',
        'Bên em cần tối đa 7 ngày làm việc để tìm máy đổi cho anh/chị. Nếu hết thời gian này vẫn chưa có máy, bên em sẽ tính giá trị nhận lại máy theo số tháng sử dụng.');
      if(choice==='refund')return stop('Bài học việc nêu mức hoàn 80% hoặc 85% giá trị hiện tại nhưng chưa phân định trường hợp.');
      if(choice==='same') {
        note('Máy đổi tiếp tục được bảo hành trong thời hạn còn lại của gói.'+
          (plan.startsWith('vip')?' Nếu có combo S‑BuyBack, tính lại 15 tháng từ ngày đổi.':''));
        return finish('Quyền lợi VIP','Đổi 1:1','Đổi cùng loại. Xử lý trong 24 giờ từ tiếp nhận nếu đã có kết quả thẩm định.',
          'Anh/chị được đổi sang máy cùng loại và tiếp tục hưởng quyền lợi trong thời hạn còn lại của gói. Nếu đã có kết quả thẩm định, bên em sẽ xử lý trong 24 giờ kể từ khi tiếp nhận máy.');
      }
      r.section='cost';
      const upgrade=choice==='upgrade';
      const paid=cash('purchasePrice','Giá mua ban đầu');
      const missing=number('vipMissing','Số món thiếu (hộp, phụ kiện)',{initial:'0'});
      const current=upgrade || missing>0 ? cash('vipCurrent','Giá trị máy hiện tại'):0;
      const target=cash('vipNewPrice','Giá máy muốn đổi',{optional:!upgrade});
      const gross=upgrade ? percent(Math.min(paid,current),90) : depreciation(paid,true);
      if (invalid())return r;
      if (gross<0) return stop('Giá trị nhập lại âm. Kiểm tra ngày đổi và hợp đồng trước khi báo giá.');
      if (upgrade && target<=current) return error('vipNewPrice','Giá máy lên đời phải cao hơn giá bán hiện tại của máy đang dùng.');
      if (upgrade) row('Giá tính, tối đa bằng giá mua',Math.min(paid,current));
      row(upgrade?'Giá tính × 90%':'Giá mua × tỷ lệ còn lại',gross);
      const deduction=percent(current,5*missing);
      if (missing) r.guide.detail+=' Mỗi món thiếu trừ 5% giá hiện tại của máy.';
      if (missing) row('Trừ 5% giá hiện tại × '+missing+' món',deduction);
      if (deduction>gross) return stop('Khoản trừ vượt giá nhập lại. Cần xác nhận trước khi tư vấn.');
      const net=gross-deduction;
      if (target) topUp(net,target);
      const basis=upgrade?'Khi lên đời, bên em tính theo giá máy hiện tại là '+dong(current)+', tối đa bằng giá mua ban đầu là '+dong(paid)+'. Anh/chị được tính 90% của '+dong(Math.min(paid,current))+', tức '+dong(gross)+'.':
        'Sau 7 ngày làm việc, bên em vẫn chưa có máy để đổi cho anh/chị. '+depreciationText;
      const missingText=missing?' Máy thiếu '+missing+' món trong bộ hộp và phụ kiện. Mỗi món thiếu được tính bằng 5% giá hiện tại của máy ('+dong(current)+'). Tổng số tiền trừ là '+dong(deduction)+'.':'';
      return finish('Giá trị nhập lại',net,'Thu hồi hộp và phụ kiện của máy cũ. Dùng giá nhập lại để đổi bù sang sản phẩm khác.',
        basis+missingText+' Khi đổi máy, anh/chị được trừ '+dong(net)+' vào giá sản phẩm mới.');
    }

    function accident(reason) {
      r.section='cost';
      const upgradeNote='Khi khách lên đời, cần kiểm tra hợp đồng và hỏi quản lý về hiệu lực gói cũ. Trang 5 chỉ ghi bảo hành 6 tháng cho máy cũ tương đương được nhận khi đổi.';
      if (reason==='quick' || reason==='exit') r.guide.detail=(reason==='quick'?'Có thể yêu cầu đổi nhanh ngay trong năm đầu nếu máy thuộc phạm vi bảo hành. ':'')+'Khi có máy đổi, tính phần thiếu bằng giá máy đổi trừ quỹ còn, thấp nhất 0 đ. Theo quy ước của công cụ, cộng phần thiếu vào phí đổi 10% hoặc trừ khỏi khoản lên đời 75%.';
      if (reason==='none') {
        r.guide.detail='Máy không sửa được và hết máy đổi. Tính 80% giá bán hiện tại của máy cũ tương đương để đổi bù.';
        const price=cash('equivalent','Giá máy cũ tương đương',{full:true});
        if(invalid())return r;
        row('Giá bán hiện tại',price);
        const credit=percent(price,80);
        note(upgradeNote);
        topUp(credit);
        return finish('Giá nhập lại · 80%',credit,'Máy không sửa được và không có máy cũ tương đương. Dùng để đổi bù sang sản phẩm khác.',
          'Máy của anh/chị không sửa được và hiện bên em đã hết máy cũ tương đương để đổi. Giá bán hiện tại của máy tương đương là '+dong(price)+'. Anh/chị được trừ 80% mức giá này, tức '+dong(credit)+', khi đổi sang sản phẩm khác.');
      }
      const cap=cash('cap','Giá niêm yết khi mua',{help:'Hạn mức theo giá niêm yết, có thể khác giá hóa đơn.',full:true});
      const repairs=Array.isArray(d.repairs) && d.repairs.length?d.repairs:['0'];
      const history=repairs.map((amount,i)=>{
        const id='repair'+i;
        const value=parseMoney(amount);
        r.fields.push({id,section:'cost',type:'history',label:'Chi phí sửa trước · '+(i+1),
          help:repairs.length===1?'Nhập tổng đã sửa hoặc thêm từng lần. Chưa sửa thì nhập 0.':i===0?'Mỗi dòng là một lần sửa. Không nhập thêm dòng tổng.':''});
        if(!Number.isFinite(value))error(id,'Nhập chi phí nguyên không âm. Nếu chưa sửa, nhập 0.');
        else r.inputs.push(['Chi phí sửa trước · '+(i+1),money(value)]);
        return value;
      });
      const prior=history.reduce((sum,n)=>sum+n,0);
      const remaining=Math.max(0,cap-prior);
      if (Number.isFinite(remaining) && prior<=maxMoney) {
        row('Hạn mức ban đầu',cap);
        row('Tổng chi phí đã sửa',prior);
        row('Quỹ còn trước lần này',remaining);
      }
      if (prior>maxMoney) return error('repair0','Tổng chi phí vượt phạm vi nhập liệu, kiểm tra lại.');
      const hasQuote=reason==='repair';
      const cost=hasQuote?cash('repairNow','Báo giá sửa lần này',{help:'Nhập đủ chi phí sửa và thay linh kiện, chưa trừ phí.',full:true}):0;
      const over=Math.max(0,cost-remaining);
      const forced=hasQuote && term===24 && time.year2 && over>0;
      if (hasQuote && !invalid()) {
        const budget='Báo sửa '+money(cost)+', quỹ còn '+money(remaining)+'. ';
        r.guide.detail=budget+(forced?
          'Từ tháng 13, vượt quỹ thì chuyển sang đổi, không thu phí sửa. Công cụ tính phần thiếu theo giá máy đổi trừ quỹ còn, không lấy phần vượt của báo sửa.':
          over>0?'Trong 12 tháng đầu, khách chịu phần vượt '+money(over)+'. Chờ xác nhận cách tính phí 10% để tránh cộng trùng.':
          'Báo sửa không vượt quỹ. Khách trả 10% báo giá, quỹ giảm theo toàn bộ chi phí sửa.'+(time.year2?' Quỹ dùng tiếp từ năm đầu.':''));
      }
      const repair=hasQuote && !forced;
      const compare=repair && !over && select('compare','So với phương án khác',{
        no:'Chỉ tính sửa chữa',yes:'So sánh sửa, đổi và lên đời'
      },{initial:'no',full:true})==='yes';
      if (over>0) row(forced?'Báo giá vượt quỹ (chỉ để xét đổi)':'Chi phí vượt quỹ lần này',over);
      if (repair && over>0 && !invalid()) {
        return stop('Khách chịu phần vượt quỹ. Cần xác nhận phần chi phí tính phí dịch vụ 10% để tránh cộng trùng. Chưa chốt số tiền.');
      }
      const quick=reason==='quick';
      const exitType=!repair ? select('exitType','Lựa chọn của khách',{
        both:'So sánh đổi máy và lên đời',exchange:'Đổi máy cũ tương đương',upgrade:'Hoàn tiền để lên đời'
      },{initial:quick?'exchange':'both',full:true,help:forced?'Gói 24 tháng từ tháng 13, báo giá sửa vượt quỹ. Chọn đổi máy hoặc dùng khoản hoàn để lên đời khi có máy đổi.':
        quick?'Nếu có máy đổi và khách muốn lên đời, chọn “Hoàn tiền để lên đời”. Khoản hoàn được trừ vào giá máy mới.':''}) : null;
      const needPrice=!repair || compare;
      const equivalent=needPrice?cash('equivalent','Giá máy cũ tương đương',{full:true}):0;
      if (invalid())return r;
      const exchangeNote='Khi nhận máy cũ tương đương, gói rơi vỡ kết thúc. CellphoneS bảo hành máy đổi 6 tháng, không đổi kèm hộp và phụ kiện.';
      const budget='Hạn mức bảo hành ban đầu là '+dong(cap)+'. '+(prior?
        'Chi phí sửa trước đây là '+dong(prior)+', nên hạn mức còn lại là '+dong(remaining)+'.':
        'Anh/chị chưa dùng hạn mức này để sửa máy.');
      const reasonText=forced?'Chi phí sửa lần này là '+dong(cost)+', vượt hạn mức còn lại. Từ năm thứ hai, gói này chuyển sang phương án đổi máy nên anh/chị không phải trả phí sửa lần này.':
        reason==='exit'?'Máy của anh/chị không sửa được.':'';
      const repairFee=percent(cost,10);
      const repairText=repair?'Chi phí sửa máy là '+dong(cost)+'. Anh/chị chỉ trả 10% chi phí này, tức '+dong(repairFee)+'. Sau khi sửa, hạn mức còn lại là '+dong(remaining-cost)+'.':'';
      const advice=[budget,reasonText,repairText].filter(Boolean);
      if (needPrice) row('Giá máy cũ tương đương',equivalent);
      if (forced) r.source+=' · Chênh lệch và hoàn để lên đời theo quy ước tại quầy';
      if (repair) {
        row('Phí sửa 10%',repairFee);
        row('Quỹ sau sửa',remaining-cost);
        note('Sửa trong 7–14 ngày tùy linh kiện. Bảo hành linh kiện thay theo thời hạn còn lại của gói.');
        if (!compare) return finish('Khách trả khi sửa',repairFee,'Tính trên toàn bộ báo giá lần này.',advice.join(' '));
      }
      // Phần vượt báo giá chỉ xét chuyển phương án. Tính chênh theo máy đổi và quỹ trước lần sửa này.
      const gap=Math.max(0,equivalent-remaining);
      const exchangeFee=percent(equivalent,10);
      const exchange=exchangeFee+gap;
      const gross=percent(equivalent,75);
      const upgrade=gross-gap;
      const negativeCredit=equivalent*75 < gap*100;
      advice.push((compare?'Nếu đổi ngay và cửa hàng còn máy, bên em sẽ tính theo giá máy cũ tương đương là ':'Máy cũ tương đương có giá ')+dong(equivalent)+
        (gap?', cao hơn hạn mức còn lại '+dong(gap)+'.':', nằm trong hạn mức còn lại.'));
      const upgradeText=negativeCredit?'Nếu anh/chị muốn lên đời, em cần kiểm tra thêm vì phần chênh lệch lớn hơn 75% giá máy cũ.':
        'Nếu anh/chị chọn lên đời, bên em tạm tính 75% giá máy cũ tương đương, tức '+dong(gross)+'. '+
        (gap?'Sau khi bù phần chênh lệch '+dong(gap)+', anh/chị còn '+dong(upgrade)+' để trừ vào giá máy mới.':'Toàn bộ khoản này được trừ vào giá máy mới.');
      const lesson='Khi có máy đổi, khoản hoàn dùng để bù vào giá máy lên đời. '+upgradeNote;
      if ((quick && exitType!=='exchange') || compare) r.source+=' · Hoàn để lên đời khi đổi nhanh theo quy ước tại quầy';
      else if (gap && quick) r.source+=' · Quy ước cộng phần thiếu quỹ khi đổi nhanh';
      if (reason==='exit' && (gap || exitType!=='exchange')) r.source+=' và học việc trang 2–3';
      if (exitType==='upgrade') {
        row('75% giá máy cũ',gross);
        row('Trừ phần thiếu quỹ',gap);
        if (negativeCredit) return stop('Giá trị lên đời sau khi trừ phần thiếu quỹ bị âm. Cần xác nhận cách xử lý trước khi báo khách.');
        note(lesson);
        topUp(upgrade);
        return finish('Hoàn tiền để lên đời',upgrade,'75% giá máy cũ tương đương trừ phần thiếu quỹ, nếu có.',
          [...advice,upgradeText].join('\n\n'));
      }
      if (!repair) {
        row('Phí đổi 10%',exchangeFee);
        row('Chênh lệch thiếu quỹ',gap);
        note(exchangeNote);
      }
      const exchangeMessage=gap?'10% giá máy đổi cộng phần thiếu quỹ.':'Quỹ đủ, khách chỉ trả 10% giá máy đổi.';
      const exchangeTitle=quick?'Khách bù khi đổi nhanh':'Khách bù khi đổi máy';
      advice.push('Nếu nhận máy này, anh/chị trả phí đổi 10% là '+dong(exchangeFee)+'. '+
        (gap?'Cộng thêm phần chênh lệch, tổng số tiền anh/chị cần bù là '+dong(exchange)+'. ':'')+
        'Khi nhận máy đổi, gói cũ kết thúc và CellphoneS bảo hành máy đổi 6 tháng.');
      if (exitType==='exchange') return finish(exchangeTitle,exchange,exchangeMessage,advice.join('\n\n'));
      if (compare) {
        r.alternatives.push(['Đổi nhanh · khách trả',money(exchange)]);
        if (gap) note('Đổi nhanh gồm '+money(exchangeFee)+' phí đổi và '+money(gap)+' thiếu quỹ trước lần sửa này.');
        note('Hai phương án đổi nhanh và lên đời áp dụng khi có máy đổi.');
      }
      r.alternatives.push(['Hoàn tiền để lên đời',negativeCredit?'Cần xác nhận':money(upgrade)]);
      note(lesson);
      if(negativeCredit) note('Phép tính 75% trừ chênh lệch cho kết quả âm. Không quy đổi thành tiền khách nhận hay phải bù.');
      else note('Giá trị lên đời = 75% × '+money(equivalent)+' − '+money(gap)+' chênh quỹ.');
      advice.push(upgradeText);
      return repair ? finish('Khách trả khi sửa',repairFee,'Phí sửa bằng 10% báo giá.',advice.join('\n\n')) :
        finish(exchangeTitle,exchange,exchangeMessage,advice.join('\n\n'));
    }
  }
  return {plans,devices,assess,parseMoney,money,addMonths,displayDate};
})();
if (typeof module !== 'undefined') module.exports=Warranty;
