declare module 'gsap' {
  export interface TweenVars {
    [key: string]: any;
  }

  export interface TimelineVars {
    [key: string]: any;
  }

  export interface ScrollTriggerVars {
    trigger?: Element | string | null;
    start?: string;
    end?: string;
    pin?: boolean;
    scrub?: boolean | number;
    markers?: boolean;
    onEnter?: () => void;
    onLeave?: () => void;
    onEnterBack?: () => void;
    onLeaveBack?: () => void;
    [key: string]: any;
  }

  export class Tween {
    pause(): this;
    resume(): this;
    kill(): this;
  }

  export class Timeline {
    fromTo(target: any, fromVars: TweenVars, toVars: TweenVars, position?: string | number): this;
    to(target: any, vars: TweenVars, position?: string | number): this;
    from(target: any, vars: TweenVars, position?: string | number): this;
    pause(): this;
    resume(): this;
    kill(): this;
  }

  export function timeline(vars?: TimelineVars): Timeline;
  export function to(target: any, vars: TweenVars): Tween;
  export function from(target: any, vars: TweenVars): Tween;
  export function fromTo(target: any, fromVars: TweenVars, toVars: TweenVars): Tween;
  export function set(target: any, vars: TweenVars): void;

  export const globalTimeline: {
    timeScale(scale: number): void;
  };

  export function registerPlugin(...plugins: any[]): void;

  export class ScrollTrigger {
    static create(vars: ScrollTriggerVars): ScrollTrigger;
    static getAll(): ScrollTrigger[];
    static maxScroll(target?: Window | Element): number;
    kill(): void;
    disable(): void;
    enable(): void;
    readonly start: number;
    readonly end: number | undefined;
    readonly vars: ScrollTriggerVars;
  }
}

declare module 'gsap/ScrollTrigger' {
  export class ScrollTrigger {
    static create(vars: any): ScrollTrigger;
    static getAll(): ScrollTrigger[];
    static maxScroll(target?: Window | Element): number;
    kill(): void;
    disable(): void;
    enable(): void;
    readonly start: number;
    readonly end: number | undefined;
    readonly vars: any;
  }
}
