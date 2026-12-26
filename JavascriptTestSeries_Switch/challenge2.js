function isValidJsSwitchIdentifier(name) {
  // write your code here
  const RESERVED_WORDS = new Set(["case", "default", "return", "break", "continue", "switch"]);
  let val = name.trim();
  let len = val.length;
  let valis = false;

  switch (len) {
    case len > 0:
      valis = true;
      break;
    case len = 0:
      valis = false;
      break;
    case RESERVED_WORDS.has(val):
      valis = false;
      break;

  }

  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(val);
  return valis;


}

isValidJsSwitchIdentifier("switch");
