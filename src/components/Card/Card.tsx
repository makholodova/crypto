import styles from './style.module.css'

const Card = ({balance, setBalance}) => {

  const handleClick = (prev) => {
    setBalance(prev => prev + 1000)
  }
  return (
    <article className={styles.card}>
      <div className={styles.cardBlock}>
        <p>CRYPTO FINANCE</p>
        <button onMouseEnter={()=>{console.log('--enter')}} onClick={handleClick}>Add money</button>
      </div>
      <div className={styles.cardBlock}>
        <p>MARINA KHOLODOVA</p>
        <p>{balance} $</p>
      </div>
    </article>)
}
export default Card