
function getValue(num){
    var input = document.getElementById('input');
    input.value += num
}
function operation(){
    var input = document.getElementById('input');
    // console.log(input.value);
    // input = eval(input.value)
    var ans = eval(input.value);
    input.value = ans
}
function singleClear(){
    var input = document.getElementById('input');
    var clear = input.value.slice(0,-1);
    input.value = clear;
}
function clearAll(){
    var input = document.getElementById('input');
    input.value = ""
}