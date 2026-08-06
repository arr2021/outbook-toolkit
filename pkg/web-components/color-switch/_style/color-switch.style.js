/* eslint-disable */
import { css } from 'lit';

export default css`:host{display:block;width:100%}*{box-sizing:border-box}ul,li{padding:0;margin:0;list-style:none}.items{display:flex}.item{aspect-ratio:1/1;width:2rem;display:block;margin-left:0.5rem}.item:first-child{margin-left:0}.item label{display:block;width:100%;height:100%}[type=radio],.item-name{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border-width:0}.item-color{display:block;width:100%;height:100%;background-color:var(--_item-color);color:oklch(100% 0 0deg);display:inline-block;border-radius:0.25rem;cursor:pointer}[type=radio]:checked+.item-color{border:2px solid light-dark(oklch(26.9% 0 0deg), oklch(92.2% 0 0deg))}`;
