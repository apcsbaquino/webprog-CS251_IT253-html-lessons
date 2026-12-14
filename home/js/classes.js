// Blueprint/template para gumawa ng maraming similar objects na may parehong structure at methods
class Car {
  // Tumatakbo otomatik pag nag-`new Car(...)` tayo para i-set yung initial values ng instance
  constructor(name, year) {
    this.name = name; // 'this' = yung bagong object na ginagawa ngayon
    this.year = year;
  }

  // Method sa loob ng class: kinukwenta kung ilang taon na based sa current year ng device
  age() {
    const date = new Date(); // Kumukuha ng current date/time mula sa system clock
    return date.getFullYear() - this.year; // Taon ngayon minus year ng car
  }
}

// Nag-i-instantiate ng isang actual Car object mula sa Car class
const myCar = new Car("Ford", 2018);

// Sinusulat yung computed age sa element na may id="demo3"
// Tandaan: dapat existing na sa HTML yung id="demo3" bago tumakbo tong line na 'to.
document.getElementById("demo3").innerHTML =
  "My car is " + myCar.age() + " years old.";
