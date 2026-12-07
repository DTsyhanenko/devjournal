import { Outlet } from 'react-router'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import styles from './MainLayout.module.css'

function MainLayout() {
  return (
    <>
      <Header />
      
      <main className={styles.main}>
        <Outlet />
      </main>

      <Footer />
    </>
  )
}

export default MainLayout