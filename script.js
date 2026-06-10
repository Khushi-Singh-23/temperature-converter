var convertBtn    = document.getElementById("convertBtn");
var resultBox     = document.getElementById("result");
var resultValue   = document.getElementById("resultValue");
var resultFormula = document.getElementById("resultFormula");

convertBtn.addEventListener("click", function() {

    var temp     = parseFloat(document.getElementById("tempInput").value);
    var fromUnit = document.getElementById("fromUnit").value;
    var toUnit   = document.getElementById("toUnit").value;

    // empty input check
    if(isNaN(temp)){
        resultBox.style.display = "block";
        resultBox.className = "error";
        resultValue.innerHTML = "Please enter a temperature!";
        resultFormula.innerHTML = "";
        return;
    }

    // reset class
    resultBox.className = "";

    // same unit selected
    if(fromUnit === toUnit){
        resultBox.style.display = "block";
        resultValue.innerHTML = temp + " <span>" + getSymbol(fromUnit) + "</span>";
        resultFormula.innerHTML = "Same unit — no conversion needed";
        return;
    }

    // conversion logic
    var converted;

    if(fromUnit === "celsius" && toUnit === "fahrenheit"){
        converted = (temp * 9/5) + 32;
    }
    else if(fromUnit === "celsius" && toUnit === "kelvin"){
        converted = temp + 273.15;
    }
    else if(fromUnit === "fahrenheit" && toUnit === "celsius"){
        converted = (temp - 32) * 5/9;
    }
    else if(fromUnit === "fahrenheit" && toUnit === "kelvin"){
        converted = (temp - 32) * 5/9 + 273.15;
    }
    else if(fromUnit === "kelvin" && toUnit === "celsius"){
        converted = temp - 273.15;
    }
    else if(fromUnit === "kelvin" && toUnit === "fahrenheit"){
        converted = (temp - 273.15) * 9/5 + 32;
    }

    // round to 2 decimal places
    converted = Math.round(converted * 100) / 100;

    // show result
    resultBox.style.display = "block";
    resultValue.innerHTML = converted + " <span>" + getSymbol(toUnit) + "</span>";
    resultFormula.innerHTML = temp + " " + getSymbol(fromUnit) + "  =  " + converted + " " + getSymbol(toUnit);
});

function getSymbol(unit){
    if(unit === "celsius")    return "°C";
    if(unit === "fahrenheit") return "°F";
    if(unit === "kelvin")     return "K";
}