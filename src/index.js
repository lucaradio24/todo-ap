import "./styles.css"

import { TodoItem } from "./task.js"
import { Project } from "./project.js"
import { ProjectList } from "./projectList.js"

const projectList = new ProjectList()
const defaultProject = projectList.projects[0]

defaultProject.addItem(
  "Completare il progetto",
  "Finire l'applicazione Todo per The Odin Project",
  new Date("2025-09-25"),
  "high"
);

console.log("Progetti:", projectList.projects);
