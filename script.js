const stage = document.querySelector(".stage");
const desk = document.querySelector(".desk");
const pen = document.querySelector(".pen");
const q1 = document.querySelector("#q1");
const q2 = document.querySelector("#q2");

const step=10;
// penny pen
let x = 20;
let y = 20;

function isOver(card){
    const tipX = x+pen.offsetWidth*0.98;
    const tipY = y+pen.offsetHeight*0.98;
    return(
        tipX>=card.offsetLeft &&
        tipX<=card.offsetLeft + card.offsetWidth&& 
        tipY>=card.offsetTop&&
        tipY<=card.offsetTop + card.offsetHeight
    );
}
function update(){
    x = Math.max(0,Math.min(desk.clientWidth-pen.offsetWidth, x));
    y = Math.max(0,Math.min(desk.clientHeight-pen.offsetHeight, y));
    pen.style.left = x+"px";
    pen.style.top = y+"px";

    // opening bahaha
    stage.classList.toggle("open-d1",isOver(q1));
    stage.classList.toggle("open-d2",isOver(q2));
}

// arrow keys
document.addEventListener("keydown",(event) =>{
    if(event.key === "ArrowLeft"){
        x -= step;
    }else if(event.key === "ArrowRight"){
        x += step;
    }else if(event.key === "ArrowUp"){
        y -= step;
    }else if(event.key === "ArrowDown"){
        y += step;
    }else{
        return;
    }
    event.preventDefault();
    update();
});

// dragging with mouse
let dragging = false;
let grabx = 0;
let graby = 0;

function pointerOnDesk(event){
    const box = desk.getBoundingClientRect();
    return{
        px:event.clientX-box.left-desk.clientLeft,
        py:event.clientY-box.top-desk.clientTop,
    };
}

pen.addEventListener("pointerdown", (event) =>{
    dragging = true;
    const p = pointerOnDesk(event);
    grabx = p.px-x;
    graby = p.py-y;

    pen.setPointerCapture(event.pointerId);
        pen.style.cursor = "grabbing";
});

pen.addEventListener("pointermove", (event)=>{
    if (!dragging){
        return;
    }

    const p = pointerOnDesk(event);
    x = p.px-grabx;
    y = p.py-graby;
    update();
});

pen.addEventListener("pointerup", ()=>{
    dragging = false;
    pen.style.cursor = "grab";
});
update();