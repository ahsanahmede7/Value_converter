// Asignment for Saturday Class:
// 1. celsius to farenhite
// 2. KPH to MPH
// 3. FOOT to Inch
// 4. Area to Kilometer
// 5. pounds to kg

// ek prompt me pochenge what you want to convert?

// user koi bhi selec karsakta he!
// and jab vo select kare to uske hisab se 
// prompt lenge or calculation ke baad jawab denge

// ===============================================================
//  1. celsius to fahrenheit
//  2. KPH to MPH =mph = km/h ÷ 1.609344
//  3. Foot to Inch = Foot * 12
//  4. Area to Kilometer = square kilometers = ares ÷ 10,000
//  5. pounds to kg =lb ÷ 2.205 = kg

var innertext = document.querySelector(".innertext")
var outervalue=document.querySelector(".outervalue")
var innervalue  = document.querySelector(".input")
var outertext  = document.querySelector(".outertext")


var user = prompt("what do you want so \npress number 1 to 5/Name\n1. celsius to farenhite\n2. KPH to MPH\n3. FOOT to Inch\n4. Area to Kilometer\n5. pounds to kg \n")



if(user==1|user.toLocaleLowerCase()=="celsius to fahrenheit"){
   
     innertext.textContent = "Celsius"
    outertext.textContent = "Fahrenhite"
    
    
    var celsius=parseInt(prompt("Enter a Celsius Number :"))
    
    
    celsius_to_fahrenheit=celsius* 1.8 + 32
    
    outervalue.textContent = celsius_to_fahrenheit
    innervalue.textContent = celsius

    
    // alert(celsius_to_fahrenheit+" Farenhite")
}else if(user==2|user.toLocaleLowerCase()=="kph to mph"){
    innertext.textContent = "KPH"
    outertext.textContent = "MPH"
    
    var kph =parseInt(prompt("Enter a KPH Number :"))
    mph = kph / 1.609344
    // alert(mph+" MPH")
    innervalue.textContent = kph
    outervalue.textContent =mph
    
    

}else if(user==3|user.toLocaleLowerCase()=="foot to inch"){
innertext.textContent = "Feet"
outertext.textContent = "Inch"

var foot=parseInt(prompt("Enter a Feet Number :"))
Inch =foot * 12
// alert(Inch+" INCH")
innervalue.textContent = foot
outervalue.textContent =Inch
}else if(user==4|user.toLocaleLowerCase()=="area to kilometer"){
innertext.textContent = "Area"
outertext.textContent = "Kilometer"

var area=parseInt(prompt("Enter a Area Number :"))
kilometers = area / 10000
// alert(kilometers+" Kilometer")
innervalue.textContent =area
outervalue.textContent =kilometers
}else if(user==5|user.toLocaleLowerCase()==="pound to kg"){

    innertext.textContent = "Pound"
    outertext.textContent = "KG"
    var pound =parseInt(prompt("Enter a Pound Number"))
    kg = pound / 2.205 
    outervalue.textContent =kg
    innervalue.textContent = pound 
    // alert(kg+" Kilogram")
}else{
    alert("Somethings is Wrong Please Try Again!!!")
}




