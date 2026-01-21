console.log("my coding is best");

const fs =require('fs');
fs.writeFile('myfile.txt','my name is Parag',(err) =>{
    if(err) console.log("err");
else{
        console.log('file created successfully');
}  
});
 