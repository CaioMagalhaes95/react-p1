import styles from './page.module.css'

export default function Home() {

    async function handleSubmit(event) {
        try {
            const data = await fetch('api/sumbit', {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json',
                },
                body: JSON.stringify({
                    name: event.target.name.value,
                    email: event.target.email.value,
                    message: event.target.message.value,
                }),
            });
            const result = await data.json();
            console.log('Form submitted successfully:', result);
        } catch (error) {
            console.error('Error submitting form:', error)
                }
            }

        

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Home Page</h1>
        <form className={styles.form} onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(e);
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
