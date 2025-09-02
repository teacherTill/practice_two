import styles from '../styles/Header.module.css'

const Header = ({ theme, setTheme }) => {
  return (
    <div className={theme ? styles.darkHead : styles.lightHead}>
      <h1>Theme Switcher: </h1>
      <button
        className={styles.themeSwitcher}
        onClick={() => setTheme(theme ? false : true)}
      >
        Switch Theme
      </button>
    </div>
  )
}

export default Header
