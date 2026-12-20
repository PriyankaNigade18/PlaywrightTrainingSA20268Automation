/*
If-else: to validate true and false status/result
*/

//Test for POST request status code 201

let statusCode=301;

if(statusCode === 201)
{
    console.log("Successful response code for POST call!");
    
}
else
{
    console.log("POST call is failed!");
    
}

console.log("-------------");
//All successfull status code 200 - 299

let responseCode=404;

if(responseCode>=200 && responseCode<=299)
{
    console.log("Successfull Status code!");
    
}
else
{
    console.log("Unsuccssfull Status code!");
    
}