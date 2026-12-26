function filterSupportedJsIfElseTopics(topics) {
  // write your code here
    let val=[];
    let returnar=[];
  for (let i=0;i<topics.length;i++)
  {
     val[i]=topics[i].trim().toLowerCase();
  }

  for (let i=0;i<val.length;i++){
   // console.log(val[i]);
    if (val[i]==="success"||val[i]==="client"||val[i]==="redirect")
    {
        returnar[i]=val[i];

    }
    else{

    }
  }

 

  
return [...new Set(returnar)];




}
filterSupportedJsIfElseTopics(["SUCCESS"," redirect ","SUCCESS"])
