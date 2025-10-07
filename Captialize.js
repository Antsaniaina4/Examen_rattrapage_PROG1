 

 function capitalizeNames(str){
    let result = "";
    for(let i =0; i<str.length; i++){
        if (str.startsWith(str[i].toLowerCase())){
            result += str[i].toUpperCase();
        } else {
            result += str[i].toLowerCase();
        }
    }
    return result;
}

console.log(capitalizeNames("john, "));