/* RESET */
*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:'Poppins',sans-serif;
scroll-behavior:smooth;
}

:root{
--bg:#0a0014;
--bg2:#140022;
--neon:#ff00cc;
--card:#7b7bd1;
--text:#ffffff;
}

body{
background:repeating-linear-gradient(
90deg,
var(--bg),
var(--bg) 10px,
var(--bg2) 10px,
var(--bg2) 20px
);
color:var(--text);
overflow-x:hidden;
}

/* NAV */
nav{
display:flex;
justify-content:space-between;
align-items:center;
padding:20px 8%;
position:sticky;
top:0;
background:rgba(0,0,0,0.5);
backdrop-filter:blur(10px);
z-index:100;
}

/* HERO */
.hero{
display:grid;
grid-template-columns:1fr 1fr;
align-items:center;
padding:80px 8%;
gap:40px;
}

/* FLOAT IMAGE */
.hero-img img{
width:280px;
border-radius:25px;
animation:float 4s ease-in-out infinite;
}

@keyframes float{
0%,100%{transform:translateY(0);}
50%{transform:translateY(-15px);}
}

/* BUTTON */
.btn{
display:inline-block;
margin-top:20px;
padding:12px 28px;
background:var(--neon);
border-radius:25px;
color:white;
position:relative;
overflow:hidden;
}

/* RIPPLE EFFECT */
.btn::after{
content:"";
position:absolute;
width:0;
height:0;
background:rgba(255,255,255,0.4);
border-radius:50%;
top:50%;
left:50%;
transform:translate(-50%,-50%);
transition:0.5s;
}

.btn:active::after{
width:200px;
height:200px;
}

/* NEON GLOW */
.btn:hover{
box-shadow:0 0 15px var(--neon),0 0 30px var(--neon);
}

/* SCROLL ANIMATION BASE */
.reveal{
opacity:0;
transform:translateY(50px);
transition:all 1s ease;
}

.reveal.active{
opacity:1;
transform:translateY(0);
}

/* CARDS */
.card{
background:var(--card);
padding:20px;
border-radius:12px;
color:black;
transition:0.3s;
}

.card:hover{
transform:translateY(-10px) scale(1.03);
box-shadow:0 0 20px var(--neon);
}

/* PROJECT IMAGE */
.project-grid img{
width:100%;
border-radius:20px;
transition:0.3s;
}

.project-grid img:hover{
transform:scale(1.05);
box-shadow:0 0 20px var(--neon);
}

/* LINE */
.line{
height:4px;
background:var(--neon);
box-shadow:0 0 15px var(--neon);
margin:40px 0;
}

/* RESPONSIVE */
@media(max-width:768px){
.hero{
grid-template-columns:1fr;
text-align:center;
}
.services-container {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.service-card {
    padding: 20px;
    border-radius: 15px;
}

.service-card h3 {
    margin-bottom: 8px;
}

.service-card p {
    margin: 0;
    line-height: 1.5;
}
.glow{
color:#fff;
animation:glow 2s ease-in-out infinite alternate;
}

@keyframes glow{
from{
text-shadow:0 0 5px #ff00cc;
}
to{
text-shadow:0 0 20px #ff00cc, 0 0 40px #ff00cc;
}
}