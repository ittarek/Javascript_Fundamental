/***

Ticket fare Calculator
    - Children (age < 10): free
    - Students get a 50% discount
    - Senior citizens (age >= 60) gets a 15% Discount
    - Otherwise Regular ticket fare 800 tk
*/
let age = 11;
let ticketPrice = 1000;
let person = 'student';
if (age < 10) {
  console.log(' for children free ');
} else if (person == 'student') {
  console.log((ticketPrice * 50) / 100 ," Taka With 50 % Discount only for Students");
} else if (person == 'SeniorCitizens' && age >= 60) {
  console.log((ticketPrice * 15) / 100);
} else {
  console.log(' Ticket Price is 800 Taka');
}
