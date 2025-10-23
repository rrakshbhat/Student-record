/*connecting html elements to javascript*/
const sform=document.getElementById("studentsform");
const slist=document.getElementById("student-list");
const ediv=document.getElementById("error");
//array for storing students details
const studentarray=[];
//add event listner to read data from the form after clicking submit button
sform.addEventListener('submit',function(event){
    event.preventDefault();
    //reading values from form
    const sid=document.getElementById("Id").value;
    const sname=document.getElementById("Name").value;
    const sage=document.getElementById("Age").value;
    try{
        addstudent(sid,sname,sage);
        displaystudent();
        ediv.textContent='';
    }catch(error){
        ediv.textContent=error.message;
    }
    sform.reset();
})
function addstudent(sid,sname,sage){
    if(!sid||!sname||!sage){
        throw new Error("All fields are required");
    }
    if(isNaN(sage)||sage<=0){
        throw new Error("Age must be positive number"); 
    }
    const studentexists=studentarray.some(Studentobject=>Studentobject.sid===sid);
    if(studentexists){
        throw new Error("Student id already exist");
    }
    const Studentobject={
        sid,
        sname,
        sage:(parseInt(sage,10))
    }
    studentarray.push(Studentobject);
}

function displaystudent(){
    slist.innerHTML="";
    studentarray.forEach((Studentobject)=>{
        const li=document.createElement("li");
        li.textContent=`ID:${Studentobject.sid},Name:${Studentobject.sname},Age:${Studentobject.sage}`;
        slist.appendChild(li);
    
    });
}
