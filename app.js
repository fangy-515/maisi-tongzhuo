const art=[0,4,7,2,1,6,3,5,8,9,10,11],pic=i=>'p'+art[i]+'.webp'
let stack=[],parentA=[],kid=[],choices=[],demo=false,id=0,view,token=0
const brand='<button class="brand" onclick="home()"><svg viewBox="0 0 48 44" fill="none" stroke="currentColor" stroke-width="2.7"><circle cx="22" cy="23" r="15"/><ellipse cx="22" cy="23" rx="23" ry="6" transform="rotate(-30 22 23)"/><path fill="#eb9440" stroke="none" d="M36 0L39 8 47 11 39 14 36 22 33 14 25 11 33 8Z"/></svg>麦思 · 时空同桌</button>'
const btn=(s,f,c='go')=>`<button class="${c}" onclick="${f}">${s}</button>`,link=(s,f)=>btn(s,f,'link'),center=s=>'<div class="center">'+s+'</div>',sheet=s=>'<section class="sheet">'+s+'</section>',k=s=>'<div class="k">'+s+'</div>',hill='<img class="art" src="hill.webp" alt="父女用镜光为云鲸引路">',note=s=>'<div class="note">'+s+'</div>'
function page(content,cls=''){
 token++;document.body.className=cls
 document.body.innerHTML='<header>'+brand+'<div class="row">'+(cls=='home'?btn('同桌图鉴','gallery()',''):btn('返回','back()',''))+'</div></header><main>'+content+'</main>';scrollTo(0,0)
}
function go(fn){if(view)stack.push(view);view=fn;fn()}
function back(){view=stack.pop()||landing;view()}
function home(){stack=[];view=landing;landing()}
const quiz=[
['云鲸绕着灯塔游了三圈。你想先做什么？','观察它什么时候转头','折纸飞机探探风向','找灯塔里的伙伴商量'],
['你有个主意，还没想好怎么做。希望大人怎样帮你？','先听我把想法说完','和我一起试一次','让我先自己想一会儿'],
['第一条路被云堵住了。你最想听到哪句话？','刚才哪一步有用？','要不要一起找条新路？','别急，你来决定下一步。']]
function start(){demo=false;parentA=[];kid=[];go(()=>page(hill+k('第一棒　/　家长先猜')+'<h1>云鲸找不到家了</h1><p>天快黑了，灯塔的光只够亮三次。孩子会怎么帮这头迷路的云鲸？</p>'+sheet('<b>先用孩子的口吻，猜猜孩子会选哪一项。</b><br>答完三题，再把手机交给孩子。你的答案会暂时保密。')+btn('我来猜','ask(0,0)')))}
const progress=(i,n)=>'<div class="progress">'+Array.from({length:n},(_,j)=>'<i class="'+(j<=i?'on':'')+'"></i>').join('')+'</div>'
function opts(q,fn){return '<h2>'+q[0]+'</h2>'+q.slice(1).map((v,j)=>btn('<b>'+'ABCD'[j]+'</b>'+v,fn(j),'option')).join('')}
function ask(w,i){go(()=>page(k((w?'孩子来选　·　选你最想做的':'家长来猜　·　孩子会怎么选？')+'　'+(i+1)+' / 3')+progress(i,3)+hill+opts(quiz[i],j=>`answer(${w},${i},${j})`)))}
function answer(w,i,j){(w?kid:parentA)[i]=j;if(i<2)return ask(w,i+1)
if(w){demo=false;go(result)}else go(()=>page(hill+center(k('第二棒　/　轮到孩子')+'<h1>把手机交给小船长</h1><p>大人的猜测已经封存。<br>现在由你来带云鲸回家，放心选吧！</p>')+btn('我是孩子，开始冒险','ask(1,0)')))}
function example(){go(()=>{demo=true;parentA=[0,1,1];kid=[0,0,2];result()})}
function offer(){go(()=>page(k('麦思儿童青少年能力测评　·　8–16 岁')+'<h1>我和哪位名人有点像？</h1><img class="art" style="object-position:50% 38%;aspect-ratio:1.8" src="light.webp">'+sheet('<h3>一份家庭报告，一张同桌卡</h3>从认知能力、学习策略、学习动机、学习品质和情绪能力五个方面，读懂孩子的长处，找到下一次可以和孩子一起做的事。<hr style="border:0;border-top:1px solid #eadbc3"><b>拟定试价 ¥99</b>　含测评与解读<br><small>正式时长待定。这里免费体验 9 题，约 3 分钟，无需支付。</small>')+btn('请孩子开始体验','begin()')+center(link('预览郑和报告','report(11,true)')+'　'+link('直接揭晓示例','reveal(11,true)'))+'<small>演示题与亲子挑战独立。此处使用模拟匹配，未接入麦思正式量表、计分和常模。</small>'))}
function face(i){return '<img class="portrait" src="'+pic(i)+'" alt="'+P[i][0]+'">'}
function reveal(i,s){go(()=>page(center(k('✦　'+(s?'示例':'我的')+'时空同桌　✦')+face(i)+'<h1>我和'+P[i][0]+'有点像</h1><p>'+P[i][1]+'</p><small>'+P[i][5]+'</small>'+btn('查看我的五项能力报告','report('+i+','+s+')')+link('生成我的同桌卡','poster('+i+',0)')+'<br><small>人物匹配为演示结果</small>'),'night'))}
const tryIt=['把家里的椅子想象成没有腿的椅子。它还能怎么支撑人？请孩子画出来，再用积木试一试。','请孩子写一份做三明治的指令，你严格照着做。遗漏的步骤，往往最有趣。','晚饭时各用一种天气形容今天的心情，猜猜彼此为什么这么选。','请孩子把今天的一件小麻烦讲成一条趣闻。先听听他愿不愿意讲。','把同样的冰块放在不同地方，猜猜哪块先化，再商量怎么比才公平。','找两个人分别讲一件家庭趣事，让孩子看看两种说法从哪里开始不同。','让孩子选一条没走过的路，带着一个问题出门，回来讲讲发现。','用杯子敲一段节奏，再换掉一个声音，听听哪一版更有意思。','把一个杯子从三个方向画出来，再换个角度让你猜。','看十秒钟书架，背过身画出物品的位置，再回头检查细节。','请孩子用两个不同的例子教你一个游戏，告诉他哪个例子让你一下就懂了。','让孩子安排周末半日游，再问一句，万一下雨怎么办？']
function gallery(){go(()=>page(k('麦思　/　时空同桌图鉴')+'<h1>十二位同桌，十二种长处</h1><p>点开一张卡，看看你们有什么相似之处。</p><div class="grid">'+P.map((p,i)=>btn('<img src="'+pic(i)+'">'+p[0],'detail('+i+')','')).join('')+'</div>'+btn('寻找我的同桌','offer()')))}
function detail(i){go(()=>page(center(face(i)+'<h1>'+P[i][0]+'</h1>'+k(P[i][5])+'<h3>'+P[i][1]+'</h3>')+sheet(P[i][3])+'<details><summary>也曾犯难</summary><p>'+P[i][4]+'</p></details>'+note(tryIt[i])+btn('生成这张同桌卡','poster('+i+',0)')+center(link('下一位同桌','detail('+((i+1)%12)+')'))))}
let file
function poster(i,type){go(()=>draw(i,type))}
async function draw(i,t){
page(center('<div class="nav">'+['名人同桌卡','亲子挑战海报'].map((x,j)=>btn(x,'switchCard('+i+','+j+')','pill '+(t===j?'active':''))).join('')+'</div><div style="height:15px"></div><img id="poster" class="poster" alt="正在绘制海报"><small id="msg">仅分享卡面，已隐藏姓名、答题记录和薄弱项</small>'+btn('分享海报','sharePic()')+link('保存图片','downloadPic()')+link('从首页开始','home()')))
let stamp=token,im=new Image();im.src=t?'sky.webp':pic(i);await im.decode();if(stamp!==token)return
let cv=document.createElement('canvas');cv.width=1080;cv.height=1560;let ctx=cv.getContext('2d'),ink=t?'#15355a':'#ffe2ab'
ctx.fillStyle=t?'#ffedd0':'#102945';ctx.fillRect(0,0,1080,1560)
if(t){ctx.drawImage(im,0,210,1080,1350);let g=ctx.createLinearGradient(0,200,0,750);g.addColorStop(0,'#ffedd0');g.addColorStop(1,'#ffedd000');ctx.fillStyle=g;ctx.fillRect(0,200,1080,550)}
else{ctx.save();ctx.beginPath();ctx.arc(540,534,346,0,7);ctx.clip();ctx.drawImage(im,194,188,692,692);ctx.restore();ctx.strokeStyle=ink;ctx.lineWidth=4;ctx.beginPath();ctx.arc(540,534,361,0,7);ctx.stroke()}
ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.strokeRect(32,32,1016,1496)
function line(str,y,size,bold=false){ctx.textAlign='center';ctx.fillStyle=ink;ctx.font=(bold?'bold ':'')+size+'px '+(bold?'serif':'sans-serif');ctx.fillText(str,540,y,934)}
line('✦　麦思 · 时空同桌　✦',119,40)
if(t){line('你有多了解自己的孩子？',286,84,true);line('云鲸迷航，三次选择。你能猜中几次？',395,43)}
else{line('我和'+P[i][0]+'有点像',1038,86,true);line(P[i][5],1144,38);let str=P[i][1],cut=str.indexOf('，')+1||Math.ceil(str.length/2);line(str.slice(0,cut),1280,50,true);line(str.slice(cut),1355,50,true);line('你的孩子和哪位名人有点像？',1470,34)}
let img=document.getElementById('poster');img.src=cv.toDataURL('image/png');cv.toBlob(blob=>{if(stamp===token)file=new File([blob],t?'云鲸迷航.png':P[i][0]+'同桌卡.png',{type:'image/png'})});file=null
}
function switchCard(i,t){view=()=>draw(i,t);view()}
function downloadPic(){let a=document.createElement('a');a.download=file?.name||'时空同桌.png';a.href=document.getElementById('poster').src;a.click();document.getElementById('msg').textContent='如未自动下载，可长按上方海报保存图片。'}
async function sharePic(){try{if(file&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});return}}catch(e){if(e.name==='AbortError')return}document.getElementById('msg').textContent='请长按海报或点「保存图片」，再到微信朋友圈从相册选择这张图。'}
function landing(){page(`<div class="copy">
<div class="k">麦思儿童青少年能力测评　｜　8–16 岁</div>
<h1>AI 能给出答案。<br>我的孩子，<br><em>还要学会什么？</em></h1>
<p>每次考试，我都知道他考了多少分。<br>可我说得出，他最擅长什么吗？<br>遇到难题时，他最希望我怎么帮他？</p></div>
<div class="actions"><strong>先用 3 道题，猜猜孩子的心思。</strong>
${btn('看看我有多了解孩子','start()')}${link('一个人看演示','example()')}　·　${link('预览郑和报告','reveal(11,true)')}</div>`,'home')}
function result(){
const hits=kid.map((v,i)=>v===parentA[i]),n=hits.filter(Boolean).length,a=[1,2,0].find(i=>!hits[i])??1
page(`<section class="meter">${demo?'模拟家庭 · ':''}本次亲子挑战 · 猜对率
<div class="num">${Math.round(n*100/3)}<span>%</span></div>
<h2>${['3 道题，一道也没猜对','3 道题，只猜对了 1 道','猜对了 2 道，还有 1 道没猜对','3 道全对！你真是个很棒的家长！'][n]}</h2></section>
<h2>${n===3?'你读懂了孩子的心思，也说得出孩子最拿手的本领吗？':'每天和孩子生活在一起，我们真的了解他吗？'}</h2>
<p>${n===3?'从第一步想做什么，到遇到困难想听哪句话，你都猜对了。接下来，一起看看孩子藏在哪些小事里的长处。': ['遇到新问题，孩子的第一反应和你想的不一样。','当孩子说“我有个想法”时，你们想的可能是两件事。','同样是鼓励，孩子想听到的那句话，可能和你以为的不同。'][a]}${n===3?'':'你猜的是“'+quiz[a][parentA[a]+1]+'”，孩子选了“'+quiz[a][kid[a]+1]+'”。'}</p>
${btn('进一步了解孩子的能力特质','offer()')}
${center(link('先看一份完整样报','report(11,true)'))}
<h3>逐题看看，你们怎么选</h3>${quiz.map((q,i)=>`<details ${i===a?'open':''}><summary>${i+1}　${['最先做的事','期待的帮助','受挫时的一句话'][i]}<b style="float:right;color:${hits[i]?'#107260':'#b13b17'}">${hits[i]?'✓ 猜对了':'× 没猜对'}</b></summary><p>${q[0]}<br>家长猜　${q[parentA[i]+1]}<br><b>孩子选　${q[kid[i]+1]}</b></p></details>`).join('')}
<small>猜对率只计算这三次选择，不衡量日常亲子关系。</small>`)
}
const tasks=[
['找规律。下一颗应该是什么颜色？','蓝色','金色','绿色'],
['小树比小雨高，小雨比小禾高。谁最矮？','小树','小雨','小禾'],
['箭头每次顺时针转四分之一圈。问号处应该朝哪边？','向左','向上','向右'],
['学校有一周自由研究时间，你最想做什么？','弄明白一个一直好奇的问题','做一件能表达心情的作品','想办法验证一个有争议的说法','带伙伴完成一次小组挑战'],
['做这件事时，你最享受哪一步？','想象一下，换个条件会怎样','列好步骤，照着一步步完成','把脑子里的画面画出来'],
['作品已经交了，什么会让你愿意再花半小时？','我又冒出了一个新问题','还有一处我想做得更好','我想讲给朋友听，看看他们怎么想'],
['认真准备的比赛没入选，你通常会怎么做？','先安静一会儿，让自己缓过来','找一个信任的人说说','看看哪一步还能再试试'],
['朋友笑着说“没事”，却一直低着头。你会怎么回应？','私下问问他想不想聊聊','陪他坐一会儿，等他开口','邀请他一起做点喜欢的事'],
['你快要讲完一个想法，大人打断了你。你最想让他知道什么？','我有点着急，请先让我讲完','我怕自己讲不清，希望你问问我','我有点生气，想等会儿再聊']]
const branch=[tasks[4],['做作品时，你最享受哪一步？','打个比方，说清一种心情','把倒霉事编成幽默的小故事','反复改一段旋律，直到听着满意'],['要验证一个说法，你最愿意怎么查？','做几次实验，比较细小差别','对照不同记录，找出分歧','带着问题，到现场亲自看看'],['小组准备外出考察，你最想负责什么？','记住沿途标志，画出细节','换个例子，帮队友弄懂任务','安排路线和时间，再准备一条备用路线']]
const groups=[[0,1,8],[2,3,7],[4,5,6],[9,10,11]]
const stimuli=['<div class="dots">'+[0,1,1,0,1,1].map(x=>'<i class="d'+x+'"></i>').join('')+' ?</div>','小树　·　小雨　·　小禾','↑　→　↓　？']
function begin(){choices=[];task(0)}
function task(i){go(()=>{let j=Math.floor(i/3),q=i===4?branch[choices[3]]:tasks[i]
page(k(['认知能力','学习动机','情绪体验'][j]+'　·　'+(i+1)+' / 9')+progress(i,9)+
(j===0?'<div class="stim">'+stimuli[i]+'</div>':'<div class="theme">'+['','什么让你愿意继续？','听听心里的声音'][j]+'</div>')+
opts(q,v=>'pick('+i+','+v+')')+center('<small>'+(j?'选最像自己的那一个，没有标准答案。':'想好了再选，不用抢时间。')+'</small>'))})}
function pick(i,j){choices[i]=j;if(i<8)return task(i+1);id=groups[choices[3]][choices[4]];reveal(id,false)}
const dims=['认知能力','学习策略','学习动机','学习品质','情绪能力'],peers=[72,69,73,71,70]
const profiles=[[94,77,82,89,62],[87,95,70,83,64],[89,67,74,69,94],[82,61,75,72,93],[85,89,76,96,68],[84,94,70,91,69],[80,62,95,87,75],[76,62,91,94,71],[94,68,82,90,65],[92,64,76,93,70],[77,89,75,68,94],[91,96,76,70,58]]
function report(i,s){const c=s?[0,2,0,3,2,0,0,1,0]:choices.slice();go(()=>{
const p=P[i],scores=profiles[i],diff=scores.map((x,j)=>x-peers[j]),hi=diff.indexOf(Math.max(...diff)),lo=diff.indexOf(Math.min(...diff)),count=[diff.filter(x=>x>5).length,diff.filter(x=>Math.abs(x)<=5).length,diff.filter(x=>x< -5).length]
const hints=['把一道难题画成图，让孩子说说每一步为什么这样走。','让孩子自己决定先做什么，再约好中途检查一次进度。','给孩子两个可以自由选择的小项目，看看哪一个会让他主动回来继续做。','和孩子保留作品的第一稿，第二次只挑一个细节改，比较两次变化。','计划被打乱时，先听孩子说完感受，再商量下一步。']
const answers=['蓝色，每组都是一蓝两金。','小禾，比小雨和小树都矮。','向左，从向下再顺时针转四分之一圈。']
const correct=[0,2,0].map((x,j)=>x===c[j])
page(`<section class="cover"><div class="row"><b>麦思　/　五项能力报告</b><span>模拟样报</span></div>
<img src="${pic(i)}" alt="${p[0]}"><h1>我和${p[0]}有点像</h1><p>${p[1]}</p><div class="tags">${p[5].split(/[×、]/).map(x=>'<span>'+x+'</span>').join('')}</div></section>
<section class="block"><h2>我们像在哪里？</h2><p>你想“${tasks[3][c[3]+1]}”，还选了“${branch[c[3]][c[4]+1]}”。</p><b>${p[2]}</b><p style="margin-top:12px">${p[3]}</p><details><summary>${p[0]}也曾犯难</summary><p>${p[4]}</p></details></section>
<section class="block"><h2>${s?'示例孩子':'这一次，你'}的 9 道题</h2>
<h3>认知挑战　${correct.filter(Boolean).length} / 3 答对</h3><div class="checks">${correct.map((x,j)=>'<span class="'+(x?'yes':'no')+'">'+['找规律','逻辑推理','空间旋转'][j]+' '+(x?'✓':'×')+'</span>').join('')}</div>
<details><summary>看三道题的答案</summary>${answers.map((a,j)=>'<p>你选了“'+tasks[j][c[j]+1]+'”。<br>答案是'+a+'</p>').join('')}</details>
<h3>让你愿意继续的理由</h3><p>“${tasks[5][c[5]+1]}。”</p>
<h3>遇到失落时</h3><p>你会${tasks[6][c[6]+1]}。看到朋友不开心，你会${tasks[7][c[7]+1]}。</p>
<h3>想让爸爸妈妈听见的话</h3><b>“${tasks[8][c[8]+1]}。”</b></section>
<section class="graph"><div class="row"><h2>五项能力观察</h2><span class="flag">模拟数据</span></div>
<p>以 12 岁为例。下方分数与同龄均值均为虚构示例，未使用真实常模，也不由上面 9 题换算。</p>
<div class="split"><div class="pie" style="background:conic-gradient(#54dfcf 0 ${count[0]*20}%,#8cafff 0 ${100-count[2]*20}%,#ffb16a 0)"><div>能力分布<strong>5 项</strong></div></div><div>${count.map((v,j)=>`<div class="legend"><i style="background:${['#54dfcf','#8cafff','#ffb16a'][j]}"></i>${['高于均值','接近均值','低于均值'][j]}　<b>${v} 项</b></div>`).join('')}</div></div>
<small>每项占 20%，与均值相差 5 分以内归为接近。</small>
<hr><h3>和同龄人比，长处在哪里？</h3><div class="keys">━━　孩子示例分　 <span>━━　同龄均值</span>　 / 100</div>
${dims.map((d,j)=>`<div class="bars"><div class="row"><b>${d}</b><strong style="color:${diff[j]< -5?'#ffb16a':diff[j]>5?'#54dfcf':'#b7ccff'}">${diff[j]>0?'+':''}${diff[j]} 分</strong></div>${[scores[j],peers[j]].map((v,z)=>`<div class="rail"><i style="width:${v}%;background:${z?'#8cafff':'#54dfcf'}"></i><b>${v}</b></div>`).join('')}</div>`).join('')}
</section>
<section class="block"><h2>这份样报，家长怎么看？</h2>
<h3 class="up">相对优势　·　${dims[hi]}高出 ${diff[hi]} 分</h3><p>${i===11?'比如全家去郊游，孩子可能已经查好了车程，还想到了下雨可以去哪里。给他一次做领队的机会。':p[1].replace(/^我/,'孩子')}</p>
<h3 class="gold">值得支持　·　${dims[lo]}低于均值 ${-diff[lo]} 分</h3><p>${hints[lo]}</p>
${note('<h3>下次可以这样回应孩子</h3>“'+['我刚刚打断你了。你接着说，我听完再说。','哪一段最难讲？我问一个小问题，咱们一起理一理。','好，我们先停一停。等你准备好了，我再听。'][c[8]]+'”')}
<h3>周末一起试试</h3>${tryIt[i]}</section>
${btn('生成我的同桌卡','poster('+i+',0)')}${center(link('翻看 12 位时空同桌','gallery()')+link('重新体验','home()'))}`,'report')
})}
home()
