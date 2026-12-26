function summarizeJsIfElseResults(results) {
  // ADD YOUR CODE HERE
    let val=[];
    let passcount=0;
    let failcount=0;
    let skipcount=0;
    const summary = { total: 0, passed: 0, failed: 0, skipped: 0 };
  for (let i=0;i<results.length;i++)
  {
     val[i]=results[i].trim().toLowerCase();
     summary.total++;
     if (val[i].includes("pass"))
     {
        summary.passed++;
     }
     else
      if (val[i].includes("fail"))
     {
        summary.failed++;
     }  
     else
      if (val[i].includes("skip"))
     {
        summary.skipped++;
     }  
  }


return summary;

}

summarizeJsIfElseResults(["login-pass","api-fail","profile-skip"])