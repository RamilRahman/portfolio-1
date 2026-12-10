import { host } from '@/lib/util';

type Props = { title: string; url: string; desktop: string; mobile?: string; eager?: boolean };

/** Browser window plus phone. Both screenshots are shown in full: nothing is cropped. */
export default function DeviceMockup({ title, url, desktop, mobile, eager }: Props) {
  return (
    <div className="stage">
      <div className="dev">
        <div className="wbar"><i /><i /><i /><em>{host(url)}</em></div>
        <img className="wimg" src={desktop} width={1600} height={770} alt={`${title} website, desktop homepage`} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
      {mobile && (
        <div className="mob"><img src={mobile} width={365} height={798} alt={`${title} website, mobile homepage`} loading={eager ? 'eager' : 'lazy'} decoding="async" /></div>
      )}
    </div>
  );
}
