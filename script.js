const name=document.getElementById("name");
const mark=document.getElementById("mark");
const button=document.getElementById("submit");
const results_area=document.getElementById("results_area");
const studentList=document.getElementById("studentList");

button.addEventListener("click",grade);

function grade(){
    const stud_name=name.value;
    const stud_mark=parseInt(mark.value);

    if(stud_mark<0 || stud_mark>100){
        results_area.textContent="Mark must be between 0 and 100,re enter"
        results_area.className="";
        return;
    }
   if(stud_name==""){
    results_area.textContent="Name cannot be empty ,enter your name";
    results_area.className="";
    return;
   }
   let grade;
   let results;

   if(stud_mark>=0 && stud_mark<50){
    results="FAIL";
    grade="Fail";
   }
   else if(stud_mark>49 && stud_mark<65){
    results="PASS";
    grade="Pass";
   }
   else if(stud_mark>64 && stud_mark<80){
    results="PASS";
    grade="Merit";
   }
else{
    results="PASS";
    grade="Distinction";
} 
results_area.innerHTML=stud_name+ " Results: " +results +" Grade:  "+  grade ;

if(results =="PASS"){
    results_area.className="pass";
}
else{
    results_area.className="fail";
}

const student_list=document.createElement("li");
student_list.textContent="Student Name: " +stud_name +" Mark obtained:  " +stud_mark+ " results:   " +results +" grade:  " +grade;

student_list.className=results.toLowerCase();

studentList.appendChild(student_list);

name.value="";
mark.value="";



}