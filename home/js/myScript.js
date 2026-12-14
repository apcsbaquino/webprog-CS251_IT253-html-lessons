// Simpleng DOM test function: pag tinawag to, hinahanap yung element na may id="demo"
// tapos pinapalitan yung laman ng text/HTML sa loob niya.
function myFunction() {
  document.getElementById("demo").innerHTML = "Paragraph changed.";
  // Tandaan: kailangan may element talaga sa HTML na id="demo", kundi null ibabalik ni getElementById at mag-eerror pag nag-.innerHTML.
}
