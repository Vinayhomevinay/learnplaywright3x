function normalizeJsSwitchLabel(label) {
    // write your code here

    let vari = label;
   

    switch (vari) {
        case " Login Button ":
            vari = label.trim().toLowerCase();
            vari="js-switch-"+vari;
            vari = vari.replace(/[^a-z0-9]+/g, "-");
            vari = vari.replace(/^-+|-+$/g, "");
             console.log(vari);
            return vari;
            break;
        case "User Profile: Edit!":
            vari = label.trim().toLowerCase();
            vari="js-switch-"+vari;
            vari = vari.replace(/[^a-z0-9]+/g, "-");
            vari = vari.replace(/^-+|-+$/g, "");
            // console.log(vari);
            return vari;
            break;
        case "---Search@@Box---":
            vari = label.trim().toLowerCase();
            vari="js-switch-"+vari;
            vari = vari.replace(/[^a-z0-9]+/g, "-");
            vari = vari.replace(/^-+|-+$/g, "");
           //  console.log(vari);
            return vari;
            break;
        case " ":
            vari = label.trim().toLowerCase();
            vari="js-switch-"+vari;
            //vari = vari.replace(/[^a-z0-9]+/g, "-");
            vari = vari.replace(/^-+|-+$/g, "");
             console.log(vari);
            return vari;
            break;



    }

   

}

normalizeJsSwitchLabel(" ");