import "./Hero.css";

function Hero({ scrollToSearch })  {
  return (
    <section className="hero">

      <h1 className="hero-title">
        Weather Around The World
      </h1>

      <p className="hero-text">
        Get real-time weather updates for any city in seconds.
      </p>
<button
  className="hero-btn"
  onClick={scrollToSearch}
>
  Get Started
</button>

    </section>
  );
}

export default Hero;