function buildJsIfElseRunLabel(suiteName, environment, buildNumber) {
  // write your code here
 let returnval="";
 suiteName=suiteName.trim();
 environment=environment.toLowerCase();
 returnval=suiteName+" | "+environment+" | "+"build-"+buildNumber;
 
 
 return returnval;
}

buildJsIfElseRunLabel("Regression", "PROD", 7)