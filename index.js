
var ans=["An API, or Application Programming Interface, acts as \
        a messenger that allows different software systems to\
        communicate with each other. ",
        
        "Four main types of APIs exist: public, partner, internal, \
        and composite. In addition, three different types of API \
        protocols determine API operation and data sharing",
        
        "APIs are mechanisms that enable two software components to \
        communicate with each other using a set of definitions and protocols\
        . For example, the weather bureau's software system contains daily weather data",
        
        "An API (Application Programming Interface) functions as a communication layer\
        between two software applications. It defines a set of rules and protocols that\
        allow applications to interact with each other",
        
        "API's vs SQL statements are two popular methods for interacting with databases. \
        An API (Application Programming Interface) is a set of tools and protocols that \
        allows different software applications to communicate with each other"

]
function displaydata(event){
        var ids=event.currentTarget.id;
        // console.log(ids)
        // console.log(ans.length)
        // for(var i=0;i<ans.length;i++){
        //         if(ids==i){
        //         }
        // }
        document.getElementById(`a${ids}`).innerHTML=`<div class="anim"><p>${ans[ids-1]}</p><button class="btn btn-dark" id=${ids} onclick="remove(event)">X</button></div>`;
}

function remove(event){
        var del=event.currentTarget.id;
        // console.log(del)
        document.getElementById(`a${del}`).innerHTML="";
}