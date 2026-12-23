function countPassingJsIfElseChecks(results) {
  // write your code here
  let val=[];
    let count=0;
  for (let i=0;i<results.length;i++)
  {
     val[i]=results[i].trim().toLowerCase();
     if (val[i].includes("pass"))
     {
        count=count+1;
     }
  }

return count;

}

countPassingJsIfElseChecks(["one-fail","two-skip"])
