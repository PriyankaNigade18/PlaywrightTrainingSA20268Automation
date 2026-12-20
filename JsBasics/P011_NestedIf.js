
//Nested if use for dependant scenarios



let score=78;

if(score>=40)
{
    console.log("Pass!");
    if(score>=70 && score<=100)
    {
        console.log('A grade');
        
    }else{
        console.log('B grade');
        
    }
    
}else{
    console.log("Fail!");
    
}
