(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const form = $('formPanel');
  const {assess,parseMoney,plans,money} = Warranty;
  const tips = {
    standard:['Thời gian xử lý','Thời gian thẩm định nằm trong tổng thời gian xử lý. Kiểm tra đúng nhóm máy và khu vực.'],
    vip:['Trước khi hẹn đổi','Kiểm tra ngoại hình và kết quả thẩm định. Lỗi chân SIM, thẻ nhớ và sạc đủ điều kiện được sửa chữa.'],
    impact:['Sửa, đổi hay lên đời?','Phí sửa bằng 10% báo giá sửa. Khi đổi máy, cộng phần thiếu quỹ vào 10% giá máy đổi. Khi hoàn để lên đời, trừ phần thiếu quỹ khỏi 75% giá máy đổi.'],
    s24:['Khi nào dùng S24+?','Gói 24 hoặc 36 tháng đã bao gồm 12 tháng bảo hành hãng. Loại trừ pin, phím vật lý, rơi vỡ và vào nước.'],
    plus:['Hai năm, hai quyền lợi','Năm đầu xét VIP cho lỗi phần cứng do hãng nếu chưa từng sửa do rơi hoặc nước. Năm hai xét S24+ sau khi hết bảo hành hãng.'],
    buyback:['Giá thu cam kết','Theo giá mua gồm VAT. Các khoảng 0–1, 1–3 và 3–15 tháng lần lượt là 80%, 70% và 65%.'],
    accessory:['Tra theo nguồn gốc','Phụ kiện kèm máy, hàng tặng và hàng mua cũ có chính sách riêng. Đối chiếu hóa đơn trước khi hẹn khách.']
  };
  const checks=['checkAccounts','checkCondition','checkAccessories'];
  const panels=['base','time','case','cost'];
  const digits = new Intl.NumberFormat('en-US');
  const node=(tag,content,cls)=>{
    const el=document.createElement(tag);
    if(content!==undefined) el.textContent=content;
    if(cls) el.className=cls;
    return el;
  };
  const labels=(el,items)=>el.replaceChildren(...items.map(([key,val])=>{
    const line=node('div');
    line.append(node('dt',key),node('dd',val));
    return line;
  }));
  function addOptions(select, choices) {
    for (const [value,label] of Object.entries(choices)) select.add(new Option(label,value));
  }
  addOptions($('plan'),plans);
  let data, result, submitted, fieldMap;
  function clear() {
    form.reset();
    $('vatGuide').open=false;
    $('profile').open=false;
    $('recordBox').open=false;
    const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'}).format(new Date());
    data={plan:'impact12',timeMode:'dates',receivedDate:today,repairs:['0']};
    $('plan').value=data.plan;
    submitted=false;
    for (const id of ['device','caseNotes','serial']) $(id).value='';
    for (const id of checks) $(id).checked=false;
    for (const el of form.querySelectorAll('[data-field]')) el.remove();
    fieldMap=new Map();
    refresh();
  }

  // Gõ hoặc xóa chữ số trong giá trị đã phân nhóm, giữ vị trí con trỏ.
  // Khi dán cả chuỗi, kiểm tra định dạng gốc trước khi đổi sang đồng.
  function formatCash(el,e,previous='') {
    const raw=el.value;
    const pos=el.selectionStart??raw.length;
    // Bộ gõ có thể chỉ xác nhận một hoặc nhiều chữ số ở compositionend.
    const typing=e.type==='compositionend' || ['insertText','insertCompositionText','insertReplacementText'].includes(e.inputType);
    const editing=e.inputType?.startsWith('delete') || (typing && /^\d+$/.test(e.data)) ||
      (!e.data && raw.startsWith(previous) && /^\d+$/.test(raw.slice(previous.length)));
    const groupedEdit=editing && /^\d{1,3}(,\d{3})+$/.test(previous) && /^[\d,]+$/.test(raw);
    const n=parseMoney(groupedEdit?raw.replaceAll(',',''):raw);
    // Giữ phần lẻ đang gõ để 1.05 không bị đổi thành 15.
    if (!Number.isFinite(n)) return;
    if (!groupedEdit && typing && e.data?.length===1 && /[.,]0{1,2}$/.test(raw)) return;
    const next=digits.format(n);
    if (raw===next) return;
    const digitsRight=raw.slice(pos).replace(/\D/g,'').length;
    let caret=next.length;
    for(let left=digitsRight;left>0 && caret>0;) {
      if (/\d/.test(next[--caret])) left--;
    }
    if (e.inputType==='deleteContentBackward' && next[caret-1]===',')caret--;
    el.value=next;
    el.setSelectionRange(caret,caret);
  }
  function createField(field) {
    const {id,label,type,choices,optional,help,full}=field;
    const group=node('div',undefined,type==='history'?'history':full?'full':'');
    group.dataset.field=id;
    const wrap=node('label',undefined,'field');
    const input=node(type==='select'?'select':'input');
    input.id=id;
    input.required=!optional;
    if(type==='select') {
      input.add(new Option('Chọn…',''));
      addOptions(input,choices);
    } else if (type==='cash' || type==='history') {
      input.inputMode='numeric';
      input.dataset.money='';
      input.placeholder='0';
    } else if(type==='number') {
      input.inputMode=field.decimal?'decimal':'numeric';
      input.placeholder='0';
    } else input.type='date';
    const fieldName=node('span',label+(optional?' · tùy chọn':''));
    fieldName.id=id+'Label';
    input.setAttribute('aria-labelledby',fieldName.id);
    const hint=node('small',help);
    hint.id=id+'Help';
    const error=node('small',undefined,'error');
    error.id=id+'Error';
    input.setAttribute('aria-describedby',hint.id+' '+error.id);
    wrap.append(fieldName,input,hint,error);
    group.append(wrap);
    if(type==='history'){
      const remove=node('button','Xóa','light');
      remove.type='button';
      remove.setAttribute('aria-label','Xóa chi phí lần '+(Number(id.slice(6))+1));
      remove.addEventListener('click',()=>{
        data.repairs.splice(Number(id.slice(6)),1);
        refresh();
        $('addRepair').focus();
      });
      group.append(remove);
    }
    return group;
  }
  const add=node('button','+ Thêm lần sửa trước');
  add.id='addRepair';
  add.type='button';
  add.addEventListener('click',()=>{
    data.repairs.push('');
    refresh();
    $('repair'+(data.repairs.length-1)).focus();
  });

  const measure=document.createElement('canvas').getContext('2d');
  function selectionHint(input,help) {
    const selected=input.selectedOptions[0]?.textContent||'';
    measure.font=getComputedStyle(input).font;
    const clipped=input.value && measure.measureText(selected).width>input.clientWidth-42;
    $(input.id+'Help').textContent=[clipped?selected:'',help].filter(Boolean).join('. ');
  }

  function syncFields() {
    const next=new Map(result.fields.map(f=>[f.id,f]));
    for(const [id] of fieldMap) if(!next.has(id)) $(id)?.closest('[data-field]').remove();
    fieldMap=next;
    if (!next.has('repair0')) add.remove();
    for (const section of panels) {
      const root=$(section+'Fields');
      const fields=result.fields.filter(f=>f.section===section);
      let prev=section==='base'?root.firstElementChild:null;
      for (const f of fields) {
        const {id,type}=f;
        const group=$(id)?.closest('[data-field]') || createField(f);
        const before=prev?prev.nextElementSibling:root.firstElementChild;
        if(group!==before)root.insertBefore(group,before);
        prev=group;
        const input=$(id);
        $(id+'Label').textContent=f.label+(f.optional?' · tùy chọn':'');
        input.required=!f.optional;
        if(type==='number')input.inputMode=f.decimal?'decimal':'numeric';
        const raw=type==='history'?data.repairs[Number(id.slice(6))]:data[id]??f.initial??'';
        if(input.value!==raw && !(type==='date' && input.validity.badInput && raw==='invalid'))input.value=raw;
        if(type==='select') {
          selectionHint(input,f.help);
        } else $(id+'Help').textContent=f.help||'';
        if(type==='history'){
          group.querySelector('button').hidden=data.repairs.length===1;
          if(id==='repair'+(data.repairs.length-1)){
            if(group.nextElementSibling!==add)group.after(add);
            prev=add;
          }
        }
        const problem=result.errors.find(err=>err.id===id);
        const show=problem && (submitted || input.value!=='');
        $(id+'Error').textContent=show?problem.message:'';
        input.setAttribute('aria-invalid',show?'true':'false');
      }
    }
    $('clock').hidden=!['startDate','monthsUsed'].some(id=>next.has(id));
    $('condition').hidden=!$('caseFields').children.length;
    $('cost').hidden=!$('costFields').children.length;
    $('costStep').textContent=$('condition').hidden?'2':'3';
    for(const mode of ['dates','months'])$(mode).setAttribute('aria-pressed',String(data.timeMode===mode));
    $('duration').textContent=result.time;
  }

  function refresh() {
    result=assess(data);
    syncFields();
    const ready=result.state==='ready' && !result.errors.length;
    document.body.classList.toggle('printable',ready);
    $('print').disabled=!ready;
    $('resultPanel').dataset.state=result.state;
    $('status').textContent=ready?'Đã tính':result.state==='hold'?'Cần kiểm tra':'Đang nhập';
    const error=result.errors[0];
    $('resultLabel').textContent=ready?result.title:plans[data.plan];
    $('resultValue').textContent=ready?result.value:result.title;
    $('resultMessage').textContent=result.message || error?.message || 'Hoàn tất các mục bên trái để xem kết quả.';
    $('ruleGuide').hidden=!result.guide;
    $('ruleHeading').textContent=result.guide?.heading || '';
    $('ruleDetail').textContent=result.guide?.detail || '';
    labels($('breakdown'),result.rows);
    $('compareBox').hidden=!ready || !result.alternatives.length;
    labels($('alternatives'),ready?result.alternatives:[]);
    $('advice').hidden=!ready || !result.advice;
    $('adviceText').textContent=ready?result.advice:'';
    $('copyStatus').textContent='';
    $('route').textContent=result.center && result.fields.some(f=>f.id==='kind') && data.kind && result.state!=='hold'?
      'Nơi thẩm định · '+result.center:'';
    $('notes').replaceChildren(...result.notes.map(t=>node('p',t)));
    $('recordBox').hidden=!ready;
    const info=[['Gói',plans[data.plan]],['Model',data.device],['IMEI / Serial',data.serial],
      ...result.inputs,['Ghi chú',data.caseNotes]].filter(([,v])=>v);
    if(data.plan!=='buyback' && data.plan!=='accessory') {
      for(const id of checks)info.push([$(id).parentElement.textContent.trim(),$(id).checked?'Có':'Chưa xác nhận']);
    }
    labels($('record'),ready?info:[]);
    $('source').textContent=result.source;
    const key=data.plan.startsWith('vip')?'vip':data.plan.startsWith('impact')?'impact':data.plan;
    [$('tipHeading').textContent,$('tip').textContent]=tips[key];
    $('resultPanel').classList.toggle('short',$('resultPanel').offsetHeight<window.innerHeight-30);
  }
  function change(e) {
    const el=e.target;
    if(e.isComposing || !el.id)return;
    const {id}=el;
    const repairIndex=fieldMap.get(id)?.type==='history'?Number(id.slice(6)):-1;
    if(el.hasAttribute('data-money'))formatCash(el,e,repairIndex>=0?data.repairs[repairIndex]:data[id]);
    if(repairIndex>=0) data.repairs[repairIndex]=el.value;
    else {
      const value=el.type==='checkbox'?el.checked:el.validity?.badInput?'invalid':el.value;
      if (data[id]===value)return;
      if (id==='plan' && (data.plan==='buyback' || value==='buyback')) {
        $('vatGuide').open=value==='buyback';
        delete data.startDate;
        delete data.monthsUsed;
      }
      data[id]=value;
      if(['plan','kind'].includes(id)){
        submitted=false;
        for(const name of ['code','standardIssue','shape','tvFault','vipFault','vipChoice','scenario','sFault','sRemedy','accidentHistory','buyStatus','tier70','tier80','targetPrice','exchangeDate','health']) delete data[name];
      }
      if(['startDate','receivedDate','monthsUsed'].includes(id)){ delete data.tier80; delete data.tier70; }
      if(id==='vipFault' || id==='tvFault')delete data.vipChoice;
      if(id==='sFault')delete data.sRemedy;
      if(id==='buyStatus' || id==='buybackUpgrade')delete data.targetPrice;
      if(id==='buybackCurrent' && parseMoney(value)===0){
        delete data.buybackUpgrade;
        delete data.targetPrice;
      }
      if(id==='scenario'){
        delete data.exitType;
        delete data.targetPrice;
      }
    }
    refresh();
  }
  for(const type of ['input','change','compositionend'])form.addEventListener(type,change);
  for(const mode of ['dates','months'])$(mode).addEventListener('click',()=>{
    if(data.timeMode===mode)return;
    data.timeMode=mode;
    delete data.tier70;
    delete data.tier80;
    submitted=false;
    refresh();
  });
  form.addEventListener('submit',e=>{
    e.preventDefault();
    submitted=true;
    refresh();
    const target=$(result.errors[0]?.id)||$('resultPanel');
    target.focus({preventScroll:true});
    target.scrollIntoView({block:target===$('resultPanel')?'start':'center'});
  });
  $('clear').addEventListener('click',()=>{
    clear();
    $('plan').focus({preventScroll:true});
    window.scrollTo(0,0);
  });
  $('copyAdvice').addEventListener('click',async()=>{
    const advice=$('adviceText');
    const text=advice.textContent;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      if (text===advice.textContent) $('copyStatus').textContent='Đã sao chép lời tư vấn.';
    } catch {
      if (text!==advice.textContent) return;
      window.getSelection().selectAllChildren(advice);
      $('copyStatus').textContent='Đã chọn lời tư vấn. Nhấn Ctrl+C hoặc chọn Sao chép trên thiết bị.';
    }
  });
  $('print').addEventListener('click',()=>{
    refresh();
    if (!$('print').disabled)window.print();
  });
  let wasOpen=false;
  window.addEventListener('beforeprint',()=>{
    wasOpen=$('recordBox').open;
    refresh();
    $('recordBox').open=!$('print').disabled;
  });
  window.addEventListener('afterprint',()=>{ $('recordBox').open=wasOpen; });
  window.addEventListener('resize',()=>{
    for(const field of fieldMap.values())if(field.type==='select')selectionHint($(field.id),field.help);
    $('resultPanel').classList.toggle('short',$('resultPanel').offsetHeight<window.innerHeight-30);
  });
  window.addEventListener('pageshow',e=>{if(e.persisted)clear();});
  clear();
})();
