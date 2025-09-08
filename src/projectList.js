import { Project } from "./project";

export class ProjectList {
    constructor(projects = []){
        this.projects = projects
        
        if (this.projects.length === 0){
            const defaultProject = new Project(null, 'Inbox', [])
            this.projects.push(defaultProject);
        }
    }

    addProject(name){
        const project = new Project(null, name, [])
        this.projects.push(project)
        return project
    }

    removeProject(projectId){
        const index = this.projects.findIndex(project => projectId === project.id)
        if (index !== -1) {
            this.projects.splice(index, 1);
            return true
        } 
        return false
    }

    findProject(projectId){
        return this.projects.find(project => projectId === project.id)
    }

    getAllProjects(){
        return this.projects
    }
}