function classifyJsSwitchScore(score) {
  // write your code here
  let val = score;
  switch (true) {
    case val >= 90:
      return "EXCELLENT";
    case val >= 75:
      return "GOOD";
    case val >= 50:
      return "NEEDS_PRACTICE";
    case val < 50:
        console.log("Rebist")
      return "REVIST";

  }

}

classifyJsSwitchScore(45)
