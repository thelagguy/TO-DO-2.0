class Projects{
    #projects =[]; //array of all the projects
    constructor(){}

    createproject(name){
        this.#projects.push({name,tasks: [{taskname:'',description:'',priority:'',duetime:'',done:''}]}) ;
        // console.log(this.#projects);
    }
    getallprojects(){
        return this.#projects ; 
        // console.log(this.#projects);
    }
 
   
}
const Project =new Projects; ///create new one everytime load or store in persitance ;

export {Project} ;