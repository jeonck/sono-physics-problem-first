(function(){
  'use strict';
  var KEY = 'sono-phys-progress-v1';
  var U = window.UNITS || [];
  var app = document.getElementById('app');

  function load(){ try{ return JSON.parse(localStorage.getItem(KEY)) || {units:{}}; }catch(e){ return {units:{}}; } }
  function save(s){ try{ localStorage.setItem(KEY, JSON.stringify(s)); }catch(e){} }
  var S = load();
  function us(id){ if(!S.units[id]) S.units[id] = {steps:{}, solved:false, quiz:{}, guess:'', tools:false}; return S.units[id]; }

  function stats(u){
    var st = us(u.id), total = u.steps.length + 1 + u.quiz.length, got = 0, q = 0;
    u.steps.forEach(function(_,i){ if(st.steps[i]) got++; });
    if(st.solved) got++;
    u.quiz.forEach(function(item,i){ if(st.quiz[i] === item.a){ got++; q++; } });
    return {pct: Math.round(got*100/total), done: got === total, quizOk: q};
  }
  // 보기 순서를 문항마다 고정된 방식으로 섞는다 (정답 위치가 한쪽에 몰리지 않게)
  function order(seed, n){
    var h = 2166136261, a = [], i;
    for(i=0;i<seed.length;i++){ h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    for(i=0;i<n;i++) a.push(i);
    for(i=n-1;i>0;i--){ h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; var k = h % (i+1), t = a[i]; a[i] = a[k]; a[k] = t; }
    return a;
  }
  function esc(t){ return String(t).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  // "(확인 필요)" 표시를 눈에 띄게
  function mark(html){ return String(html).replace(/\(확인 필요\)/g, '<span class="tbd">(확인 필요)</span>'); }

  function home(){
    var done = U.filter(function(u){ return stats(u).done; }).length;
    var h = '';
    h += '<h1>문제로 시작하는 일반물리 <span class="en">Problem-First Physics for Sonography</span></h1>';
    h += '<p>오스틴에서 초음파사(Diagnostic Medical Sonographer)를 준비하는 사람을 위한 일반물리(Applied Physics) 교재입니다. 각 단원은 <b>공식이나 개념이 아니라 문제로 시작</b>합니다. 문제를 풀려고 애쓰다 보면 어떤 지식(도구)이 필요한지 스스로 보이고, 그 도구를 하나씩 익힌 뒤 처음 문제로 돌아가 풉니다.</p>';
    h += '<div class="card"><div class="flow"><span>1. 문제</span>→<span>2. 필요한 도구 추측</span>→<span>3. 도구를 하나씩 익히기</span>→<span>4. 처음 문제 풀기</span>→<span>5. 확인 문제</span></div>';
    h += '<p class="small muted" style="margin:.6em 0 0">진도: 전체 '+U.length+'단원 중 '+done+'단원 완료. 진도는 이 브라우저(localStorage)에만 저장됩니다.</p></div>';
    h += '<div class="unitlist">';
    U.forEach(function(u){
      var s = stats(u);
      h += '<a class="u card" href="#/u/'+u.id+'"><div class="t">'+u.no+'. '+esc(u.title)+' <span class="en">'+esc(u.en)+'</span>'+(s.done?'<span class="badge">완료</span>':'')+'</div>';
      h += '<div class="p">문제: '+esc(u.problem.title)+'</div><div class="bar"><i style="width:'+s.pct+'%"></i></div></a>';
    });
    h += '</div>';
    h += '<p class="small"><a href="#/problems">문제만 모아 보기</a> · <a href="#/about">이 교재에 대해 (범위와 출처)</a></p>';
    return h;
  }

  function problems(){
    var h = '<h1>문제만 모아 보기</h1><p class="muted">도구(개념)를 보기 전에 문제부터 붙잡아 보세요. 지금 아는 것만으로 어디까지 풀 수 있는지 적어 보고, 막히는 지점이 그 단원에서 배울 내용입니다.</p>';
    U.forEach(function(u){
      h += '<div class="card problem"><span class="label">'+u.no+'단원 · '+esc(u.title)+'</span><h3 style="margin-top:.2em">'+esc(u.problem.title)+'</h3>'+mark(u.problem.scene)+'<p class="mission">미션: '+mark(u.problem.mission)+'</p><a class="btn" href="#/u/'+u.id+'">이 문제 풀러 가기</a></div>';
    });
    return h;
  }

  function about(){
    return document.getElementById('about-tpl').innerHTML;
  }

  function unit(id){
    var idx = -1; U.forEach(function(u,i){ if(u.id===id) idx=i; });
    if(idx<0) return '<p>단원을 찾을 수 없습니다. <a href="#/">처음으로</a></p>';
    var u = U[idx], st = us(u.id), h = '';
    h += '<p class="small"><a href="#/">← 전체 단원</a> · '+u.no+' / '+U.length+' · <span class="muted">ACC PHYS 1410 주제: '+esc(u.topic)+'</span></p>';
    h += '<h1>'+u.no+'. '+esc(u.title)+' <span class="en">'+esc(u.en)+'</span></h1>';
    h += '<div class="bar" style="margin-bottom:8px"><i id="ubar" style="width:'+stats(u).pct+'%"></i></div>';

    h += '<div class="card problem"><span class="label">문제</span><h2 style="margin-top:.2em">'+esc(u.problem.title)+'</h2>'+mark(u.problem.scene)+'<p class="mission">미션: '+mark(u.problem.mission)+'</p></div>';

    h += '<h2>먼저 생각해 보기: 이 문제를 풀려면 무엇이 필요할까?</h2>';
    h += '<p class="muted small">'+mark(u.guess)+'</p>';
    h += '<textarea id="guess" placeholder="필요할 것 같은 지식을 자유롭게 적어 보세요 (자동 저장)">'+esc(st.guess||'')+'</textarea>';
    h += '<button class="btn ghost" id="showTools">필요한 도구 확인하기</button>';
    h += '<div id="tools" style="display:'+(st.tools?'block':'none')+'"><ul class="tools">';
    u.tools.forEach(function(t){ h += '<li><b>'+esc(t[0])+'</b> · '+mark(t[1])+'</li>'; });
    h += '</ul></div>';

    h += '<h2>도구를 하나씩 익히기</h2><p class="muted small">질문에 먼저 답을 떠올린 뒤 펼치세요. 막히면 힌트를 보세요.</p>';
    u.steps.forEach(function(s,i){
      var open = !!st.steps[i];
      h += '<div class="step'+(open?' done':'')+'" data-i="'+i+'"><div class="head"><div class="num">'+(i+1)+'</div><div><div class="q">'+mark(s.q)+'</div><div class="hint">힌트: '+mark(s.hint)+'</div></div></div>';
      h += '<div class="actions"><button class="btn ghost hintBtn">힌트</button><button class="btn openBtn">'+(open?'개념 다시 보기':'개념 펼치기')+'</button></div>';
      h += '<div class="body'+(open?' show':'')+'"><h4>'+esc(s.title)+'</h4>'+mark(s.body)+'</div></div>';
    });

    h += '<h2>처음 문제로 돌아가기</h2>';
    h += '<p class="muted small">이제 도구가 갖춰졌습니다. 처음 미션에 대한 내 답을 먼저 떠올린 뒤 풀이와 비교하세요.</p>';
    h += '<button class="btn" id="solveBtn">풀이 보기</button>';
    h += '<div class="card" id="solve" style="display:'+(st.solved?'block':'none')+'"><span class="label g">풀이</span>'+mark(u.solve)+'</div>';

    if(u.sono){ h += '<div class="card sono"><span class="label b">초음파 현장 연결</span>'+mark(u.sono)+'</div>'; }

    h += '<h2>확인 문제</h2><div class="quiz">';
    u.quiz.forEach(function(item,i){
      var picked = st.quiz.hasOwnProperty(i) ? st.quiz[i] : null;
      h += '<div class="item" data-i="'+i+'"><div><b>Q'+(i+1)+'.</b> '+mark(item.q)+'</div><div class="opts">';
      order(u.id+'-'+i, item.o.length).forEach(function(j,pos){
        var o = item.o[j], cls = '';
        if(picked!==null){ if(j===item.a) cls='right'; else if(j===picked) cls='wrong'; }
        h += '<button data-j="'+j+'" class="'+cls+'">'+String.fromCharCode(65+pos)+'. '+mark(o)+'</button>';
      });
      h += '</div><div class="exp'+(picked!==null?' show':'')+'">'+mark(item.e)+'</div></div>';
    });
    h += '</div>';

    if(u.terms && u.terms.length){
      h += '<h2>이 단원의 용어</h2><div class="tbl"><table><tr><th>한국어</th><th>English</th><th>메모</th></tr>';
      u.terms.forEach(function(t){ h += '<tr><td>'+esc(t[0])+'</td><td>'+esc(t[1])+'</td><td>'+mark(t[2]||'')+'</td></tr>'; });
      h += '</table></div>';
    }
    if(u.check && u.check.length){
      h += '<div class="card verify"><span class="label w">확인 필요 메모</span><ul>';
      u.check.forEach(function(c){ h += '<li>'+mark(c)+'</li>'; });
      h += '</ul></div>';
    }
    h += '<p><button class="btn warn" id="resetUnit">이 단원 진도 초기화</button></p>';
    h += '<div class="pager">';
    h += idx>0 ? '<a class="btn ghost" href="#/u/'+U[idx-1].id+'">← '+U[idx-1].no+'. '+esc(U[idx-1].title)+'</a>' : '<span></span>';
    h += idx<U.length-1 ? '<a class="btn" href="#/u/'+U[idx+1].id+'">'+U[idx+1].no+'. '+esc(U[idx+1].title)+' →</a>' : '<a class="btn" href="#/">전체 단원으로</a>';
    h += '</div>';
    return h;
  }

  function bindUnit(id){
    var u = U.filter(function(x){return x.id===id;})[0]; if(!u) return;
    var st = us(id);
    function refresh(){ var b=document.getElementById('ubar'); if(b) b.style.width = stats(u).pct+'%'; save(S); }
    var g = document.getElementById('guess');
    g.addEventListener('input', function(){ st.guess = g.value; save(S); });
    document.getElementById('showTools').onclick = function(){ st.tools = true; document.getElementById('tools').style.display='block'; save(S); };
    Array.prototype.forEach.call(document.querySelectorAll('.step'), function(el){
      var i = +el.getAttribute('data-i');
      el.querySelector('.hintBtn').onclick = function(){ el.querySelector('.hint').classList.toggle('show'); };
      el.querySelector('.openBtn').onclick = function(){
        var b = el.querySelector('.body'); b.classList.toggle('show');
        if(!st.steps[i]){ st.steps[i] = true; el.classList.add('done'); this.textContent='개념 다시 보기'; refresh(); }
      };
    });
    document.getElementById('solveBtn').onclick = function(){ st.solved = true; document.getElementById('solve').style.display='block'; refresh(); };
    Array.prototype.forEach.call(document.querySelectorAll('.quiz .item'), function(el){
      var i = +el.getAttribute('data-i'), item = u.quiz[i];
      Array.prototype.forEach.call(el.querySelectorAll('.opts button'), function(btn){
        btn.onclick = function(){
          var j = +btn.getAttribute('data-j'); st.quiz[i] = j;
          Array.prototype.forEach.call(el.querySelectorAll('.opts button'), function(b2){ b2.className=''; });
          el.querySelector('.opts button[data-j="'+item.a+'"]').className='right';
          if(j!==item.a) btn.className='wrong';
          el.querySelector('.exp').classList.add('show');
          refresh();
        };
      });
    });
    document.getElementById('resetUnit').onclick = function(){
      if(confirm('이 단원의 진도와 메모를 지울까요?')){ delete S.units[id]; save(S); render(); }
    };
  }

  function render(){
    var hash = location.hash || '#/';
    var m = hash.match(/^#\/u\/([\w-]+)/);
    if(m){ app.innerHTML = unit(m[1]); bindUnit(m[1]); }
    else if(hash.indexOf('#/problems')===0){ app.innerHTML = problems(); }
    else if(hash.indexOf('#/about')===0){ app.innerHTML = about(); var r=document.getElementById('resetAll'); if(r) r.onclick=function(){ if(confirm('모든 단원의 진도와 메모를 지울까요?')){ S={units:{}}; save(S); location.hash='#/'; } }; }
    else { app.innerHTML = home(); }
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange', render);
  render();
})();
