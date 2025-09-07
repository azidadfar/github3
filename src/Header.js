import "./Header.css"
import logo from "../src/image/logo.png"
function Header(){
    return(
        <div>
           <header className='header-site'>

               <div className='header-img'>
                   <img src={logo}/>
               </div>

               <nav className='header-nav'>
                   <ul>
                       <li>Home</li>
                       <li>About</li>
                       <li>Destination</li>
                       <li>Blog</li>
                       <li>Cantact</li>
                   </ul>
               </nav>

               <div className='svg-header'>
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" className="size-6">
                       <path stroke-linecap="round" stroke-linejoin="round"
                             d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/>
                   </svg>

               </div>

           </header>

        </div>

    )
}

export default Header;

