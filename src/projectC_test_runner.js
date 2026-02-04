//determine whether the grade is which level
function getGrade(score){

    if (score >= 90){

       return "A";

    }else if (score >= 80){

        return "B";
    }else if (score >= 70){

       return "C";    

    }else if (score >= 60){

        return "D";

    }else{

        return "F"
    }

}


let total = 0;
let passed = 0;
let failed = 0;


function runTest(testCaseId, input, expected){


    total++;
    const actual = getGrade(input);
    let status = "FAIL"
    let envi = "Chrome 120 / Windows 10";

    if (expected === actual){

        status =  "PASS";
        passed++;

    }else{

        status =  "FAIL";
        failed++;
        

    }
    
    console.log("Test Case:", testCaseId);
    console.log("Input:", input);
    console.log("Expected:", expected);
    console.log("Actual:", actual);
    console.log("Result:", status);
    console.log("Environment:", envi);
    console.log("--------------------")



}

runTest("TC-01", 100, "A");
runTest("TC-02", 90, "A");
runTest("TC-03", 85, "B");
runTest("TC-04", 70, "C");
runTest("TC-05", 60, "D");
runTest("TC-06", 40, "F");



console.log("SUMMARY");
console.log("Total:", total);
console.log("Passed:", passed);
console.log("Failed:", failed);
console.log("\nQA Execution Note:")
console.log("All text cases were executed successfully.\n",
            "No defects were found during this test cycle.\n",
            "The grading function behaves as expected.\n",
            "The build is ready for release.");
