var num1="0";
var num2="0";
var oper="null";
var number=document.querySelector(".numbers");
const display=document.querySelector("h1");
number.addEventListener("click",(event)=>{
    //num1+=event.target.id;
    //display.textContent=parseInt(num1);
    if(oper==="null"){
        num1+=event.target.id;
        num1=parseInt(num1);
        display.textContent=num1;
    }else{
        num2+=event.target.id;
        num2=parseInt(num2);
        display.textContent=num2;
    }
});
var operators=document.querySelector(".operators");
operators.addEventListener("click",(event)=>{
    if(oper!="null"){
        switch(oper){
            case "+":
                num1=parseFloat(num1)+parseFloat(num2);
                break;
            case "-":
                num1=parseFloat(num1)-parseFloat(num2);
                break;
            case "*":
                num1=parseFloat(num1)*parseFloat(num2);
                break;
            case "/":
                num1=parseFloat(num1)/parseFloat(num2);
                if(parseFloat(num2)==0){
                    display.textContent="Error";
                    num1="0";
                    num2="0";
                    oper="null";
                }
                break;
            case "=":
                num1=parseFloat(display.textContent);
                break;
        }
        if(display.textContent!="Error"){
            display.textContent=num1;
            num2="0";
        }
    }
    if(display.textContent!="Error"){
        oper=event.target.id;
    }
});
const equal=document.querySelector("#equal");
equal.addEventListener("click",(event)=>{
    switch(oper){
        case "+":
            num1=parseInt(num1)+parseInt(num2);
            break;
        case "-":
            num1=parseInt(num1)-parseInt(num2);
            break;
        case "*":
            num1=parseInt(num1)*parseInt(num2);
            break;
        case "/":
            num1=parseInt(num1)/parseInt(num2);
            if(parseInt(num2)==0){
                console.log(1);
                display.textContent="Error";
                num1="0";
                num2="0";
                oper="null";
            }
            break;
    }
    if(display.textContent!="Error"){
        display.textContent=num1;
        num1="0";
        num2="0";
        oper="=";
    }
});
const clear=document.querySelector("#clear");
clear.addEventListener("click",(event)=>{
    num1="0";
    oper="null";
    num2="0";
    display.textContent=num1;
});
