import { host } from '@/lib/util';

/** Shown for a project that has no screenshots yet. */
export default function Placeholder({ title, url }: { title: string; url: string }) {
  return (
    <div className="stage"><div className="dev ph-dev">
      <div className="wbar"><i /><i /><i /><em>{host(url)}</em></div>
      <div className="ph-body">Screenshot placeholder<br />{title}</div>
    </div></div>
  );
}
