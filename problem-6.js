/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here

var increment=0;
var currentSalary=startingSalary;

for(var j=1;j<=experience;j++) {
    increment=currentSalary*0.05;
    currentSalary+=increment;

}

console.log(currentSalary.toFixed(2));