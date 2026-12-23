function isValidJsIfElseIdentifier(name) {
    // write your code here
    let val = name.trim();
    let len = val.length;
    let valis = false;
    const RESERVED_WORDS = new Set(["if", "else", "return", "true", "false", "null"]);
    if (len > 0) {
        valis = true;
    }
    else {
        valis = false;

    }

    if (RESERVED_WORDS.has(val)) {
        return false;
    }

    return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(val);


    console.log(valis);
    return valis;


}
isValidJsIfElseIdentifier("loginButton")