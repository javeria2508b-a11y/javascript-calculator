let inp = document.querySelector("#calc-inp");

function calc(number){
    inp.value += number;
    console.log(number);
}
function allClear(){
    inp.value="";

}
function Calculate(){
    var calcValues = eval(inp.value);
    inp.value = calcValues;
}