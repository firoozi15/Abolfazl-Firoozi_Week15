import styles from "./ErrorMessage.module.css"

function ErrorMessage({ error }) {
  return (
    <>
      {error && (
        <div className={styles.error_container}>
          <h2>{error}</h2>
        </div>
      )}
    </>
  );
}

export default ErrorMessage;
