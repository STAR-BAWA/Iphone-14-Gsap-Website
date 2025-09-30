import React from 'react'
import Logo from '../assets/images/logo.svg';
import Search from '../assets/images/search.svg'
import Store from '../assets/images/store.svg'
function Navbar() {
    return (
        <nav className='nav-wrapper'>
            <div className='nav-content'>
                <ul className='list-styled'>
                    <li>
                        <img src={Logo} alt="apple logo " />
                    </li>
                    <li>
                        <a className="link-styled">Store</a>
                    </li>
                    <li>
                        <a className="link-styled">Mac</a>
                    </li>
                    <li>
                        <a className="link-styled">ipad</a>
                    </li>
                    <li>
                        <a className="link-styled">iphone</a>
                    </li>
                    <li>
                        <a className="link-styled">watch</a>
                    </li>
                    <li>
                        <a className="link-styled">air-pods</a>
                    </li>
                    <li>
                        <a className="link-styled">TV-home</a>
                    </li>
                    <li>
                        <a className="link-styled">Entertainment</a>
                    </li>
                    <li>
                        <a className="link-styled">accesories</a>
                    </li>
                    <li>
                        <a className='link-styled'>
                            support
                        </a>
                    </li>
                    <li>
                        <img src={Search} />
                    </li>
                    <li>
                        <img src={Store} />
                    </li>
                </ul>
            </div>

        </nav>
    )
}

export default Navbar