function volumeOfCone(){
    
let P= 3.1415;
let G= 6.6743*10**-11;
let M= parseFloat(document.getElementById("input-mass").value);
let r= parseFloat(document.getElementById("input-radius").value);

let Time= Math.sqrt(4*P**2*r**3 / G*M)

let output= `The T  is ${Time}`;
document.getElementById("Calculate Time").innerText = output;
}
    
