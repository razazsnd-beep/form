const form=document.querySelector("form");
const username=document.getElementById("name");
const email=document.getElementById("email");
const password=document.getElementById("password");
const message=document.getElementById("message");
const btnsub=document.getElementById("btnsub");
const countdownTimer=document.querySelector("#countdownTimer");
const inputbox=document.querySelectorAll("input");
//clear function//
function clear(){
  form.reset();  
 }
//countdown Timer//

let timer=Number(localStorage.getItem("timers") || "25");
countdownTimer.textContent=timer;
const intervalId=setInterval(() => {
timer--;
countdownTimer.textContent=timer;
localStorage.setItem("timers",timer);

if(timer<0){
    clearInterval(intervalId);
    localStorage.removeItem("timers");
    inputbox.forEach((input)=>{
        input.disabled=true;
    });
    btnsub.disbled=true;
    countdownTimer.textContent="";

}
   
},10000 );

form.addEventListener("submit",(e)=>{
    e.preventDefault();

//  input.focus();

let valid=true;
//validation//
    
    if(username.value.trim()===""){
        valid=false;
    }
    if(!/^[a-zA-Z0-9._]{5,}@[a-z]{5,}(\.[a-z]{2,})+$/.test(email.value.trim())){
        valid=false;
    }
    if(password.value.length<8){
        valid=false;
    }

   //save user//
   if(valid && timer>0){
     const user={
        username:username.value.trim(),
        email:email.value.trim(),
        password:password.value
    };
   localStorage.setItem("user",JSON.stringify(user));

   message.textContent="Valid Information!";
   window.location.href="index2.html";
   clearInterval(intervalId);
   clear();

   }
//  error message//
   if(!valid && timer>0){
    message.textContent="Check Your Information!";
    message.style.color="red";
   }

 
});

