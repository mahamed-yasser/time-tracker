(function(){var $=U.$,h=U.h;
var log=U.load('tt.log',[]),run=U.load('tt.run',null),tick=null;
$('mdate').value=U.today();
function save(){U.save('tt.log',log);U.save('tt.run',run)}
function pad(n){return ('0'+n).slice(-2)}
function fmt(ms){var s=Math.floor(ms/1000);return pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60)}
function hrs(ms){return Math.round(ms/36000)/100}
function paint(){if(run){$('clock').textContent=fmt(Date.now()-run.start);$('start').disabled=true;$('stop').disabled=false;$('proj').value=run.proj;$('what').value=run.what;$('proj').disabled=$('what').disabled=true}else{$('clock').textContent='00:00:00';$('start').disabled=false;$('stop').disabled=true;$('proj').disabled=$('what').disabled=false}}
function loop(){clearInterval(tick);if(run)tick=setInterval(paint,500);paint()}
$('start').addEventListener('click',function(){var p=$('proj').value.trim();if(!p){$('err').textContent='Enter a project name first.';$('err').hidden=false;return}$('err').hidden=true;run={start:Date.now(),proj:p,what:$('what').value.trim()};save();loop()});
$('stop').addEventListener('click',function(){if(!run)return;var ms=Date.now()-run.start;var d=new Date(run.start);var ds=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
 log.push({id:Date.now()+'',date:ds,proj:run.proj,note:run.what,hours:hrs(ms)});run=null;$('what').value='';save();loop();render()});
$('mf').addEventListener('submit',function(e){e.preventDefault();var p=$('mproj').value.trim(),d=$('mdate').value,x=String($('mh').value).trim().replace(',','.');var er=$('merr');
 if(!p||!d){er.textContent='Project and date are required.';er.hidden=false;return}
 if(!/^\d+(\.\d{1,2})?$/.test(x)||!(parseFloat(x)>0)||parseFloat(x)>24){er.textContent='Hours must be above 0 and at most 24.';er.hidden=false;return}
 er.hidden=true;log.push({id:Date.now()+'',date:d,proj:p,note:'',hours:parseFloat(x)});save();$('mh').value='';render()});
function inRange(x){var f=$('from').value,t=$('to').value;return (!f||x.date>=f)&&(!t||x.date<=t)}
function render(){var items=log.filter(inRange).sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0});
 var tb=$('rows');tb.textContent='';items.forEach(function(x){tb.appendChild(h('tr',{},[h('td',{text:x.date}),h('td',{text:x.proj}),h('td',{text:x.note}),h('td',{class:'n',text:x.hours.toFixed(2)}),h('td',{},[h('button',{class:'x','data-id':x.id,text:'Delete'})])]))});
 $('empty').hidden=items.length>0;var by={},tot=0;items.forEach(function(x){by[x.proj]=(by[x.proj]||0)+x.hours;tot+=x.hours});
 var bp=$('byp');bp.textContent='';Object.keys(by).sort(function(a,b){return by[b]-by[a]}).forEach(function(p){bp.appendChild(h('tr',{},[h('td',{text:p}),h('td',{class:'n',text:by[p].toFixed(2)})]))});
 $('sum').textContent='Total in range: '+(Math.round(tot*100)/100).toFixed(2)+' hours across '+Object.keys(by).length+' project(s).'}
$('rows').addEventListener('click',function(e){var id=e.target.getAttribute('data-id');if(!id)return;log=log.filter(function(x){return x.id!==id});save();render()});
$('from').addEventListener('input',render);$('to').addEventListener('input',render);
$('exp').addEventListener('click',function(){U.download('timesheet.csv',U.toCSV([['date','project','note','hours']].concat(log.filter(inRange).sort(function(a,b){return a.date<b.date?-1:1}).map(function(x){return [x.date,x.proj,x.note,x.hours.toFixed(2)]}))))});
loop();render();
})();
