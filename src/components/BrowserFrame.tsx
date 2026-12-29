interface Props {
  url: string;
  children: React.ReactNode;
}

/** Fake browser chrome: 3 dots + address bar (identical to the HTML version). */
export default function BrowserFrame({ url, children }: Props) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
        <span className="url">{url}</span>
      </div>
      {children}
    </div>
  );
}
