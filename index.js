const input= document.getElementById("input")
function reverseString(str){
    return str.split("").reverse().join(""); 
}

function check(){
    const value = input.value
    const reverse= reverseString(value);

    if(reverse === value){
        alert(reverse+" is plaindrome of "+value);
    }else{
        alert(reverse+" is not plaindrome of "+value);
    }

    input.value= "";
    
}