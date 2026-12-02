/**
 * Intro loader shown on the first page view of a session. It is pure CSS
 * (see `.cq-loader` in globals.css), so it lifts away on its own even before
 * JavaScript runs, and an inline script in the layout hides it on later visits.
 */
export function Loader() {
  return (
    <div aria-hidden className="cq-loader fixed inset-0 z-[100] flex items-end bg-charcoal text-fog">
      <div className="wrap flex w-full items-end justify-between pb-10">
        <p className="cq-loader-word font-display text-[clamp(3rem,10vw,9rem)] font-semibold leading-none tracking-[-0.05em]">
          Clou<span className="text-leaf">Q</span>
        </p>
        <p className="t-label cq-loader-word mb-3 text-mute">Design. Engineering. Scaling.</p>
      </div>
      <span className="cq-loader-bar absolute inset-x-0 bottom-0 h-1 origin-left bg-leaf" />
    </div>
  );
}

/** Runs before paint: skip the loader if it has already played this session. */
export const loaderScript = `try{if(sessionStorage.getItem('cq-intro')){document.documentElement.classList.add('cq-seen')}else{sessionStorage.setItem('cq-intro','1')}}catch(e){}`;
