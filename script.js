// ===== STAR FIELD =====
const starCanvas=document.getElementById("stars");
const starScene=new THREE.Scene();
const starCamera=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.1,1000);
starCamera.position.z=1;
const starRenderer=new THREE.WebGLRenderer({canvas:starCanvas,alpha:true,antialias:true});
starRenderer.setPixelRatio(Math.min(devicePixelRatio,2));
starRenderer.setSize(innerWidth,innerHeight);

const starCount=1000;
const positions=new Float32Array(starCount*3);
for(let i=0;i<starCount;i++){
  positions[i*3]=(Math.random()-.5)*90;
  positions[i*3+1]=(Math.random()-.5)*55;
  positions[i*3+2]=(Math.random()-.5)*60-5;
}
const starGeo=new THREE.BufferGeometry();
starGeo.setAttribute("position",new THREE.BufferAttribute(positions,3));
const starMat=new THREE.PointsMaterial({color:0xffffff,size:.045,transparent:true,opacity:.8});
const stars=new THREE.Points(starGeo,starMat);
starScene.add(stars);

function starAnimate(){
  requestAnimationFrame(starAnimate);
  stars.rotation.y+=.00012;
  stars.rotation.x+=.00003;
  starRenderer.render(starScene,starCamera);
}
starAnimate();


// ===== 3D TECHNOLOGY BOARD =====
const board=document.getElementById("techBoard");

const tech=[
  ["JS","#f39c12"],["TS","#168bd0"],["HTML","#f04f23"],["CSS","#7950a8"],
  ["React","#11bfe8"],["Vue","#39a85b"],["Node","#1f9d55"],["Python","#3973a5"],
  ["Git","#252b32"],["Figma","#f24d76"],["AWS","#e59b14"],["Flutter","#18a8e8"],
  ["Dart","#28a9e0"],["PHP","#777bb3"],["C++","#2782a9"],["Java","#e76f24"],
  ["SQL","#3e6c8f"],["Docker","#148bd0"],["WordPress","#21759b"],["Firebase","#ffb300"]
];

const cols=5;
tech.forEach((item,i)=>{
  const key=document.createElement("div");
  key.className="tech-key";
  key.style.background=item[1];
  const col=i%cols;
  const row=Math.floor(i/cols);
  key.style.left=(85+col*88)+"px";
  key.style.top=(55+row*62)+"px";
  key.innerHTML=item[0];
  board.appendChild(key);
});


// ===== THEME =====
document.getElementById("themeBtn").addEventListener("click",()=>{
  document.body.classList.toggle("light");
});


// ===== MENU =====
document.getElementById("menuBtn").addEventListener("click",()=>{
  document.querySelector(".nav-right").classList.toggle("open");
});


// ===== LOADER =====
window.addEventListener("load",()=>{
  setTimeout(()=>{
    document.getElementById("loader").style.opacity="0";
    document.getElementById("loader").style.transition=".5s";
    setTimeout(()=>document.getElementById("loader").remove(),500);
  },700);
});


// ===== RESIZE =====
window.addEventListener("resize",()=>{
  starCamera.aspect=innerWidth/innerHeight;
  starCamera.updateProjectionMatrix();
  starRenderer.setSize(innerWidth,innerHeight);
});
