/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here

if(area%2==0) console.log(area/2);
else console.log((area/2).toFixed(1));



/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here


if(money>=25000) console.log("Laptop");
else if(money>=10000) console.log("Cycle");
else console.log("Chocolate")




/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here

for(let i=1;i<=lastDay;i++) {
    if(i%3==0) console.log(i+" - "+"medicine");
    else console.log(i+" - "+"rest");
}




/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here


if(fileName[0]=='#') {
    console.log("Store");
}
else {
    var len=fileName.length;
    if(len<4) {
        console.log("Delete")
    }
    else {
        if(fileName[len-1]=='f' && fileName[len-2]=='d' && fileName[len-3]=='p' && fileName[len-4]=='.') {
            console.log("Store");
        }
        else if(fileName[len-1]=='x' && fileName[len-2]=='c' && fileName[len-3]=='o' && fileName[len-4]=='d' && fileName[len-5]=='.') {
            console.log("Store");
        }
        else {
            console.log("Delete");
        }
    }
    
}




/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhanku" , roll: 1014 ,department: "cse" };
//write your code here

var studentEmail=student.name+student.roll+"."+student.department+"@ph.ac.bd";

console.log(studentEmail)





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






