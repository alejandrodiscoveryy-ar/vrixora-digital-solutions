import { createContext, useContext, useEffect, useState, type ReactNode, type ImgHTMLAttributes } from "react";
import { getVrixoraBrand, type VrixoraBrand } from "../../lib/vrixora-brand";
const BrandContext = createContext<VrixoraBrand>({});

export function VrixoraBrandProvider({children}: {children:ReactNode}) {
  const [brand,setBrand] = useState<VrixoraBrand>({});
  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(),4000);
    void getVrixoraBrand(controller.signal).then((result) => {
      if (!controller.signal.aborted && result) setBrand(result);
    }).finally(() => window.clearTimeout(timeout));
    return () => { controller.abort(); window.clearTimeout(timeout); };
  }, []);
  useEffect(() => {
    if (!brand.exterior) return;
    const links = [
      [document.querySelector<HTMLLinkElement>('link[rel="icon"]'), "/favicon-32.png"],
      [document.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"]'), "/apple-touch-180.png"],
    ] as const;
    for (const [link, suffix] of links) if (link) link.href = brand.exterior.replace(/\.png$/, suffix);
    return () => { for (const [link] of links) if (link) link.href = "/vrixora-symbol.png"; };
  },[brand.exterior]);
  return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
}

export function VrixoraBrandImage({kind,src,...props}: ImgHTMLAttributes<HTMLImageElement> & {kind:"logo"|"exterior"}) {
  const brand = useContext(BrandContext);
  const [failed,setFailed] = useState<string>();
  const override = brand[kind];
  const url = override && failed !== override ? override : src;
  return <img {...props} src={url} onError={() => { if (override && failed !== override) setFailed(override); }} />;
}
