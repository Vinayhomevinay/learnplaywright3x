function getJsIfElseKeywordMeaning(term) {
  // write your code here
  let val= term.trim().toLowerCase();
  if (val==="success")
  {
    return "2xx";
  }
  else if(val==="redirect")
  {
    return "3xx";
  }
   else if(val==="client")
  {
    return "4xx";
  }
  else{
    return "unknown";
  }
}

getJsIfElseKeywordMeaning("client")
