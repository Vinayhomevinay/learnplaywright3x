function isValidJsSwitchIdentifier(name) {
  const RESERVED_WORDS = new Set(["case", "default", "return", "break", "continue", "switch"]);

  switch (typeof name) {
    case "string":
      break;
    default:
      return false;
  }

  const val = name.trim();

  if (val === "") {
    return false;
  }

  if (RESERVED_WORDS.has(val)) {
    return false;
  }

  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(val);
}

console.log(isValidJsSwitchIdentifier("switch"));    // false
console.log(isValidJsSwitchIdentifier("userName"));  // true
console.log(isValidJsSwitchIdentifier("  price  ")); // true (trimmed)
console.log(isValidJsSwitchIdentifier("2fast"));     // false
console.log(isValidJsSwitchIdentifier("   "));       // false
console.log(isValidJsSwitchIdentifier(42));          // false