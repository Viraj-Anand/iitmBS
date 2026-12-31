/* slice a small picture */
(()=>{
  const A0=Array.from({length:6},(_,i)=>Array.from({length:8},(_,j)=>i<2&&j<2?250:i>=4&&j>=5?150:(i+j)*9+10));let A=A0,name='a';const pic=svg(420,330,'A grey picture of a few pixels'),m=say();
  const O=[['Mirror','a[:, ::-1]',a=>a.map(r=>[...r].reverse())],['Upside down','a[::-1]',a=>[...a].reverse()],['Cut','a[1:4, 0:5]',a=>a.slice(1,4).map(r=>r.slice(0,5))],['Every second','a[::2, ::2]',a=>a.filter((_,i)=>i%2===0).map(r=>r.filter((_,j)=>j%2===0))],['Turn left','np.rot90(a)',a=>a[0].map((_,j)=>a.map(r=>r[a[0].length-1-j]))],['Swap axes','a.T',a=>a[0].map((_,j)=>a.map(r=>r[j]))],['Negative','255 - a',a=>a.map(r=>r.map(v=>255-v))]];
  function draw(t){const s=Math.min(400/A[0].length,320/A.length,44);pic.replaceChildren();A.forEach((r,i)=>r.forEach((v,j)=>pic.append(S('rect',{x:6+j*s,y:6+i*s,width:s-1,height:s-1,fill:`rgb(${v},${v},${v})`,stroke:'currentColor','stroke-width':.3}),s>26?S('text',{x:6+j*s+s/2,y:10+i*s+s/2,'text-anchor':'middle',style:`font-size:11px;fill:${v>115?'#111':'#fff'}`},v):S('g',{}))));m.textContent=`${t} Shape (${A.length}, ${A[0].length}).`}
  body('d-pic').append(pic,m,row(...O.map(([n,c,f])=>btn(n,()=>{const N=f(A);if(!N.length||!N[0].length||N.length<1){m.textContent='Nothing is left to cut. Start again.';return}A=N;draw(`${c}.`)},'btn quiet')),btn('Start again',()=>{A=A0;draw('The picture as it was.')})));draw('A grey picture, 6 rows and 8 columns.');
})();
/* shift */
(()=>{
  const F=['....##....','...#..#...','...#..#...','....##....','...####...','..#.##.#..','....##....','...#..#...','..#....#..'].map(r=>[...r].map(c=>c==='#'?1:0));let k=0;const pic=svg(620,220,'A figure and the same figure moved'),m=say();
  function draw(){const G=F.map(r=>r.map((_,j)=>j-k>=0&&j-k<10?r[j-k]:0)),s=22;pic.replaceChildren();[[F,40],[G,350]].forEach(([M,x])=>M.forEach((r,i)=>r.forEach((v,j)=>pic.append(S('rect',{x:x+j*s,y:8+i*s,width:s-1,height:s-1,class:v?'f-b':'f-m',opacity:v?1:.15})))));let both=0,a=0,b=0;F.forEach((r,i)=>r.forEach((v,j)=>{both+=v*G[i][j];a+=v;b+=G[i][j]}));const c=a&&b?both/Math.sqrt(a*b):0;m.textContent=`Moved by ${k} column${k===1?'':'s'}. Cosine similarity of the two rows of numbers: ${c.toFixed(2)}. `+(k===0?'The same picture.':'For us it is the same figure. For a model on flat rows it is another one.')}
  body('d-shift').append(pic,slider('Move to the right',0,3,1,k,v=>v,v=>{k=v;draw()}),m);draw();
})();
trace('d-g1',[
{n:'Slice',c:`import numpy as np
a = np.zeros((100, 200, 3))
b = a[20:60, 50:]
print(b.shape, b[:, :, 1].shape)`,o:[['(40, 150, 3) (40, 150)',1,'Rows first, and one channel has no third axis.'],['(150, 40, 3) (150, 40)',0,'The first slice cuts the rows.'],['(40, 150, 3) (40, 150, 1)',0,'A single number as index removes the axis.'],['(41, 150, 3) (41, 150)',0,'The end 60 is not included.']],s:['Rows 20 to 59: 40. Columns 50 to 199: 150. Channels stay.','Index 1 on the last axis takes the green numbers: (40, 150).']},
{n:'Overflow',c:`import numpy as np
a = np.array([100, 200], dtype=np.uint8)
print((a + a).tolist(), (a.astype(int) + a).tolist())`,o:[['[200, 144] [200, 400]',1,'400 - 256 = 144.'],['[200, 400] [200, 400]',0,'uint8 cannot hold 400.'],['[200, 255] [200, 400]',0,'NumPy does not stop at 255. It starts again at 0.'],['[200, 144] [200, 144]',0,'With int the sum 400 is no problem.']],s:['uint8 goes up to 255. 200 + 200 = 400, and 400 - 256 = 144.','As int nothing is lost.']},
{n:'Size and shape',c:`import numpy as np
from PIL import Image
img = Image.new('RGB', (300, 200))
s = img.resize((30, 20)).convert('L')
print(img.size, np.array(img).shape, np.array(s).shape)`,o:[['(300, 200) (200, 300, 3) (20, 30)',1,'Pillow says width first, NumPy says height first.'],['(300, 200) (300, 200, 3) (30, 20)',0,'The array has the height first.'],['(200, 300) (200, 300, 3) (20, 30)',0,'size is (width, height).'],['(300, 200) (200, 300, 3) (20, 30, 1)',0,'A grey picture has no third axis.']],s:['Image.new and size: width 300, height 200.','Array: (height, width, channels) = (200, 300, 3).','Resized to width 30, height 20, grey: (20, 30).']},
{n:'Into a table',c:`import numpy as np
X = np.zeros((50, 16, 16, 3))
print(X.reshape(len(X), -1).shape, X.mean(axis=3).shape)`,o:[['(50, 768) (50, 16, 16)',1,'16 × 16 × 3 features, and the mean removes the channels.'],['(50, 256) (50, 16, 16)',0,'The three channels count too.'],['(768, 50) (50, 16, 16)',0,'The number of pictures stays in front.'],['(50, 768) (50, 16, 16, 1)',0,'mean removes the axis.']],s:['reshape(50, -1): 16 × 16 × 3 = 768.','mean over axis 3 makes one grey number from three.']},
{n:'Mirror',c:`import numpy as np
a = np.array([[1, 2, 3], [4, 5, 6]])
print(a[:, ::-1].tolist(), a[::-1, 0].tolist())`,o:[['[[3, 2, 1], [6, 5, 4]] [4, 1]',1,'Columns turned round, then the first column from below.'],['[[4, 5, 6], [1, 2, 3]] [4, 1]',0,'That is upside down.'],['[[3, 2, 1], [6, 5, 4]] [3, 6]',0,'Here the rows are turned round, and column 0 is taken.'],['[[6, 5, 4], [3, 2, 1]] [4, 1]',0,'Only the columns are turned round.']],s:['[:, ::-1] keeps the rows and reverses the columns.','[::-1, 0] reverses the rows and takes column 0: 4, 1.']},
]);
