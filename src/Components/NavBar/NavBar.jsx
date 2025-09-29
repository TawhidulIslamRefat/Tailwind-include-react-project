import React, { useState } from 'react';
import Link from './link';
import { Menu, X } from 'lucide-react';

const navItems = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Blog", path: "/blog" },
  { id: 5, name: "Contact", path: "/contact" }
];


const NavBar = () => {
    const [open,setOpen] =useState(false);
    const links = navItems.map(navIteam => <Link key={navIteam.id} navIteam={navIteam}></Link>)
    return (
        <nav className='flex justify-between mx-20 py-3'>
           <span className='flex gap-3' onClick={() => setOpen(!open)}>
            {
                open ? <X className='md:hidden'></X> : <Menu className='md:hidden'></Menu> 
            }
             <ul className={`md:hidden absolute duration-1000
                ${
                 open ? 'top-10' : '-top-50'
                } bg-amber-200  p-3 rounded-[4px] space-y-1.5`}>
                {
                    links
                }
             </ul>
        <h3>My Project</h3>
           </span>
          <ul className='md:flex gap-10 hidden '>
            {
               links 
            }
          </ul>

          {/* <ul className='flex gap-10'>
            {
                navItems.map( navIteam =><li className='ml-5'> <a href="{navIteam.path}">{navIteam.name}</a> </li>)
            }
          </ul> */}


          <button>Sign In</button>


          {/*   <ul className='flex '>
                <li className='ml-5'> <a href="/"> Home</a> </li>
                <li className='ml-5'> <a href="/about">About</a> </li>
                <li className='ml-5'> <a href="/blog">Blog</a> </li>
            </ul> */}
        </nav>
    );
};

export default NavBar;