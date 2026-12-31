
document.querySelectorAll('form').forEach(function(f){
 f.addEventListener('submit',function(e){
  e.preventDefault();
  var get=function(n){return f.elements[n]? (f.elements[n].value||'').trim():'';};
  var kind=f.dataset.kind||'rfq';
  var kindLabel={sell:'I SELL / أبيع / JE VENDS',buy:'I BUY / أشتري / J ACHETE',rfq:'RFQ'}[kind];
  var lines=[kindLabel,
   'Company: '+get('company'),'Country: '+get('country'),'Product: '+get('product'),
   'HS code: '+get('hs'),'Quantity: '+get('qty'),'Price target: '+get('price'),
   'Destination/origin: '+get('route')||get('destination'),'Incoterm: '+get('incoterm'),
   'Payment route: '+get('payment'),'Timeline: '+get('timeline'),'',''+get('message')];
  if(get('destination')) lines[7]='Destination: '+get('destination');
  var subject=kindLabel+' — '+get('product')+' — '+get('company');
  window.location.href='mailto:khaled.chouat@scioumalb.tn?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\n'));
 });
});
