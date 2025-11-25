import styles from './page.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Home Page</h1>
        <form className={styles.form} onSubmit={(e) => {
          e.preventDefault();
          alert('Form submitted!');
        }}>
          <input 
            className={styles.input}
            type="text" 
            name="name" 
            placeholder="Name" 
            required
          />
          <input 
            className={styles.input}
            type="email" 
            name="email" 
            placeholder="Email" 
            required
          />
          <textarea 
            className={styles.textarea}
            name="message" 
            placeholder="Message"
            required
          ></textarea>
          <button className={styles.button} type="submit">
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}
