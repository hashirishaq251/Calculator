const output = document.querySelector('#result');
function input(value){
    output.value += value;
}
clearoutput = () => {
    output.value = '';
}
calculate = () => {
    try{output.value = eval(output.value);}
    catch{output.value = 'Error'}
}
bkspace = () => {
    output.value = output.value.slice(0, -1);
}

