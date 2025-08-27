let boxes=document.querySelectorAll(".box")
let resetbtn=document.querySelector("#reset-button")
 let turnO= true;
 let newbtn =document.querySelector(" #new-game")
 let msgbox =document.querySelector(".msg-box")
 let msg =document.querySelector(".msg")

 const winpatterns =[
    [0,1,2],
    [0,3,6],
    [0,4,5],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
 ];
 let disbaledboxes =()=>{
    for(let box of boxes){
        box.disabled=true;
    }
 };
 let enabledboxes=()=>{
    for (let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
 }

 let resetbutton=()=>{
    turnO=true;
    enabledboxes()
    msgbox.classList.add("hide");
 }
 boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        
        if(turnO){
            box.innerText="O";
        turnO=false;}
        else {
            box.innerText="X";
            turnO=true;
        }
        box.disabled =true;
        checkwinner();
        
    
    });
    

 });
 let showwinner=(winner)=>{
    msg.innerText=  `Congrtulation is winner ${winner}`;
    msgbox.classList.remove("hide");
 }

 const checkwinner=()=>{
    for( let pattern of winpatterns){
        let postion1=boxes[pattern[0]].innerText;
          let postion2  =boxes[pattern[1]] .innerText;
            let postion3 =boxes[ pattern[2]].innerText;
    
    if(postion1!="" && postion2!="" && postion3!=""){
        if(postion1===postion2&& postion2===postion3){
            console.log("winner",postion1);
            showwinner(postion1);
            disbaledboxes()
        }
    }
}
};
 newbtn.addEventListener("click",resetbutton)
 resetbtn.addEventListener("click",resetbutton)





