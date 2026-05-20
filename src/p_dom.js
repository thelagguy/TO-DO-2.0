import { Project } from "./projects.js";

const p_add =document.querySelector('.projects_add') ;
const p_dialog =document.querySelector('.projects_dialog'); //// dialog for add projects
const p_i_name =document.querySelector('#p_i_name') ;   ////input for project name
const p_f_add =document.querySelector('.p_f_add'); ///dlg add button inside
const p_close =document.querySelector('.p_close') ;
const projects_list =document.querySelector('.projects_list') ;
const task_list=document.querySelector('.tasks_list');

const p_f_dlt_select =document.querySelector('.p_f_dlt_select');
const p_f_dlt =document.querySelector('.p_f_dlt') ;

const open_dialog =p_add.addEventListener('click',(e)=>{
    p_dialog.showModal();
    addprojtodelete() ;
});

const send_dialog =p_dialog.addEventListener('submit',(e)=>{
    e.preventDefault();
    /////call function to send proj
    Project.createproject(p_i_name.value);
    p_dialog.close();
    displayprojects();
    
});

const p_close_event =p_close.addEventListener('click',(e)=>{
    p_dialog.close();
});

function displayprojects(){

    projects_list.innerHTML ='';
    const proj =Project.getallprojects();
    
   
    for (let p =0;p<proj.length ;p++){
    const temp =document.createElement('div');


    const tempname =document.createElement('h1') ;
    tempname.className =p;
    tempname.textContent =proj[p].name ;
    
    // const dltprjbtn =document.createElement('button') ;
    // dltprjbtn.textContent ='Delete' ;
    // dltprjbtn.className =`dlt${p}`;

    if (p%2 ==0){
        // temp.appendChild(dltprjbtn) ;
        temp.appendChild(tempname);
    } else {
        temp.appendChild(tempname);         //even or odd just for UI
        //   temp.appendChild(dltprjbtn) ;
    }
  
    projects_list.appendChild(temp)  ;

    }
}
displayprojects();
displaytasks(0);
projects_list.firstChild.setAttribute('style',`background:none; background-color:var(--clr-o); box-shadow: none; `);

projects_list.addEventListener('click',(e)=>{
     if (Project.getproject(e.target.className) !=undefined){
        let temp =e.target ;
        projects_list.childNodes.forEach(o=>{
            o.setAttribute('style','');
        });
         temp.parentElement.setAttribute('style',`background:none; background-color:var(--clr-o); box-shadow: none; `);
            displaytasks(temp.className);
      
        // alert(Project.getproject(e.target.className));
       
    }
        
      

    
}) ;


function addprojtodelete(){
        p_f_dlt_select.innerHTML ='';
     for (let p =0;p<Project.getallprojects().length ;p++){

         const projoption =document.createElement('option');
        projoption.value =p;
        projoption.textContent =Project.getproject(p).name;
        p_f_dlt_select.appendChild(projoption) ;
     };
   
} ;


p_f_dlt.addEventListener('click', (e)=>{
    e.preventDefault();
    
    if (confirm(`are you sure you want to delete this project?`) ==true){
    Project.dltproject(p_f_dlt_select.value) ;
    p_dialog.close();
    displayprojects();
    }
   
  
}) ;

function displaytasks(proj){
    task_list.innerHTML ='';    
    if (Project.isprojempty(proj) !=true){
        const task=Project.gettask(proj,0);
        
        for (let i=0;i<task.length;i++){
            const temp= document.createElement('div');

            const check= document.createElement('input'); 
            check.type ='checkbox';
            
            const name =document.createElement('h2');
            name.textContent =task[i].taskname;

            const des =document.createElement('textarea');
            des.value =task[i].description;

            const date =document.createElement('h2') ;
            date.textContent =task[i].date;
            
            switch (task[i].prio) {
                case 'HIGH':
                    temp.setAttribute('style','border:solid 1px red;') ;
                    break;
                case 'MEDIUM':
                temp.setAttribute('style','border:solid 1px yellow;') ;
                break ;
                
                case 'LOW':
                temp.setAttribute('style','border:solid 1px green;') ;
                break;
            }


            task_list.appendChild(temp);
             temp.appendChild(check);
             temp.appendChild(name);
             temp.appendChild(des);
             temp.appendChild(date);
        }
      
    }
}