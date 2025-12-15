<template>
  <header class="header">
    <div class="header-logo">
      <a href="https://peraichi.com/" target="_blank"><img src="@/assets/logo.svg" alt="Peraichi"></a>
    </div>
  </header>
</template>
<style lang="scss" scoped>
.header {
  text-align: center;
  margin-bottom: 50px;

  a {
    margin: 0 auto;
    position: relative;
    text-align: center;
    display: inline-block;
    overflow: hidden;
    width: 300px;

    &:before {
      content: "";
      position: absolute;
      top: 0;
      left: -75%;
      z-index: 2;
      display: block;
      width: 50%;
      height: 100%;
      background: -webkit-linear-gradient(
          left,
          rgba(255, 255, 255, 0) 0%,
          rgba(255, 255, 255, 0.3) 100%
      );
      background: linear-gradient(
          to right,
          rgba(255, 255, 255, 0) 0%,
          rgba(255, 255, 255, 0.3) 100%
      );
      -webkit-transform: skewX(-25deg);
      transform: skewX(-25deg);
      pointer-events: none;
      -webkit-animation: shine 1s linear infinite;
      animation: shine 1s linear infinite;
    }
  }
  @media (max-width: 640px) {
      a {
        width: 200px;
      }
    }
}

/* Animation */
@-webkit-keyframes shine {
  0% {
    left: -75%;
  }
  100% {
    left: 125%;
  }
}

@keyframes shine {
  0% {
    left: -75%;
  }
  100% {
    left: 125%;
  }
}
</style>