function test(dadad, callMewhenDone){
    console.log("Hi start the Testcase");
    callMewhenDone();
}

test("Verify the login page is working", async (page) =>{
    console.log("understand the logic behind this");
});

function garimaStory(item, callMeWhenStoreIsEmpty){
    console.log("Store is busy!")
    //....
    console.log("Store is empty!")
    callMeWhenStoreIsEmpty();
}

garimaStory("starting shoppping", ()=>{
     console.log("lets start shopping....")
});