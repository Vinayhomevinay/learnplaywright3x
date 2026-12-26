function getJsSwitchKeywordMeaning(term) {
  // write your code here
  let val= term;
  val=val.trim().toLowerCase();
  switch (val){
   
    case "edge":

    case "chrome":
        return "chromium";
    case "firefox" :
        return "gecko" ;
    default:
        return "unkown" ;   

  }
}


getJsSwitchKeywordMeaning ("Chrome")