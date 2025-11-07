/* Task 1: Declare a Destination Variable */
let destination = "Ancient Egypt";
console.log(`Destination: ${destination}`);

/* Task 2: Change the Destination */
destination = "Medieval Europe";
console.log(`New Destination: ${destination}`);

/* Task 3: Declare a Constant Travel Date */
const travelDate = "2030-03-15";
console.log(`Travel Date: ${travelDate}`);
/*
 * Observations:
 * If we attempted: travelDate = "3024-07-09";
 * JavaScript would throw a TypeError: "Assignment to constant variable."
 * because `const` variables cannot be reassigned once set.
 */

/* Task 4: Experiment with Variable Hoisting */
console.log(`Time Machine Model: ${timeMachineModel}`);
var timeMachineModel = "T-800";
/*
 * Observations:
 * The log prints "undefined" (not a ReferenceError) because `var` declarations
 * are hoisted (the declaration is moved to the top of the scope), but the
 * assignment happens later. So it's declared but uninitialized at log time.
 */
