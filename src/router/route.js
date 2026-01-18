import {createRouter , createWebHistory} from 'vue-router'

import Home from '../pages/Home.vue'
import Project from "../pages/Project.vue";
import Expreince from "../pages/Expreince.vue";
import StartProject from "../pages/StartProject.vue";
import MyStack from "../pages/MyStack.vue";

const routes = [
    {
        path: '/',
        component: Home
    },
    {
        path: '/projects',
        component: Project
    },
    {
        path: '/exprience',
        component: Expreince
    },
    {
        path: '/start',
        component: StartProject
    },
    {
        path: '/myStack',
        component: MyStack
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})
export default router