// Original parametric cutaway. Model coordinates are illustrative, not a fabrication drawing.
function shelter(fold){
 const h=1-.76*fold;
 const P=(x,y,z)=>[238+x*1.24-y*.92,239+x*.4+y*.56-z*h].map(n=>n.toFixed(2)).join(',');
 const face=(points,fill,stroke='#4c6954')=>'<polygon points="'+points.map(v=>P(...v)).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5" stroke-linejoin="round"/>';
 const line=(a,b,c='#46604c',dash='')=>'<path d="M'+P(...a)+' L'+P(...b)+'" fill="none" stroke="'+c+'" stroke-width="1" stroke-dasharray="'+dash+'"/>';
 const front=[[-85,65,0],[85,65,0],[85,65,69],[0,65,139],[-85,65,69]];
 const opening=[[38,65,0],[38,65,42],...Array.from({length:19},(_,i)=>[38*Math.cos(i*Math.PI/18),65,42+38*Math.sin(i*Math.PI/18)]),[-38,65,0]];
 const shell=[[-85,65,0],[-85,65,69],[0,65,139],[85,65,69],[85,65,0],...opening];
 let svg=face(front,'#182e26')+face([[85,-65,0],[85,65,0],[85,65,69],[85,-65,69]],'url(#side)')+face(shell,'url(#front)')+face([[0,-65,139],[0,65,139],[85,65,69],[85,-65,69]],'url(#roof)')+face([[-85,-65,69],[0,-65,139],[0,65,139],[-85,65,69]],'#acc4aa');
 for(let y=-61;y<65;y+=7)svg+=line([2,y,138],[84,y,71],'#8da78c')+line([85,y,6],[85,y,64],'#7e987f');
 for(let y of [-56,0,56])svg+=line([0,y,139],[85,y,69],'#546758')+line([85,y,68],[85,y,0],'#506653');
 svg+=line([-81,65,69],[0,65,135])+line([0,65,135],[81,65,69]);
 for(const [a,b] of [[[-85,82,0],[85,82,0]],[[103,65,0],[103,-65,0]],[[100,-77,0],[100,-77,139]]])svg+=line(a,b,'#9abca2','4 3');
 return svg;
}
function productGraphic(){return '<svg viewBox="0 0 460 330" aria-hidden="true"><defs><linearGradient id="roof" x2=".85" y2="1"><stop stop-color="#f0f1cf"/><stop offset="1" stop-color="#aec5a5"/></linearGradient><linearGradient id="side" x2="1" y2=".3"><stop stop-color="#6f937b"/><stop offset="1" stop-color="#b9cdad"/></linearGradient><linearGradient id="front" x2=".8" y2="1"><stop stop-color="#ebedd7"/><stop offset="1" stop-color="#a1b69a"/></linearGradient></defs><g id="shelter">'+shelter(0)+'</g></svg>'}
function boxSvg(dims,scale,color){let [x,y,z]=dims.map(v=>v*scale),p=(a,b,c)=>[100+a*.85-b*.63,68+a*.25+b*.34-c].join(','),faces=[[[0,0,z],[x,0,z],[x,y,z],[0,y,z]],[[0,y,0],[0,y,z],[x,y,z],[x,y,0]],[[x,0,0],[x,0,z],[x,y,z],[x,y,0]]];return '<svg viewBox="0 0 220 120" aria-hidden="true">'+faces.map((f,i)=>'<polygon points="'+f.map(v=>p(...v)).join(' ')+'" fill="'+color+'" fill-opacity="'+[.45,.65,1][i]+'" stroke="currentColor" stroke-width=".8"/>').join('')+'</svg>'}