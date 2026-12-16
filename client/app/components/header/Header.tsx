'use client'
import { useContext, useEffect, useRef, useState } from 'react'
import './Header.scss'
import Link from 'next/link'
import { FaBarsStaggered } from 'react-icons/fa6'
import { AuthContext, baseUrl } from '@/app/utility'
import { usePathname, useRouter } from 'next/navigation'



const headerList = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/shop' },
  { name: 'About us', href: '/aboutus' },
  { name: 'Services', href: '/' },
  { name: 'Blog', href: '/' },
]


export default function Header() {

  const [open, setOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const { user } = useContext(AuthContext)
  const userMenuRef = useRef<HTMLDivElement>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setUserMenu(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])


  async function logOut() {
    (
      async () => {
        const response = await fetch(`${baseUrl}/auth/logout`, {
          method: 'POST',
          credentials: 'include'
        })
        if (!response.ok) {
          alert(`${response.status}: ${response.statusText}`)
        }
      }
    )()
  }

  const pathName = usePathname()
  const isPathName = pathName.startsWith('/admin')


  return (
    <header>
      <div className="container"> 
        <Link href='/' className='logo' style={{visibility: isPathName ? 'hidden' : 'visible'}}>
          <img src="/icons/logo.svg" alt="" />
        </Link>


        <nav className={open ? 'active' : ''}>
          <ul>
            {
              headerList.map((elem, index) => (
                <li key={index}><Link href={elem.href}>{elem.name}</Link></li>

              ))
            }
          </ul>
        </nav>

        <div className="item">
          <div className={open ? 'box active' : 'box'}>
            <div className="searchWrapper">
              <button onClick={() => {
                setSearchOpen(prev => !prev)
              }}><img src='/icons/search.svg' alt="" /></button>
              {
                searchOpen && (
                  <div className='search_box'>
                    <input type="text" className='search_input' placeholder='Search'/>
                    <button className='search_btn'><img src="/icons/search.svg" alt="" /></button>
                  </div>
                )
              }
            </div>


            <div className="userWrapper" ref={userMenuRef}>
              <button onClick={() => {
                setUserMenu(prev => !prev)
              }}><img src='/icons/user.svg' alt="" /></button>

              {
                userMenu && (
                  <div className="userMenu">

                    {user ?
                      <h3 className='welcome_user'>Welcome {user.username}!</h3>
                      :
                      <>
                        <h3>Welcome!</h3>
                        <p>Sign in to your account</p>
                      </>}

                    <div className="userActions">

                      {user ? (
                        <>
                          <Link href='/account' onClick={() => setUserMenu(false)}>
                            My Account
                          </Link>
                          <button onClick={() => {
                            logOut()
                            setUserMenu(false)
                          }}>
                            Log out
                          </button>
                        </>
                      ) : (
                        <>
                          <Link href='/login' onClick={() => setUserMenu(false)}>
                            Log In
                          </Link>

                          <Link href='/register' onClick={() => setUserMenu(false)}>
                            Register
                          </Link>
                        </>
                      )}

                    </div>

                  </div>
                )
              }
            </div>

            <Link href='/wishlist'><img src='/icons/heart.svg' alt="" /></Link>
            <Link href='/cart'><img src='/icons/handbag.svg' alt="" /></Link>
            {user?.role === 'ADMIN' && <button className='adm_btn' onClick={() => {
              router.push('/admin')
            }}>Admin Panel</button>}
          </div>

          <button className='bars' onClick={() => setOpen(prev => !prev)}><FaBarsStaggered /></button>
        </div>



      </div>
    </header>
  )
}



