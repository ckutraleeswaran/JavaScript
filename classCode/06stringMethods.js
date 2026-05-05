
//String methods

function strSymbols(){

    let name = "kutraleeswaranC";               //some limitations
    let deptname = 'mechanical Engineering';    //some limitations
    let ownerOf = `RGB Groups`;                 //we can achieve, string (interpulation)

    //interpulation
    //${variable}`
            //string interpulate means we can call another variable inside the interpulate method
    let fullDetails = `${name} + ${deptname} + ${ownerOf}`;
        console.log("FullDetails : " + fullDetails);
            
}
strSymbols();

function methods(){
    let name = "    master kutraleeswaran   ";
    let findLength = name.length; 
        console.log("full length : " + findLength); 
        console.log(name.toUpperCase);
        console.log(name.toLocaleLowerCase);
        console.log(name.charAt(4));
        console.log(name.indexOf("l"));
        console.log(name.lastIndexOf("a"));
        console.log(name.includes("lee"));
        console.log(name.startsWith("kutra"));
        console.log(name.endsWith("eswaranC"));
        console.log(name.slice(4,8));
        console.log(name.slice(-8,-4));
        console.log(name.slice(-7));// why we give only -7 means print untill 0. caz if we put zero means this work from Positive (+)
 
        
        let replace = name.replace("master", "King");
            console.log("after replace master to king : " + replace);
        let split = name.split("a");
            console.log("after splitting name : " + split);
        let trim = name.trim();
            console.log("before removing front and back space : " + trim);
            console.log("after removing front and back space : " + trim);
        // let concat = name.concat();
}
methods();


    
        
        

