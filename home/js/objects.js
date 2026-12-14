// Gumagawa ng object literal gamit yung {} — pares na key: value para sa isang bagay (dito car)
const car = {
  type: "Fiat",
  model: "500",
  color: "white"
};

// Kinukuha yung properties gamit dot notation (car.type, etc.) at pinapasok sa #demo2 sa HTML.
// Note: kapag ni-load 'to, dapat may <... id="demo2"> na sa DOM para hindi mag-throw ng error.
document.getElementById("demo2").innerHTML =
  "The car type,  model and color is " + car.type + " " + car.model + " " + car.color;
