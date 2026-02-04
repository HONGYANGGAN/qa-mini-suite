//determine whether the age passed or failed 
function checkAccess(age){

    if (age >= 18){
          
        return "Allowed";
    }

        return "Not allowed";

        
}

let total = 0;
let passed = 0;
let failed = 0;


function runTest(testCaseId, age, expected){

       total++;

       const actual = checkAccess(age);
       let status = "FAIL";

       if ( actual === expected){

           status = "PASS";
           passed++;

       }else{

           status =  "FAIL";
           failed++;
       }

       console.log("Test Case:", testCaseId);
       console.log("Input:", age);
       console.log("Expected:", expected);
       console.log("Actual:", actual);
       console.log("Result:", status);
       console.log("----------------------")


}


runTest("TC-01", 18, "Allowed");
runTest("TC-02", 15, "Not allowed");
runTest("TC-03", 0, "Not allowed");
runTest("TC-04", 100, "Allowed");
runTest("TC-05", 19, "Allowed");
runTest("TC-06", 18, "Not allowed");



console.log("SUMMARY");
console.log("Total:", total);
console.log("Passed:", passed);
console.log("Failed:", failed);

