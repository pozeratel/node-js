export function add(a, b) {
    return a + b
}

export function minus(a, b) {
    return a - b
}

export function mult(a,b){
    return a * b
}

export function division(a,b){
    if(b > 0){
        return a / b
    } else {
        return console.log("На нуль ділити не можна!")
    }
}