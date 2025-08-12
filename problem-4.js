/** Problem 04 - (Delete / Store) */
var fileName= ".pdf"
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