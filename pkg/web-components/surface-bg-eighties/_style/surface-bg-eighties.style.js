/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  --_glow-color: #d44;
  --_ground-border-color: #bf578c;
  --_line-animation-duration: 0.35s;
  --_sun-display: block;
  --_color: #a3c;
}
:host .surface-bg-eighties--shutdown {
  --_ground-border-color: #000;
  --_line-animation-duration: 5s;
  --_sun-display: none;
  --_color: #223e88;
}

:host {
  display: block;
  position: absolute;
  top: 0;
  left: 0;
}

:host,
.surface-bg-eighties {
  height: 100%;
  width: 100%;
}

.surface-bg-eighties__inner {
  position: relative;
  overflow: hidden;
  height: 100%;
  color: var(--_color);
  background-color: #000;
}

.surface-bg-eighties__sky {
  position: absolute;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  top: 0;
  width: 100%;
  height: 55%;
  background: linear-gradient(#214 75%, #249);
}

.surface-bg-eighties__sun-wrap {
  position: relative;
  width: 40%;
  margin-bottom: -15%;
  display: var(--_sun-display);
}

.surface-bg-eighties__sun {
  padding-top: 100%;
  border-radius: 50%;
  background-image: linear-gradient(#fcdf11, #ff623f, #fe2085 50%);
  box-shadow: 0 0 160px 80px var(--_glow-color);
  animation: 2s ease infinite alternate sun-glow-anim;
}

@keyframes sun-glow-anim {
  from {
    box-shadow: 0 0 160px 80px var(--_glow-color);
  }
  to {
    box-shadow: 0 0 200px 95px var(--_glow-color);
  }
}
.surface-bg-eighties__stars {
  position: absolute;
  width: 100%;
  height: 100%;
}

.surface-bg-eighties__star {
  position: absolute;
  border-radius: 50%;
  width: 2px;
  height: 2px;
  background-color: #fff;
}

.surface-bg-eighties__mountains {
  position: absolute;
  width: 100%;
  height: 30%;
}

.surface-bg-eighties__mountain {
  position: absolute;
  width: 30%;
  height: 100%;
  background-image: linear-gradient(#000 70%, #111 85%, rgba(255, 255, 255, 0.0666666667));
}

.surface-bg-eighties__mountain--left {
  left: 0;
  clip-path: polygon(0% 100%, 0% 55%, 5% 60%, 10% 55%, 20% 50%, 25% 42%, 30% 38%, 33% 35%, 40% 45%, 50% 50%, 60% 70%, 70% 85%, 75% 82%, 80% 91%, 85% 90%, 90% 95%, 95% 98%, 100% 100%);
}

.surface-bg-eighties__mountain--right {
  right: 0;
  clip-path: polygon(0% 100%, 5% 95%, 10% 85%, 15% 87%, 20% 80%, 25% 78%, 30% 65%, 40% 70%, 50% 57%, 60% 53%, 67% 68%, 70% 70%, 75% 66%, 80% 55%, 90% 50%, 95% 60%, 100% 57%, 100% 100%);
}

.surface-bg-eighties__city-wrap {
  position: absolute;
  width: 50%;
  margin-left: -1%;
}

.surface-bg-eighties__city {
  padding-top: 20%;
}

.surface-bg-eighties__building {
  position: absolute;
  width: 5%;
  height: 100%;
  bottom: 0;
  border-radius: 4px 4px 0 0;
  background-image: linear-gradient(0deg, rgba(17, 17, 34, 0), #112 30px, #000);
}

.surface-bg-eighties__building:nth-child(odd) {
  background-image: linear-gradient(0deg, rgba(24, 24, 42, 0), #223 30px, #000);
}

.surface-bg-eighties__building--antenna::after {
  content: "";
  position: absolute;
  left: 50%;
  margin-left: calc(-1px - 5%);
  bottom: 100%;
  width: 10%;
  min-width: 2px;
  height: 33%;
  background-color: #000;
}

.surface-bg-eighties__ground {
  position: absolute;
  overflow: hidden;
  width: 100%;
  height: 45%;
  bottom: 0;
  border-top-width: 2px;
  border-top-style: solid;
  border-top-color: var(--_ground-border-color);
  background-color: #000;
}

.surface-bg-eighties__ground-shadow {
  position: absolute;
  top: 0;
  width: 100%;
  height: 100%;
  background-image: linear-gradient(#000 0%, transparent);
}

.surface-bg-eighties__lines-wrap {
  height: 100%;
  perspective: 1000px;
  perspective-origin: center top;
}

.surface-bg-eighties__lines {
  position: absolute;
  width: 100%;
  height: 100%;
  transform-origin: top center;
  animation: var(--_line-animation-duration) linear infinite lines-anim;
}

@keyframes lines-anim {
  from {
    transform: rotateX(84deg) translateY(0);
  }
  to {
    transform: rotateX(84deg) translateY(100px);
  }
}
.surface-bg-eighties__lines--horizontal,
.surface-bg-eighties__lines--vertical {
  position: absolute;
  left: -400%;
  width: 900%;
  height: 500%;
}

.surface-bg-eighties__lines--vertical {
  display: flex;
  justify-content: center;
}

.surface-bg-eighties__line--horizontal,
.surface-bg-eighties__line--vertical {
  width: 100%;
  height: 100%;
  background-color: currentColor;
}

.surface-bg-eighties__line--horizontal {
  height: 3px;
}

.surface-bg-eighties__line--vertical {
  width: 3px;
}

.surface-bg-eighties__line--horizontal + .surface-bg-eighties__line--horizontal {
  margin-top: 98px;
}

.surface-bg-eighties__line--vertical + .surface-bg-eighties__line--vertical {
  margin-left: 48px;
}`;
