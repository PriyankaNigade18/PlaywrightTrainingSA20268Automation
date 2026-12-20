/*
-Switch case use to validate multiple conditions
-Performance wise switch case is better than ladderif/nestedif

break
===========
- break is applicable for switch and loop
- break will exit control from switch scope/loop scope

Syntax:
=======
switch (key) {
    case value:
        
        break;

    default:
        break;
}


*/

//traffic signal

let color="yellow";

switch (color) {
    case 'green':
        console.log("GO");
         break;

    case 'yellow':
        console.log("READY1");
           break;

    case 'red':
        console.log("STOP");
        break;

    default:
        console.log("Color Error!");
        
}

console.log("--------------");

//Browser validation

//Key === value
let browserName="EDGE".toLowerCase();

switch (browserName) {
    case "chromium":case "chrome":case "edge":
        console.log("Test case is executing on Chromium browser");
        break;

    case "webkit":case "WEBKIT":
        console.log("Test case is executing on webkit");
        break;
        
    case "firefox":
        console.log("Test case is executing on firefox");
        break; 

    default:
        console.log("Wrong Browser!");
        
        break;
}