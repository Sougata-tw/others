import {NavLink} from 'react-router'
function Header() {
    return ( 
        <div className='fixed top-0 left-0 w-full bg-gray-500 p-4 text-white'>
            <nav className='flex capitalize'>
                <div className="w-1/4">
                    <NavLink to='/' className={({isActive})=>isActive?'text-red-300':''}>
                        Logo
                    </NavLink>
                </div>
                <div className='w-2/4 flex gap-2' >
                    <div className='p-1'>
                        <NavLink to='/ref' className={({isActive})=>isActive?'text-red-300':''}>
                            useRef
                        </NavLink>
                    </div>

                    <div className='p-1'>
                        <NavLink to='/effect' className={({isActive})=>isActive?'text-red-300':''}>
                            useEffect
                        </NavLink>
                    </div>

                    <div className='p-1'>
                        <NavLink to='/callback' className={({isActive})=>isActive?'text-red-300':''}>
                            useCallback
                        </NavLink>
                    </div>

                    <div className='p-1'>
                        <NavLink to='/memo' className={({isActive})=>isActive?'text-red-300':''}>
                            useMemo
                        </NavLink>
                    </div>

                </div>
                <div className='w-1/4 text-center'>
                    User
                </div>
            </nav>
        </div>
     );
}

export default Header;