function normalizeJsIfElseLabel(label) {
  // write your code here
    let val= label.trim().toLowerCase();
    val="js-ifelse-"+val;
    val=val.replace(/[^a-z0-9]+/g, "-");
    
   val= val.replace(/^-+|-+$/g, "");
   return val;

  
}

normalizeJsIfElseLabel("User Profile: Edit!")