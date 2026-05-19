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
    
}
const Project =new Projects; ///create new one everytime load or store in persitance ;
// Project.createproject('Default');
export {Project} ;