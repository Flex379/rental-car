import css from "./Loader.module.css";

export default function Loader() {
  return (
    <div className={css.overlay}>
      <div className={css.modal}>
        <div className={css.spinner}></div>

        <h2 className={css.title}>Loading cars...</h2>

        <p className={css.description}>
          Please wait while we fetch the best
          <br />
          cars for you
        </p>
      </div>
    </div>
  );
}
