const display = document.getElementById('display');

function appendToDisplay(i){

    display.value += i;

}

function clearDisplay(){
    display.value="";

}

function calculate(){

    try{

    let r = display.value=eval(display.value);
    display.value=r.toFixed(2);
    }
    catch(error)
    {
        display.value='error';
    }

}