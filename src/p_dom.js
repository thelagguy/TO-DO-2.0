import { Project } from "./projects.js";

const p_add =document.querySelector('.projects_add') ;
const p_dialog =document.querySelector('.projects_dialog'); //// dialog for add projects
const p_i_name =document.querySelector('#p_i_name') ;   ////input for project name
const p_f_add =document.querySelector('.p_f_add'); ///dlg add button inside
const p_close =document.querySelector('.p_close') ;
const projects_list =document.querySelector('.projects_list') ;

const open_dialog =p_add.addEventListener('click',(e)=>{
    p_dialog.showModal();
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
    temp.className =proj[p].name ;

    const tempname =document.createElement('h1') ;
    tempname.className =temp.className + ' Label';
    tempname.textContent =temp.className ;

    temp.appendChild(tempname);
    projects_list.appendChild(temp)  ;
  


    }
}

// displayprojects();