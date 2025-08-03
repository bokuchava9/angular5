import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Component } from '@angular/core';
import { Parent } from './parent/parent';
import { Parentchild } from './parentchild/parentchild';
import { NotFound } from './not-found/not-found';
import { Contact } from './contact/contact';
import { LogIn } from './log-in/log-in';
import { Cart } from './cart/cart';
import { Add } from './add/add';

export const routes: Routes = [
{path:'cart', component:Cart,
children:[
    {path:"add", component:Add},
]
},
{path:"log-in", component:LogIn},
{path:"contact", component:Contact},

   { path:'', component:Home
},
{
    path:'about', component:About 
},



    {
        path:'**', component:NotFound
    }

]
