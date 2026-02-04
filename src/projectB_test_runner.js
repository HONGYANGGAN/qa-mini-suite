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

    if (expected === actual){

        status =  "PASS";
        passed++;

    }else{

        status =  "FAIL";
        failed++;
        

    }
    
    console.log("Tese Case:", testCaseId);
    console.log("Expected:", expected);
    console.log("Input:", input);
    console.log("Result:", status);
    console.log("--------------------")



}

runTest("TC-01", 95, "A");
runTest("TC-02", 90, "A");
runTest("TC-03", 89, "B");
runTest("TC-04", 80, "B");
runTest("TC-05", 70, "C");
runTest("TC-06", 60, "D");
runTest("TC-07", 59, "F");
runTest("TC-08", 100, "A");



console.log("SUMMARY");
console.log("Total:", total);
console.log("Passed:", passed);
console.log("Failed:", failed);
