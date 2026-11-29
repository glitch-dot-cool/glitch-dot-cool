import { Audio } from "./Audio";
import { Image } from "./Image";
import { Video } from "./Video";

export type MediaProps = {
  src: string;
  alt: string;
};

export const Media = ({ src, alt }: MediaProps) => {
  const fileExtension = src.substring(src.length - 3, src.length);

  switch (fileExtension) {
    case "mp3":
      return <Audio src={src} />;
    case "mp4":
      return <Video src={src} />;
    default:
      return <Image src={src} alt={alt} />;
  }
};
