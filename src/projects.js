class Projects{
    #projects =[]; //array of all the projects
    constructor(){}

    createproject(name){
        this.#projects.push({name,tasks: []}) ;
        // console.log(this.#projects);
        // {taskname:'',description:'',priority:'',duetime:'',done:''}
    }
    getallprojects(){
        return this.#projects ; 
        // console.log(this.#projects);
    }
    getproject(i){
        return this.#projects[i];
    }
    dltproject(i){
        this.#projects.splice(i,1);
    }
    createtask(proji,taskname,description,date,completed,prio){
        this.#projects[proji].tasks.push({taskname,description,date,completed,prio}) ;
    }
    gettask(proji,taski){
        return this.#projects[proji].tasks;
    }
    isprojempty(proji){
        return this.#projects[proji].tasks.length ==0 ? true : false ;
    }
}
const Project =new Projects; ///create new one everytime load or store in persitance ;
Project.createproject('Shopping');
Project.createtask(0,"Get bread and snacks","Remember brown not white","Every Second Week",false,'HIGH');
Project.createproject('Gifts');
export {Project} ;