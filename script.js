function calculate() {

  // Variables
  var total = 0;
  var average = 0;
  var grade = "";

  // Array to store marks
  var marks = [];

  // Operators - collecting input values
  marks[0] = Number(document.getElementById("s0").value);
  marks[1] = Number(document.getElementById("s1").value);
  marks[2] = Number(document.getElementById("s2").value);
  marks[3] = Number(document.getElementById("s3").value);
  marks[4] = Number(document.getElementById("s4").value);

  // Function + Operators - calculate total
  for (var i = 0; i < marks.length; i++) {
    total = total + marks[i];
  }

  // Calculate average
  average = total / 5;

  // if-else to find grade
  if (average >= 90) {
    grade = "A";
  } else if (average >= 80) {
    grade = "B";
  } else if (average >= 70) {
    grade = "C";
  } else if (average >= 60) {
    grade = "D";
  } else {
    grade = "Fail";
  }

  // Events - display result on webpage
  document.getElementById("result").innerHTML =
    "Total: " + total +
    " | Average: " + average.toFixed(1) +
    " | Grade: " + grade;
}